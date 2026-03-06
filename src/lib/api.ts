import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Attach JWT token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ================= MOCK DELAY =================
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// ================= AUTH APIs =================
export const authAPI = {
  register: async (data: { name: string; email: string; password: string }) => {
    await delay(1000);
    return { data: { message: "Mock register success" } };
  },

  login: async (data: { email: string; password: string }) => {
    await delay(1000);
    return {
      data: {
        token: "mock-jwt-token-12345",
        user: { name: "Demo User", email: data.email, id: "demo-user-123" },
      },
    };
  },
};

// ================= PREDICTION APIs =================
const dummyHistory = [
  {
    _id: "hist1",
    tumorType: "Glioma",
    confidence: 96.5,
    hasTumor: true,
    createdAt: new Date().toISOString(),
  },
  {
    _id: "hist2",
    tumorType: "No Tumor",
    confidence: 99.1,
    hasTumor: false,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    _id: "hist3",
    tumorType: "Meningioma",
    confidence: 88.4,
    hasTumor: true,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
];

export const predictionAPI = {
  predict: async (file: File) => {
    await delay(2000);

    // Random mock result based on dummy logic
    const isMockTumor = Math.random() > 0.3;
    const mockTypes = ["Glioma", "Meningioma", "Pituitary"];
    const tumorType = isMockTumor
      ? mockTypes[Math.floor(Math.random() * mockTypes.length)]
      : "No Tumor";

    return {
      data: {
        tumorType,
        confidence: 85 + Math.random() * 14.9, // 85% to 99.9%
        hasTumor: isMockTumor,
      },
    };
  },

  history: async () => {
    await delay(800);
    return dummyHistory;
  },

  getSingle: async (id: string) => {
    await delay(500);
    return dummyHistory.find((h) => h._id === id) || dummyHistory[0];
  },

  delete: async (id: string) => {
    await delay(500);
    return { success: true };
  },
};

export default api;