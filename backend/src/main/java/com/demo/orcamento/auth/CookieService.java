package com.demo.orcamento.auth;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Service;

import java.time.Duration;

@Service
public class CookieService {
    private final boolean secure;
    private final String sameSite;
    private final String csrfCookieDomain;

    public CookieService(
            @Value("${security.cookie.secure}") boolean secure,
            @Value("${security.cookie.sameSite}") String sameSite,
            @Value("${security.cookie.csrfCookieDomain:}") String csrfCookieDomain
    ) {
        this.secure = secure;
        this.sameSite = sameSite;
        this.csrfCookieDomain = csrfCookieDomain;
    }

    public void setAccessToken(HttpHeaders headers, String token, Duration maxAge) {
        headers.add(HttpHeaders.SET_COOKIE, buildCookie("access_token", token, maxAge, "/", true, null).toString());
    }

    public void setRefreshToken(HttpHeaders headers, String token, Duration maxAge) {
        headers.add(HttpHeaders.SET_COOKIE, buildCookie("refresh_token", token, maxAge, "/auth", true, null).toString());
    }

    public void clearAccessToken(HttpHeaders headers) {
        headers.add(HttpHeaders.SET_COOKIE, buildCookie("access_token", "", Duration.ZERO, "/", true, null).toString());
    }

    public void clearRefreshToken(HttpHeaders headers) {
        headers.add(HttpHeaders.SET_COOKIE, buildCookie("refresh_token", "", Duration.ZERO, "/auth", true, null).toString());
    }

    public void setXsrfTokenCookie(HttpHeaders headers, String token, Duration maxAge) {
        // Domain is optional, but recommended in prod so app subdomain can read it.
        String domain = (csrfCookieDomain == null || csrfCookieDomain.isBlank()) ? null : csrfCookieDomain;
        headers.add(HttpHeaders.SET_COOKIE, buildCookie("XSRF-TOKEN", token, maxAge, "/", false, domain).toString());
    }

    public void clearXsrfTokenCookie(HttpHeaders headers) {
        String domain = (csrfCookieDomain == null || csrfCookieDomain.isBlank()) ? null : csrfCookieDomain;
        headers.add(HttpHeaders.SET_COOKIE, buildCookie("XSRF-TOKEN", "", Duration.ZERO, "/", false, domain).toString());
    }

    private ResponseCookie buildCookie(String name, String value, Duration maxAge, String path, boolean httpOnly, String domain) {
        ResponseCookie.ResponseCookieBuilder builder = ResponseCookie.from(name, value)
                .path(path)
                .secure(secure)
                .httpOnly(httpOnly)
                .sameSite(sameSite)
                .maxAge(maxAge);
        if (domain != null) {
            builder.domain(domain);
        }
        return builder.build();
    }
}
