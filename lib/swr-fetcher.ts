/**
 * SWR Fetcher for real-time data
 * Uses API client with Bearer token authentication
 */
import { apiClient } from './api-client';

export const swrFetcher = async (url: string) => {
  try {
    const response = await apiClient.get(url);
    // Return the data, or throw error if undefined
    if (response?.data === undefined) {
      throw new Error('Fetcher returned undefined data');
    }
    return response.data;
  } catch (error) {
    console.error('SWR Fetcher error:', error);
    // Re-throw the error so SWR can handle it properly
    throw error;
  }
};
