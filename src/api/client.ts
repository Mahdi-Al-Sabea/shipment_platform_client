// src/api/client.ts
import axios, { AxiosError } from "axios";
import { toast } from "react-toastify";
import type { ApiError } from "../interfaces/api";

export const api = axios.create({
  baseURL: "http://localhost:3000", // 👈 now you can use "/login"
  withCredentials: true,            // 👈 no need to pass per request
});

// Global response interceptor
api.interceptors.response.use(
  (response) => response, // all 2xx just pass through
  (error: AxiosError<ApiError>) => {
    const status = error.response?.status;
    const apiError = error.response?.data;

    if (status === 404) {
      // 🔥 Global 404 handling here
      toast.error(apiError?.message || "Resource not found");
      // optionally: navigate to a 404 page using a custom history, etc.
    }

    // example: handle 401 globally too
    if (status === 401) {
      toast.error("Session expired. Please sign in again.");
      // e.g. clear auth, redirect, etc.
    }

    // important: rethrow so local catch blocks still run if needed
    return Promise.reject(error);
  }
);