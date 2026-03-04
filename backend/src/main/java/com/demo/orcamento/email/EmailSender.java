package com.demo.orcamento.email;

public interface EmailSender {
    void sendHtml(String to, String subject, String html);
}
