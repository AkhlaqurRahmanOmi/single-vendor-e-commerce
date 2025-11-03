/**
 * SWR Fetcher for real-time data
 * Uses API client with Bearer token authentication
 */
import { apiClient } from './api-client';

export const swrFetcher = async (url: string) => {
  const response = await apiClient.get(url);
  return response.data;
};
