# Security Best Practices (MVP)

## Core Principles
- **Never store real card data** — use tokenization for linked accounts.
- **Encrypt sensitive data** at rest and in transit.
- **Hash PINs** with a modern password hashing algorithm (e.g., Argon2).
- **Short-lived JWTs** with refresh tokens (optional for MVP).
- **OTP session expiry** and limited retry attempts.

## Fraud Prevention (Basic)
- Velocity checks: max transactions per minute/hour.
- Device binding: store device ID and alert on new devices.
- Amount limits by KYC tier.

## Data Handling
- Store only **masked account identifiers**.
- Keep **audit logs** for admin actions.
- Separate **PII** in a dedicated table if needed.

## App Security
- Use secure storage (Android Keystore).
- Optional TLS pinning (advanced).
- Biometric lock for wallet access.
