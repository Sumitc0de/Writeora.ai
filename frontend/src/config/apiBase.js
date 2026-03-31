const trimTrailingSlash = (url) => url.replace(/\/+$/, "");

const getApiBaseUrl = () => {
  const useLocal = import.meta.env.VITE_USE_LOCAL === "true";
  const localUrl = import.meta.env.VITE_LOCAL_API_URL?.trim();
  const prodUrl = import.meta.env.VITE_PROD_API_URL?.trim();

  // If a toggle is provided, use it
  if (useLocal && localUrl) return trimTrailingSlash(localUrl);
  if (!useLocal && prodUrl) return trimTrailingSlash(prodUrl);

  // Fallback if no toggle or variables found
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    const isIpHost = /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
    const isLocalHost = host === "localhost" || host === "127.0.0.1" || isIpHost;

    if (isLocalHost) {
      return `http://${host}:8000`;
    }
  }

  return prodUrl || "https://writeora-backend.onrender.com";
};

export const API_BASE_URL = getApiBaseUrl();
