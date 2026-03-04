package com.demo.orcamento.auth.dto;

public record AuthMeResponse(UserResponse user) {
    public record UserResponse(Long id, String email, String name) {}
}
