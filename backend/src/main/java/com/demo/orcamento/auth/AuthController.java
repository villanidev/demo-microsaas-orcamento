package com.demo.orcamento.auth;

import com.demo.orcamento.auth.dto.*;
import com.demo.orcamento.security.AuthUser;
import com.demo.orcamento.security.SecurityUtils;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.time.OffsetDateTime;

@RestController
@RequestMapping("/auth")
public class AuthController {
    private final AuthService authService;
    private final CookieService cookieService;
    private final int accessMinutes;

    public AuthController(
            AuthService authService,
            CookieService cookieService,
            @Value("${security.jwt.accessMinutes}") int accessMinutes
    ) {
        this.authService = authService;
        this.cookieService = cookieService;
        this.accessMinutes = accessMinutes;
    }

    @GetMapping("/csrf")
    public ResponseEntity<Void> csrf() {
        // CSRF cookie is written by CsrfCookieFilter.
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/register")
    public ResponseEntity<SessionResponse> register(@Valid @RequestBody RegisterRequest req) {
        AuthService.Session session = authService.register(req);
        return sessionResponse(session, req.rememberMe() != null && req.rememberMe());
    }

    @PostMapping("/login")
    public ResponseEntity<SessionResponse> login(@Valid @RequestBody LoginRequest req) {
        AuthService.Session session = authService.login(req);
        return sessionResponse(session, req.rememberMe() != null && req.rememberMe());
    }

    @PostMapping("/refresh")
    public ResponseEntity<Void> refresh(HttpServletRequest request) {
        String refreshPlain = CookieReader.read(request, "refresh_token");
        AuthService.Session session = authService.refresh(refreshPlain);

        HttpHeaders headers = new HttpHeaders();
        cookieService.setAccessToken(headers, session.accessToken(), Duration.ofMinutes(accessMinutes));
        cookieService.setRefreshToken(headers, session.refreshToken(), refreshMaxAge(session.refreshExpiresAt()));
        return ResponseEntity.noContent().headers(headers).build();
    }

    @GetMapping("/me")
    public ResponseEntity<AuthMeResponse> me() {
        AuthUser user = SecurityUtils.requireAuthUser();
        AuthService.Session session = authService.sessionFor(user);
        return ResponseEntity.ok(new AuthMeResponse(new AuthMeResponse.UserResponse(session.userId(), session.email(), session.name())));
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(HttpServletRequest request) {
        String refreshPlain = CookieReader.read(request, "refresh_token");
        authService.logout(refreshPlain);

        HttpHeaders headers = new HttpHeaders();
        cookieService.clearAccessToken(headers);
        cookieService.clearRefreshToken(headers);
        cookieService.clearXsrfTokenCookie(headers);
        return ResponseEntity.noContent().headers(headers).build();
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<Void> forgotPassword(@Valid @RequestBody ForgotPasswordRequest req) {
        authService.forgotPassword(req);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/reset-password")
    public ResponseEntity<Void> resetPassword(@Valid @RequestBody ResetPasswordRequest req) {
        authService.resetPassword(req);
        return ResponseEntity.noContent().build();
    }

    private ResponseEntity<SessionResponse> sessionResponse(AuthService.Session session, boolean rememberMe) {
        HttpHeaders headers = new HttpHeaders();
        cookieService.setAccessToken(headers, session.accessToken(), Duration.ofMinutes(accessMinutes));
        cookieService.setRefreshToken(headers, session.refreshToken(), refreshMaxAge(session.refreshExpiresAt()));

        SessionResponse body = new SessionResponse(new SessionResponse.UserResponse(session.userId(), session.email(), session.name()));
        return ResponseEntity.ok().headers(headers).body(body);
    }

    private static Duration refreshMaxAge(OffsetDateTime expiresAt) {
        if (expiresAt == null) return Duration.ZERO;
        Duration maxAge = Duration.between(OffsetDateTime.now(), expiresAt);
        if (maxAge.isNegative()) return Duration.ZERO;
        // Cap to int seconds range for cookie implementations
        if (maxAge.getSeconds() > Integer.MAX_VALUE) return Duration.ofSeconds(Integer.MAX_VALUE);
        return maxAge;
    }
}
