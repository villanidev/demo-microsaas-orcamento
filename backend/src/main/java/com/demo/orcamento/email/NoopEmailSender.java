package com.demo.orcamento.email;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

@Component
@ConditionalOnProperty(name = "email.provider", havingValue = "noop", matchIfMissing = true)
public class NoopEmailSender implements EmailSender {
    private static final Logger log = LoggerFactory.getLogger(NoopEmailSender.class);

    @Override
    public void sendHtml(String to, String subject, String html) {
        log.info("[NOOP EMAIL] to={} subject={} body={}...", to, subject, html.substring(0, Math.min(200, html.length())));
    }
}
