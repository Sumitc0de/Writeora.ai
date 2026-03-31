import axios from "axios";
import { API_BASE_URL } from "../config/apiBase";

const API = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
});

// Optional: Add an interceptor to debug 401s if they persist
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            console.warn("🔒 Unauthorized request (401) - session may have expired.");
        }
        return Promise.reject(error);
    }
);

export default API;

