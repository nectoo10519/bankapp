# API Endpoints (Node.js + Express)

## Auth
- `POST /auth/otp/request` — send OTP to mobile number
- `POST /auth/otp/verify` — verify OTP, issue JWT
- `POST /auth/pin/setup` — set PIN (hashed)
- `POST /auth/pin/verify` — verify PIN

## KYC
- `POST /kyc/submit` — submit CNIC + name (basic level)
- `GET /kyc/status` — check KYC status

## Wallet
- `GET /wallet/dashboard` — balances, linked accounts, recent transactions
- `GET /wallet/transactions` — list transaction history

## Payments
- `POST /payments/qr` — QR code payment (simulated)
- `POST /payments/nfc` — tap-to-pay (simulated)
- `POST /payments/p2p` — send money to another user

## Account Linking (Mock Providers)
- `POST /link/jazzcash` — link JazzCash
- `POST /link/easypaisa` — link Easypaisa
- `POST /link/bank` — link bank account

## Admin
- `GET /admin/users` — list users
- `PATCH /admin/kyc/:userId` — update KYC status
- `GET /admin/transactions` — monitor transactions
