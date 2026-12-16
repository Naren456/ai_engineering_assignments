import axios from 'axios';
import type { CareerRequest } from '../types/career';

/**
 * Base URL of the Express backend, configured via Vite env vars.
 * Falls back to the local dev server so the app works without a .env file.
 */
export const API_BASE_URL: string = (
  import.meta.env.VITE_API_URL ?? 'http://localhost:3000'
).replace(/\/+$/, '');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 180_000, // The research agent searches the web; this can take a while.
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Sends a student profile via POST /career/analyze.
 * Resolves with the agent's final roadmap text only.
 */
export async function analyzeCareer(input: CareerRequest): Promise<string> {
  try {
    const { data } = await apiClient.post<{ response: string }>(
      '/career/analyze',
      input,
    );

    const response = data?.response;
    if (typeof response !== 'string' || response.trim() === '') {
      throw new Error(
        'The backend returned an empty response. Please try researching again.',
      );
    }

    return response;
  } catch (error) {
    if (!axios.isAxiosError(error)) {
      throw error instanceof Error
        ? error
        : new Error('Something unexpected went wrong. Please try again.');
    }

    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
      throw new Error(
        'The request timed out. Researching current requirements can take a few minutes — please try again.',
      );
    }

    if (!error.response) {
      throw new Error(
        `Cannot reach the backend at ${API_BASE_URL}. Make sure it is running (npm run dev in the Backend folder), then try again.`,
      );
    }

    const body = error.response.data as
      | { errors?: { message?: string }[]; error?: string }
      | undefined;
    const status = error.response.status;

    if (status === 400) {
      const message = body?.errors
        ?.map((issue) => issue?.message)
        .filter((message): message is string => Boolean(message))
        .join(' ');
      throw new Error(
        message || 'Please check the target role and skills, then try again.',
      );
    }

    if (status === 502) {
      throw new Error(
        body?.error ||
          'Research could not be completed right now. Search or the AI model may be unavailable — please try again.',
      );
    }

    throw new Error(
      `The backend returned an unexpected error (HTTP ${status}). Please try again.`,
    );
  }
}
