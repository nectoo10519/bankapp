# App Architecture (Text Diagram)

```
┌─────────────────────────── Mobile App (Flutter) ────────────────────────────┐
│  UI Screens: Auth • Dashboard • Payments • Accounts • KYC • Admin (web)      │
│  Security: PIN + Biometrics • Secure Storage • TLS Pinning (optional)        │
└───────────────────────────────┬─────────────────────────────────────────────┘
                                │ HTTPS + JWT
                                ▼
┌──────────────────────────── Backend API (Node/Express) ──────────────────────┐
│  Modules:                                                                    │
│   • Auth (OTP + JWT)                                                         │
│   • KYC (CNIC basic)                                                         │
│   • Wallet + Ledger                                                         │
│   • Payments (QR/NFC simulated)                                              │
│   • Account Linking (mock JazzCash/Easypaisa/Bank APIs)                       │
│   • Admin (users, transactions, KYC)                                         │
│  Services:                                                                   │
│   • Tokenization                                                             │
│   • Fraud checks (velocity rules)                                            │
│   • Audit logs                                                               │
└──────────────┬───────────────────────────┬───────────────────────────┬────────┘
               │                           │                           │
               ▼                           ▼                           ▼
       PostgreSQL DB                 Mock Provider APIs           Object Storage
  (users, wallets, txns)        (JazzCash/Easypaisa/Bank)     (documents, logs)

┌───────────────────────────── Admin Panel (Web) ──────────────────────────────┐
│  KYC review • User management • Transaction monitoring                        │
└──────────────────────────────────────────────────────────────────────────────┘
```

## Key Principles
- **Separation of concerns**: API modules are clean and modular.
- **Security-first**: tokenization, minimal PII storage, strong logging.
- **Simulated payments**: no real money movement—ideal for learning.
