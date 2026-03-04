package com.demo.orcamento.auth.dto;

public record SessionResponse(UserResponse user) {
    public record UserResponse(Long id, String email, String name) {}
}
