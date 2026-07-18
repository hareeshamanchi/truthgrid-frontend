// API

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:8080/api";

// Roles

export const ROLES = {
  ADMIN: "ADMIN",
  USER: "USER",
  FACT_CHECKER: "FACT_CHECKER",
};

// News Status

export const NEWS_STATUS = {
  VERIFIED: "VERIFIED",
  PENDING: "PENDING",
  FAKE: "FAKE",
};

// Local Storage Keys

export const STORAGE_KEYS = {
  TOKEN: "token",
  USER: "user",
};