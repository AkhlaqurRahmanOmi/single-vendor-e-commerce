import axios from 'axios';
import { ApiResponse, ApiError } from './api-types';
import { tokenStorage } from './token-storage';

// API Client Configuration
interface ApiClientConfig {
  baseURL: string;
  timeout: number;
  withCredentials: boolean;
}

// Error Classification for better error handling
interface ErrorClassification {
  type: 'network' | 'authentication' | 'authorization' | 'validation' | 'server' | 'unknown';
  severity: 'low' | 'medium' | 'high' | 'critical';
  recoverable: boolean;
  userMessage: string;
  technicalMessage: string;
  retryable: boolean;
}

class ApiClient {
  private client: any;
  private isRefreshing = false;
  private failedQueue: Array<{
    resolve: (value?: any) => void;
    reject: (reason?: any) => void;
  }> = [];

  constructor(config: ApiClientConfig) {
    this.client = axios.create({
      ...config,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });
    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request Interceptor - Add Bearer token
    this.client.interceptors.request.use(
      (config: any) => {
        // Add Authorization header with Bearer token
        const token = tokenStorage.getAccessToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        // Add request timestamp for debugging
        config.metadata = { startTime: new Date() };

        // Log request in development
        if (process.env.NODE_ENV === "development") {
          console.log(
            `🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`,
            {
              params: config.params,
              data: config.data,
              hasAuthHeader: !!config.headers.Authorization,
              authHeaderPreview: config.headers.Authorization
                ? config.headers.Authorization.substring(0, 20) + "..."
                : "None",
            }
          );
        }

        return config;
      },
      (error: any) => {
        console.error("❌ Request interceptor error:", error);
        return Promise.reject(error);
      }
    );

    // Response Interceptor
    this.client.interceptors.response.use(
      (response: any) => {
        // Log response in development
        if (process.env.NODE_ENV === "development") {
          const duration =
            new Date().getTime() -
            response.config.metadata?.startTime?.getTime();
          console.log(
            `✅ API Response: ${response.config.method?.toUpperCase()} ${
              response.config.url
            }`,
            {
              status: response.status,
              duration: `${duration}ms`,
              data: response.data,
            }
          );
        }

        return response;
      },
      async (error: any) => {
        const originalRequest = error.config as any;

        // Log error in development with safe, readable payload
        // Skip logging for 401 errors (expected when user not authenticated)
        if (process.env.NODE_ENV === "development" && error?.response?.status !== 401) {
          const baseURL = originalRequest?.baseURL || this.client?.defaults?.baseURL || '';
          const partialUrl = originalRequest?.url || '';
          const fullUrl = `${baseURL?.replace(/\/$/, '')}${partialUrl?.startsWith('/') ? '' : '/'}${partialUrl}`;
          let responseData: any = null;
          try {
            responseData = typeof error?.response?.data === 'string'
              ? error.response.data
              : error?.response?.data
                ? JSON.stringify(error.response.data)
                : null;
          } catch {
            responseData = '[unserializable]';
          }
          let requestData: any = null;
          try {
            requestData = typeof originalRequest?.data === 'string'
              ? originalRequest.data
              : originalRequest?.data
                ? JSON.stringify(originalRequest.data)
                : null;
          } catch {
            requestData = '[unserializable]';
          }

          console.error('❌ API Error:', {
            method: originalRequest?.method?.toUpperCase?.() || null,
            url: partialUrl || null,
            baseURL: baseURL || null,
            fullUrl,
            status: error?.response?.status ?? null,
            message: error?.message ?? null,
            data: responseData,
            requestData,
          });
        }

        // Handle 401 Unauthorized errors
        if (error.response?.status === 401 && !originalRequest._retry) {
          if (this.isRefreshing) {
            // If already refreshing, queue the request
            return new Promise((resolve, reject) => {
              this.failedQueue.push({ resolve, reject });
            })
              .then(() => {
                return this.client(originalRequest);
              })
              .catch((err) => {
                return Promise.reject(err);
              });
          }

          originalRequest._retry = true;
          this.isRefreshing = true;

          try {
            // Attempt to refresh the token
            await this.refreshToken();

            // Process the failed queue
            this.processQueue(null);

            // Retry the original request
            return this.client(originalRequest);
          } catch (refreshError) {
            // Refresh failed, redirect to login
            this.processQueue(refreshError);
            this.redirectToLogin();
            return Promise.reject(refreshError);
          } finally {
            this.isRefreshing = false;
          }
        }

        // Handle other errors
        const classifiedError = this.classifyError(error);
        this.handleError(classifiedError);

        return Promise.reject(error);
      }
    );
  }

  private async refreshToken(): Promise<void> {
    try {
      const refreshToken = tokenStorage.getRefreshToken();
      if (!refreshToken) {
        throw new Error("No refresh token available");
      }

      // Call refresh endpoint
      const response = await this.client.post("/auth/refresh-tokens", {
        refreshToken,
      });

      // Update tokens
      const { accessToken, refreshToken: newRefreshToken } = response.data.data;
      tokenStorage.setTokens(accessToken, newRefreshToken);

      console.log("🔄 Token refreshed successfully");
    } catch (error) {
      console.error("❌ Token refresh failed:", error);
      throw error;
    }
  }

  private processQueue(error: any): void {
    this.failedQueue.forEach(({ resolve, reject }) => {
      if (error) {
        reject(error);
      } else {
        resolve();
      }
    });

    this.failedQueue = [];
  }

  private redirectToLogin(): void {
    // Clear stored tokens
    tokenStorage.clear();

    // Redirect to login page
    if (typeof window !== "undefined") {
      const currentPath = window.location.pathname;
      const loginUrl = `/auth/login${
        currentPath !== "/auth/login" ? `?session=expired` : ""
      }`;
      window.location.href = loginUrl;
    }
  }

  private classifyError(error: any): ErrorClassification {
    const status = error.response?.status;
    const message = error.message;

    if (!error.response) {
      return {
        type: "network",
        severity: "high",
        recoverable: true,
        userMessage:
          "Network connection error. Please check your internet connection and try again.",
        technicalMessage: message || "No response received",
        retryable: true,
      };
    }

    if (status === 401) {
      return {
        type: "authentication",
        severity: "high",
        recoverable: true,
        userMessage: "Your session has expired. Please sign in again.",
        technicalMessage: error.response?.data?.message || message,
        retryable: false,
      };
    }

    if (status === 403) {
      return {
        type: "authorization",
        severity: "medium",
        recoverable: false,
        userMessage: "You do not have permission to perform this action.",
        technicalMessage: error.response?.data?.message || message,
        retryable: false,
      };
    }

    if (status === 400 || status === 422) {
      return {
        type: "validation",
        severity: "low",
        recoverable: false,
        userMessage: "Please check your input and try again.",
        technicalMessage: error.response?.data?.message || message,
        retryable: false,
      };
    }

    if (status && status >= 500) {
      return {
        type: "server",
        severity: "critical",
        recoverable: true,
        userMessage: "Server error occurred. Please try again later.",
        technicalMessage: error.response?.data?.message || message,
        retryable: true,
      };
    }

    return {
      type: "unknown",
      severity: "medium",
      recoverable: true,
      userMessage: "An unexpected error occurred. Please try again.",
      technicalMessage: error.response?.data?.message || message,
      retryable: true,
    };
  }

  private handleError(error: ErrorClassification): void {
    console.error("🔥 Classified Error:", {
      type: error.type,
      severity: error.severity,
      recoverable: error.recoverable,
      userMessage: error.userMessage,
      technicalMessage: error.technicalMessage,
      retryable: error.retryable,
    });

    if (error.severity === "critical") {
      console.error("CRITICAL ERROR:", error.technicalMessage);
    }
  }

  // Public API methods
  async get<T>(url: string, config?: any): Promise<ApiResponse<T>> {
    const response = await this.client.get(url, config);
    return response.data;
  }

  async post<T>(
    url: string,
    data?: any,
    config?: any
  ): Promise<ApiResponse<T>> {
    const response = await this.client.post(url, data, config);
    return response.data;
  }

  async put<T>(url: string, data?: any, config?: any): Promise<ApiResponse<T>> {
    const response = await this.client.put(url, data, config);
    return response.data;
  }

  async patch<T>(
    url: string,
    data?: any,
    config?: any
  ): Promise<ApiResponse<T>> {
    const response = await this.client.patch(url, data, config);
    return response.data;
  }

  async delete<T>(url: string, config?: any): Promise<ApiResponse<T>> {
    const response = await this.client.delete(url, config);
    return response.data;
  }

  // Get the underlying axios instance for advanced usage
  getClient(): any {
    return this.client;
  }
}

// Create and configure the API client instance
const apiClientConfig: ApiClientConfig = {
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1',
  timeout: 30000, // 30 seconds
  withCredentials: false, // Will be enabled after implementing Bearer token auth
};

// Export the configured API client instance
export const apiClient = new ApiClient(apiClientConfig);

// Export types for use in other files
export type { ApiClientConfig, ErrorClassification };