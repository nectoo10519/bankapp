const express = require("express");
const crypto = require("crypto");
const { linkAccount } = require("./mockProviders");

const app = express();
app.use(express.json());

const mockDb = {
  users: new Map(),
  otpSessions: new Map(),
  transactions: [],
  linkedAccounts: [],
};

const hashValue = (value) =>
  crypto.createHash("sha256").update(value).digest("hex");

const createUser = (phoneNumber) => {
  const id = crypto.randomUUID();
  const user = {
    id,
    phoneNumber,
    fullName: "Demo User",
    kycStatus: "pending",
    pinHash: null,
  };
  mockDb.users.set(id, user);
  return user;
};

app.post("/auth/otp/request", (req, res) => {
  const { phoneNumber } = req.body;
  if (!phoneNumber) {
    return res.status(400).json({ error: "phoneNumber is required" });
  }
  const otp = "123456";
  const sessionId = crypto.randomUUID();
  mockDb.otpSessions.set(sessionId, {
    phoneNumber,
    otpHash: hashValue(otp),
    verified: false,
  });
  return res.json({ sessionId, message: "OTP sent (mock)." });
});

app.post("/auth/otp/verify", (req, res) => {
  const { sessionId, otp } = req.body;
  const session = mockDb.otpSessions.get(sessionId);
  if (!session) {
    return res.status(404).json({ error: "Session not found" });
  }
  if (session.otpHash !== hashValue(otp)) {
    return res.status(401).json({ error: "Invalid OTP" });
  }
  session.verified = true;
  const user = createUser(session.phoneNumber);
  return res.json({ token: `mock-jwt-${user.id}`, user });
});

app.post("/auth/pin/setup", (req, res) => {
  const { userId, pin } = req.body;
  const user = mockDb.users.get(userId);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  user.pinHash = hashValue(pin);
  return res.json({ status: "PIN set" });
});

app.post("/kyc/submit", (req, res) => {
  const { userId, cnic, fullName } = req.body;
  const user = mockDb.users.get(userId);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  user.cnic = cnic;
  user.fullName = fullName;
  user.kycStatus = "under_review";
  return res.json({ status: "submitted" });
});

app.get("/wallet/dashboard", (req, res) => {
  const { userId } = req.query;
  const user = mockDb.users.get(userId);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  const linkedAccounts = mockDb.linkedAccounts.filter(
    (account) => account.userId === userId
  );
  const transactions = mockDb.transactions.slice(-5);
  return res.json({
    walletBalancePkr: 2500,
    linkedAccounts,
    transactions,
  });
});

app.post("/link/:provider", (req, res) => {
  const { userId, accountNumber } = req.body;
  const { provider } = req.params;
  const user = mockDb.users.get(userId);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  const linked = linkAccount(provider, accountNumber);
  mockDb.linkedAccounts.push({ userId, ...linked });
  return res.json({ status: "linked", account: linked });
});

app.post("/payments/p2p", (req, res) => {
  const { userId, amountPkr, toUserId } = req.body;
  const txn = {
    id: crypto.randomUUID(),
    userId,
    counterpartyUserId: toUserId,
    amountPkr,
    txnType: "p2p",
    status: "success",
  };
  mockDb.transactions.push(txn);
  return res.json({ status: "sent", txn });
});

app.listen(3000, () => {
  console.log("Mock wallet API running on port 3000");
});
