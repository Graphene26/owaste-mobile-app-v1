// -------------------- MOCK SERVICES --------------------
export const mockDB = {
  users: [{ id: "1", email: "demo@owaste.app", password: "123456" }],
  otps: {}, // {email: "123456"}
  transactions: [
    {
      id: "tx_001",
      date: "2025-08-28T09:21:00Z",
      type: "PET Bottle",
      points: 120,
      amount: 12000,
      status: "Converted to e-wallet",
      items: 5,
    },
    {
      id: "tx_002",
      date: "2025-08-29T10:10:00Z",
      type: "Aluminum Can",
      points: 45,
      amount: 4500,
      status: "Pending",
      items: 3,
    },
    {
      id: "tx_003",
      date: "2025-08-31T14:42:00Z",
      type: "Paper",
      points: 80,
      amount: 8000,
      status: "Converted to e-wallet",
      items: 8,
    },
    {
      id: "tx_004",
      date: "2025-09-01T11:30:00Z",
      type: "Glass",
      points: 95,
      amount: 9500,
      status: "Converted to e-wallet",
      items: 4,
    },
  ],
  stats: {
    totalPoints: 340,
    totalTransactions: 4,
    totalAmount: 34000,
    itemsRecycled: 20,
  },
};

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export const AuthAPI = {
  async login({ email, password }) {
    await delay(600);
    const u = mockDB.users.find(
      (x) => x.email === email && x.password === password
    );
    if (!u) throw new Error("Email/password salah.");
    return { token: "mock-token-" + u.id, user: { id: u.id, email: u.email } };
  },
  async register({ email, password }) {
    await delay(600);
    if (mockDB.users.some((x) => x.email === email)) {
      throw new Error("Email sudah terdaftar.");
    }
    const newU = { id: String(mockDB.users.length + 1), email, password };
    mockDB.users.push(newU);
    return { ok: true };
  },
  async sendEmailOTP({ email }) {
    await delay(500);
    const code = String(Math.floor(100000 + Math.random() * 900000));
    mockDB.otps[email] = code;
    return { code };
  },
  async verifyEmailOTP({ email, code }) {
    await delay(500);
    if (mockDB.otps[email] === code) {
      delete mockDB.otps[email];
      return { ok: true };
    }
    throw new Error("Kode OTP salah atau kadaluarsa.");
  },
  async getTransactions() {
    await delay(400);
    return mockDB.transactions;
  },
  async getStats() {
    await delay(300);
    return mockDB.stats;
  },
};
