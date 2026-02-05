# Flutter UI Structure (Android-first)

```
lib/
  main.dart
  core/
    theme/
    routing/
    secure_storage/
    network/
  features/
    auth/
      screens/ (phone_signup, otp_verify, pin_setup)
      bloc/ (auth_cubit)
      data/ (auth_api, models)
    kyc/
      screens/ (kyc_form, kyc_status)
      bloc/
      data/
    wallet/
      screens/ (dashboard, transactions)
      widgets/ (account_card, balance_tile)
      data/ (wallet_api, models)
    payments/
      screens/ (qr_pay, nfc_pay, p2p_send)
      widgets/
      data/
    accounts/
      screens/ (link_jazzcash, link_easypaisa, link_bank)
      data/
    admin/
      screens/ (user_list, txn_monitor, kyc_control)
```

## Key Widgets
- **Dashboard**: linked account cards, balance tiles, quick actions
- **Payments**: QR scanner view, NFC simulated tap, P2P send flow
- **Auth**: OTP inputs, PIN setup, biometric enable toggle
