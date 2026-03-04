-- Fix schema mismatch: RefreshTokenEntity extends TenantOwnedEntity, which requires updated_at

alter table refresh_tokens
  add column if not exists updated_at timestamptz;

update refresh_tokens
set updated_at = created_at
where updated_at is null;

alter table refresh_tokens
  alter column updated_at set not null;

-- Keep a default for safety (inserts without value)
alter table refresh_tokens
  alter column updated_at set default now();
