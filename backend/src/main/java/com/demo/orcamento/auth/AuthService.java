package com.demo.orcamento.auth;

import com.demo.orcamento.auth.dto.*;
import com.demo.orcamento.email.EmailSender;
import com.demo.orcamento.error.ConflictException;
import com.demo.orcamento.error.UnauthorizedException;
import com.demo.orcamento.security.AuthUser;
import com.demo.orcamento.security.JwtService;
import com.demo.orcamento.users.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.Map;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final UserProfileRepository userProfileRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordResetTokenRepository passwordResetTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final TokenGenerator tokenGenerator;
    private final TokenHasher tokenHasher;
    private final EmailSender emailSender;
    private final EmailTemplateRenderer emailTemplateRenderer;
    private final String publicUrl;
    private final int refreshDaysDefault;
    private final int refreshDaysRememberMe;
    private final int resetPasswordExpiresMinutes;

    public AuthService(
            UserRepository userRepository,
            UserProfileRepository userProfileRepository,
            RefreshTokenRepository refreshTokenRepository,
            PasswordResetTokenRepository passwordResetTokenRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            TokenGenerator tokenGenerator,
            TokenHasher tokenHasher,
            EmailSender emailSender,
            EmailTemplateRenderer emailTemplateRenderer,
            @Value("${app.publicUrl}") String publicUrl,
            @Value("${security.jwt.refreshDaysDefault}") int refreshDaysDefault,
            @Value("${security.jwt.refreshDaysRememberMe}") int refreshDaysRememberMe,
            @Value("${auth.resetPasswordExpiresMinutes:20}") int resetPasswordExpiresMinutes
    ) {
        this.userRepository = userRepository;
        this.userProfileRepository = userProfileRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.passwordResetTokenRepository = passwordResetTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.tokenGenerator = tokenGenerator;
        this.tokenHasher = tokenHasher;
        this.emailSender = emailSender;
        this.emailTemplateRenderer = emailTemplateRenderer;
        this.publicUrl = publicUrl;
        this.refreshDaysDefault = refreshDaysDefault;
        this.refreshDaysRememberMe = refreshDaysRememberMe;
        this.resetPasswordExpiresMinutes = resetPasswordExpiresMinutes;
    }

    @Transactional
    public Session sessionFor(AuthUser user) {
        UserEntity u = userRepository.findById(user.userId())
                .orElseThrow(() -> new UnauthorizedException("Sessão inválida"));
        return new Session(u.getId(), u.getEmail(), u.getName(), null, null, null);
    }

    @Transactional
    public Session register(RegisterRequest req) {
        String email = req.email().trim();
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ConflictException("E-mail já cadastrado");
        }

        UserEntity user = new UserEntity();
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setName(req.name().trim());
        user.setPhone(req.phone());
        userRepository.save(user);

        UserProfileEntity profile = new UserProfileEntity();
        profile.setUser(user);
        profile.setProviderName(user.getName());
        userProfileRepository.save(profile);

        boolean rememberMe = req.rememberMe() != null && req.rememberMe();
        int days = rememberMe ? refreshDaysRememberMe : refreshDaysDefault;
        return issueSession(user, OffsetDateTime.now().plusDays(days));
    }

    @Transactional
    public Session login(LoginRequest req) {
        UserEntity user = userRepository.findByEmailIgnoreCase(req.email().trim())
                .orElseThrow(() -> new UnauthorizedException("Credenciais inválidas"));

        if (!passwordEncoder.matches(req.password(), user.getPasswordHash())) {
            throw new UnauthorizedException("Credenciais inválidas");
        }

        boolean rememberMe = req.rememberMe() != null && req.rememberMe();
        int days = rememberMe ? refreshDaysRememberMe : refreshDaysDefault;
        return issueSession(user, OffsetDateTime.now().plusDays(days));
    }

    @Transactional
    public Session refresh(String refreshTokenPlain) {
        if (refreshTokenPlain == null || refreshTokenPlain.isBlank()) {
            throw new UnauthorizedException("Refresh token ausente");
        }

        String hash = tokenHasher.sha256Hex(refreshTokenPlain);
        RefreshTokenEntity existing = refreshTokenRepository.findByTokenHash(hash)
                .orElseThrow(() -> new UnauthorizedException("Refresh token inválido"));

        if (!existing.isActive()) {
            throw new UnauthorizedException("Refresh token expirado ou revogado");
        }

        OffsetDateTime refreshExpiresAt = existing.getExpiresAt();

        existing.setRevokedAt(OffsetDateTime.now());
        existing.setLastUsedAt(OffsetDateTime.now());
        refreshTokenRepository.save(existing);

        UserEntity user = userRepository.findById(existing.getUserId())
                .orElseThrow(() -> new UnauthorizedException("Sessão inválida"));

        // rotate refresh: keep original expires_at (do not extend)
        return issueSession(user, refreshExpiresAt);
    }

    @Transactional
    public void logout(String refreshTokenPlain) {
        if (refreshTokenPlain == null || refreshTokenPlain.isBlank()) {
            return;
        }
        String hash = tokenHasher.sha256Hex(refreshTokenPlain);
        refreshTokenRepository.findByTokenHash(hash).ifPresent(rt -> {
            rt.setRevokedAt(OffsetDateTime.now());
            refreshTokenRepository.save(rt);
        });
    }

    @Transactional
    public void forgotPassword(ForgotPasswordRequest req) {
        userRepository.findByEmailIgnoreCase(req.email().trim()).ifPresent(user -> {
            String tokenPlain = tokenGenerator.randomUrlToken(32);
            String hash = tokenHasher.sha256Hex(tokenPlain);

            PasswordResetTokenEntity reset = new PasswordResetTokenEntity();
            reset.setUserId(user.getId());
            reset.setTokenHash(hash);
            reset.setExpiresAt(OffsetDateTime.now().plusMinutes(resetPasswordExpiresMinutes));
            passwordResetTokenRepository.save(reset);

            String resetUrl = publicUrl.replaceAll("/$", "") + "/reset-password?token=" + tokenPlain;
            String html = emailTemplateRenderer.render("mail/reset-password.html", Map.of(
                    "resetUrl", resetUrl,
                    "expiresMinutes", Integer.toString(resetPasswordExpiresMinutes)
            ));
            emailSender.sendHtml(user.getEmail(), "Redefinir senha", html);
        });
    }

    @Transactional
    public void resetPassword(ResetPasswordRequest req) {
        String tokenPlain = req.token();
        if (tokenPlain == null || tokenPlain.isBlank()) {
            throw new ConflictException("Token inválido");
        }
        String hash = tokenHasher.sha256Hex(tokenPlain);
        PasswordResetTokenEntity reset = passwordResetTokenRepository.findByTokenHash(hash)
                .orElseThrow(() -> new ConflictException("Token inválido"));
        if (!reset.isActive()) {
            throw new ConflictException("Token expirado ou já utilizado");
        }

        UserEntity user = userRepository.findById(reset.getUserId())
                .orElseThrow(() -> new ConflictException("Token inválido"));

        user.setPasswordHash(passwordEncoder.encode(req.newPassword()));
        userRepository.save(user);

        reset.setUsedAt(OffsetDateTime.now());
        passwordResetTokenRepository.save(reset);

        refreshTokenRepository.revokeAllForUser(user.getId(), OffsetDateTime.now());
    }

    private Session issueSession(UserEntity user, OffsetDateTime refreshExpiresAt) {
        String access = jwtService.createAccessToken(user.getId(), user.getEmail());
        String refreshPlain = tokenGenerator.randomUrlToken(32);
        String refreshHash = tokenHasher.sha256Hex(refreshPlain);

        RefreshTokenEntity rt = new RefreshTokenEntity();
        rt.setUserId(user.getId());
        rt.setTokenHash(refreshHash);
        rt.setExpiresAt(refreshExpiresAt);
        refreshTokenRepository.save(rt);

        return new Session(user.getId(), user.getEmail(), user.getName(), access, refreshPlain, refreshExpiresAt);
    }

    public record Session(Long userId, String email, String name, String accessToken, String refreshToken, OffsetDateTime refreshExpiresAt) {}
}
