package com.demo.orcamento.users;

import jakarta.persistence.*;

import java.time.OffsetDateTime;

@Entity
@Table(name = "user_profile")
public class UserProfileEntity {
    @Id
    @Column(name = "user_id")
    private Long userId;

    @OneToOne(fetch = FetchType.LAZY)
    @MapsId
    @JoinColumn(name = "user_id")
    private UserEntity user;

    @Column(name = "provider_name", nullable = false)
    private String providerName;

    @Column(name = "provider_doc")
    private String providerDoc;

    @Column(name = "provider_email", columnDefinition = "citext")
    private String providerEmail;

    @Column(name = "provider_phone")
    private String providerPhone;

    @Column(name = "provider_address")
    private String providerAddress;

    @Column(name = "logo_bytes")
    private byte[] logoBytes;

    @Column(name = "logo_mime")
    private String logoMime;

    @Column(name = "logo_filename")
    private String logoFilename;

    @Column(name = "created_at", nullable = false)
    private OffsetDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private OffsetDateTime updatedAt;

    @PrePersist
    void prePersist() {
        OffsetDateTime now = OffsetDateTime.now();
        if (createdAt == null) createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    void preUpdate() {
        updatedAt = OffsetDateTime.now();
    }

    public Long getUserId() {
        return userId;
    }

    public UserEntity getUser() {
        return user;
    }

    public void setUser(UserEntity user) {
        this.user = user;
    }

    public String getProviderName() {
        return providerName;
    }

    public void setProviderName(String providerName) {
        this.providerName = providerName;
    }

    public String getProviderDoc() {
        return providerDoc;
    }

    public void setProviderDoc(String providerDoc) {
        this.providerDoc = providerDoc;
    }

    public String getProviderEmail() {
        return providerEmail;
    }

    public void setProviderEmail(String providerEmail) {
        this.providerEmail = providerEmail;
    }

    public String getProviderPhone() {
        return providerPhone;
    }

    public void setProviderPhone(String providerPhone) {
        this.providerPhone = providerPhone;
    }

    public String getProviderAddress() {
        return providerAddress;
    }

    public void setProviderAddress(String providerAddress) {
        this.providerAddress = providerAddress;
    }

    public byte[] getLogoBytes() {
        return logoBytes;
    }

    public void setLogoBytes(byte[] logoBytes) {
        this.logoBytes = logoBytes;
    }

    public String getLogoMime() {
        return logoMime;
    }

    public void setLogoMime(String logoMime) {
        this.logoMime = logoMime;
    }

    public String getLogoFilename() {
        return logoFilename;
    }

    public void setLogoFilename(String logoFilename) {
        this.logoFilename = logoFilename;
    }

    public boolean hasLogo() {
        return logoBytes != null && logoBytes.length > 0;
    }
}
