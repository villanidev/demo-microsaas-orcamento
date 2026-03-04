package com.demo.orcamento.tenant;

import com.demo.orcamento.security.AuthUser;
import jakarta.persistence.EntityManager;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.hibernate.Session;
import org.springframework.core.annotation.Order;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

@Aspect
@Component
@Order(10)
public class TenantFilterAspect {
    private final EntityManager entityManager;

    public TenantFilterAspect(EntityManager entityManager) {
        this.entityManager = entityManager;
    }

    @Before("execution(public * com.demo.orcamento..*Service.*(..))")
    public void enableTenantFilter(JoinPoint jp) {
        Object principal = SecurityContextHolder.getContext().getAuthentication() != null
                ? SecurityContextHolder.getContext().getAuthentication().getPrincipal()
                : null;

        if (!(principal instanceof AuthUser authUser)) {
            return;
        }

        Session session = entityManager.unwrap(Session.class);
        session.enableFilter("tenantFilter").setParameter("userId", authUser.userId());
    }
}
