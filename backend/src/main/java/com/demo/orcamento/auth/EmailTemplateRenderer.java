package com.demo.orcamento.auth;

import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.util.Map;

@Component
public class EmailTemplateRenderer {

    public String render(String classpathTemplate, Map<String, String> vars) {
        try {
            ClassPathResource resource = new ClassPathResource(classpathTemplate);
            String html = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
            for (Map.Entry<String, String> entry : vars.entrySet()) {
                html = html.replace("{{" + entry.getKey() + "}}", entry.getValue());
            }
            return html;
        } catch (Exception e) {
            throw new IllegalStateException("Failed to render template: " + classpathTemplate, e);
        }
    }
}
