const providers = {
  jazzcash: {
    name: "JazzCash",
    prefix: "JC",
  },
  easypaisa: {
    name: "Easypaisa",
    prefix: "EP",
  },
  bank: {
    name: "Bank Account",
    prefix: "BK",
  },
};

const generateToken = (providerKey) => {
  const provider = providers[providerKey];
  return `${provider.prefix}-${Math.random().toString(36).slice(2, 10)}`;
};

const linkAccount = (providerKey, accountNumber) => {
  const masked = `${accountNumber.slice(0, 2)}****${accountNumber.slice(-2)}`;
  return {
    provider: providerKey,
    maskedAccount: masked,
    tokenId: generateToken(providerKey),
  };
};

module.exports = {
  linkAccount,
};
