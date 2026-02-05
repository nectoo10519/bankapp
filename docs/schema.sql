-- PostgreSQL schema (learning MVP)

CREATE TABLE users (
  id UUID PRIMARY KEY,
  phone_number VARCHAR(20) UNIQUE NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  cnic VARCHAR(20),
  kyc_status VARCHAR(20) DEFAULT 'pending',
  pin_hash TEXT NOT NULL,
  biometric_enabled BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE wallets (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  balance_pkr NUMERIC(12, 2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE linked_accounts (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  provider VARCHAR(20) NOT NULL, -- jazzcash | easypaisa | bank
  masked_account VARCHAR(50) NOT NULL,
  token_id VARCHAR(120) NOT NULL,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE transactions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  counterparty_user_id UUID,
  amount_pkr NUMERIC(12, 2) NOT NULL,
  txn_type VARCHAR(30) NOT NULL, -- qr_payment | nfc_payment | p2p | bank_transfer
  status VARCHAR(20) DEFAULT 'pending',
  provider_ref VARCHAR(100),
  metadata JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE otp_sessions (
  id UUID PRIMARY KEY,
  phone_number VARCHAR(20) NOT NULL,
  otp_hash TEXT NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  verified BOOLEAN DEFAULT FALSE
);

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY,
  actor_user_id UUID,
  action VARCHAR(120) NOT NULL,
  details JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);
