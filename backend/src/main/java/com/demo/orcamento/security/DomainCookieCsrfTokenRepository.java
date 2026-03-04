package com.demo.orcamento.security;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.security.web.csrf.CsrfTokenRepository;
import org.springframework.security.web.csrf.DefaultCsrfToken;

import java.security.SecureRandom;
import java.util.Base64;

/**
 * Cookie-based CSRF token repository (double submit cookie) with optional Domain support.
 *
 * Cookie: XSRF-TOKEN (NOT HttpOnly)
 * Header: X-XSRF-TOKEN
 */
public class DomainCookieCsrfTokenRepository implements CsrfTokenRepository {
    public static final String DEFAULT_COOKIE_NAME = "XSRF-TOKEN";
    public static final String DEFAULT_HEADER_NAME = "X-XSRF-TOKEN";
    private static final String DEFAULT_PARAMETER_NAME = "_csrf";

    private final SecureRandom random = new SecureRandom();
    private final boolean secure;
    private final String sameSite;
    private final String cookieDomain;

    public DomainCookieCsrfTokenRepository(boolean secure, String sameSite, String cookieDomain) {
        this.secure = secure;
        this.sameSite = sameSite;
        this.cookieDomain = (cookieDomain == null || cookieDomain.isBlank()) ? null : cookieDomain;
    }

    @Override
    public CsrfToken generateToken(HttpServletRequest request) {
        String token = randomUrlToken(32);
        return new DefaultCsrfToken(DEFAULT_HEADER_NAME, DEFAULT_PARAMETER_NAME, token);
    }

    @Override
    public void saveToken(CsrfToken token, HttpServletRequest request, HttpServletResponse response) {
        String value = token != null ? token.getToken() : "";
        Cookie cookie = new Cookie(DEFAULT_COOKIE_NAME, value);
        cookie.setPath("/");
        cookie.setHttpOnly(false);
        cookie.setSecure(secure);
        if (cookieDomain != null) {
            cookie.setDomain(cookieDomain);
        }

        // Servlet Cookie API does not support SameSite; append manually.
        response.addHeader("Set-Cookie", buildSetCookieHeader(cookie, sameSite, token == null));
    }

    @Override
    public CsrfToken loadToken(HttpServletRequest request) {
        String value = readCookie(request, DEFAULT_COOKIE_NAME);
        if (value == null || value.isBlank()) {
            return null;
        }
        return new DefaultCsrfToken(DEFAULT_HEADER_NAME, DEFAULT_PARAMETER_NAME, value);
    }

    private String randomUrlToken(int bytes) {
        byte[] buffer = new byte[bytes];
        random.nextBytes(buffer);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(buffer);
    }

    private static String readCookie(HttpServletRequest req, String name) {
        if (req.getCookies() == null) return null;
        for (Cookie cookie : req.getCookies()) {
            if (name.equals(cookie.getName())) return cookie.getValue();
        }
        return null;
    }

    private static String buildSetCookieHeader(Cookie cookie, String sameSite, boolean delete) {
        StringBuilder sb = new StringBuilder();
        sb.append(cookie.getName()).append("=").append(cookie.getValue() == null ? "" : cookie.getValue()).append(";");
        sb.append(" Path=").append(cookie.getPath()).append(";");
        if (delete) {
            sb.append(" Max-Age=0;");
        }
        if (cookie.getSecure()) {
            sb.append(" Secure;");
        }
        if (cookie.isHttpOnly()) {
            sb.append(" HttpOnly;");
        }
        if (cookie.getDomain() != null) {
            sb.append(" Domain=").append(cookie.getDomain()).append(";");
        }
        if (sameSite != null && !sameSite.isBlank()) {
            sb.append(" SameSite=").append(sameSite).append(";");
        }
        return sb.toString();
    }
}
