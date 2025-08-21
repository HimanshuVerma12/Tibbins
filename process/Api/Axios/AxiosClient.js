import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

let isRefreshing = false;
let refreshSubscribers = [];

const subscribeTokenRefresh = (cb) => {
  refreshSubscribers.push(cb);
};

const onTokenRefreshed = () => {
  refreshSubscribers.forEach((cb) => cb());
  refreshSubscribers = [];
};

// Base URLs for different services
const BASE_URLS = {
  AUTH: "https://integrity-backend-staging-olw5zrrd3a-ey.a.run.app",
  TIBBINS: "https://tibbins-olw5zrrd3a-ew.a.run.app",
};

const AUTH_ENDPOINTS = [
  "auth/login-mobile",
  "/auth/login-mobile",
  "auth/logout",
  "/auth/logout",
  "auth/refresh-session",
  "/auth/refresh-session",
];

// Function to determine which base URL to use
const getBaseUrl = (url) => {
  // Normalize the URL by removing leading slash for comparison
  const normalizedUrl = url.startsWith("/") ? url.substring(1) : url;

  // Check if the URL is an auth endpoint
  const isAuthEndpoint = AUTH_ENDPOINTS.some((endpoint) => {
    const normalizedEndpoint = endpoint.startsWith("/")
      ? endpoint.substring(1)
      : endpoint;
    return (
      normalizedUrl.startsWith(normalizedEndpoint) ||
      normalizedUrl.includes(normalizedEndpoint)
    );
  });

  const selectedBaseUrl = isAuthEndpoint ? BASE_URLS.AUTH : BASE_URLS.TIBBINS;

  return selectedBaseUrl;
};

// Create axios instance with dynamic base URL
const axiosClient = axios.create({
  timeout: 10000,
  withCredentials: true, // Enable cookies for session-based auth
});

// Request interceptor
axiosClient.interceptors.request.use(
  async (config) => {
    // Determine and set the appropriate base URL
    const baseUrl = getBaseUrl(config.url);
    config.baseURL = baseUrl;

    // Add token to headers if available
    const token = await AsyncStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Ensure cookies are sent
    config.withCredentials = true;

    return config;
  },
  (error) => {
    console.error("❌ Request interceptor error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor
axiosClient.interceptors.response.use(
  (response) => {
    console.log(
      `✅ API Success: ${response.config.method?.toUpperCase()} ${
        response.config.baseURL
      }/${response.config.url}`
    );
    return response;
  },
  async (error) => {
    console.error(
      `❌ API Error: ${error.config?.method?.toUpperCase()} ${
        error.config?.baseURL
      }/${error.config?.url} - ${error.response?.status || error.message}`
    );

    const originalRequest = error.config;

    // Check if error is 401 and we haven't already tried to refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      // Don't try to refresh if this is already a refresh request
      if (originalRequest.url?.includes("auth/refresh-session")) {
        // If refresh endpoint fails, just clear local state (no API logout)
        console.log("🔄 Refresh failed - clearing local state");
        try {
          const authStore = await import("../../Stores/AuthStore");
          await authStore.default.getState().logout();
        } catch (importError) {
          console.error("Error importing auth store:", importError);
        }
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      if (!isRefreshing) {
        isRefreshing = true;

        try {
          console.log("🔄 Attempting to refresh session...");

          // Use the AUTH base URL for refresh session
          const refreshResponse = await axiosClient.post(
            "/auth/refresh-session",
            {},
            {
              baseURL: BASE_URLS.AUTH,
              withCredentials: true,
            }
          );

          console.log("✅ Session refreshed successfully");

          // Update token in AsyncStorage if provided
          if (refreshResponse?.data?.token) {
            try {
              await AsyncStorage.setItem('token', refreshResponse.data.token);
              console.log('🔄 Updated token in AsyncStorage after refresh');
            } catch (storageError) {
              console.error('Error updating token in storage:', storageError);
            }
          }

          // Notify all waiting requests that token is refreshed
          onTokenRefreshed();

          // Retry the original request with the correct base URL
          const retryBaseUrl = getBaseUrl(originalRequest.url);
          originalRequest.baseURL = retryBaseUrl;

          return axiosClient(originalRequest);
        } catch (refreshError) {
          console.error("❌ Session refresh failed:", refreshError);

          // Clear local state (no API logout call)
          console.log("🔄 Session refresh failed - clearing local state");
          try {
            const authStore = await import("../../Stores/AuthStore");
            await authStore.default.getState().logout();
          } catch (importError) {
            console.error("Error importing auth store:", importError);
          }

          // Clear all waiting requests
          refreshSubscribers = [];

          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }

      // If already refreshing, queue this request
      return new Promise((resolve, reject) => {
        subscribeTokenRefresh(() => {
          // Retry the original request with refreshed session and correct base URL
          const retryBaseUrl = getBaseUrl(originalRequest.url);
          originalRequest.baseURL = retryBaseUrl;
          resolve(axiosClient(originalRequest));
        });
      });
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
