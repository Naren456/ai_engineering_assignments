import axios from 'axios';
import type { EvaluateRequest, InterviewFeedback } from '../types/interview';

/**
 * Base URL of the Express backend, configured via Vite env vars.
 * Falls back to the local dev server so the app works without a .env file.
 * The model API key lives only on the backend — never import it here.
 */
export const API_BASE_URL: string = (
  import.meta.env.VITE_API_URL ?? 'http://localhost:3000'
).replace(/\/+$/, '');

/**
 * Display name of the backend model, from VITE_MODEL_NAME in .env.
 * Keep in sync with NVIDIA_MODEL in Backend/.env.
 */
export const MODEL_NAME: string =
  import.meta.env.VITE_MODEL_NAME ?? 'minimaxai/minimax-m3.1-flash';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 65_000, // Backend allows the model up to 60s.
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Sends one answer for evaluation via POST /interview/evaluate.
 * Resolves with the structured feedback — never returns a fabricated one.
 */
export async function evaluateAnswer(
  input: EvaluateRequest,
): Promise<InterviewFeedback> {
  try {
    const { data } = await apiClient.post<{ response: InterviewFeedback }>(
      '/interview/evaluate',
      {
        topic: input.topic,
        difficulty: input.difficulty,
        question: input.question.trim(),
        answer: input.answer.trim(),
        referenceAnswer: input.referenceAnswer?.trim() || undefined,
      },
    );

    const response = data?.response;
    if (!response || typeof response !== 'object') {
      throw new Error(
        'The backend returned an empty response. Please try evaluating again.',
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
        'The request timed out. The AI took too long to respond — please try again.',
      );
    }

    if (!error.response) {
      throw new Error(
        `Cannot reach the backend at ${API_BASE_URL}. Make sure it is running (npm run dev in the Backend folder), then try again.`,
      );
    }

    const status = error.response.status;

    if (status === 400) {
      const issues = error.response.data?.errors as
        | { message?: string }[]
        | undefined;
      const message = issues
        ?.map((issue) => issue?.message)
        .filter((message): message is string => Boolean(message))
        .join(' ');
      throw new Error(
        message || 'Please check the question and answer, then try again.',
      );
    }

    if (status === 502) {
      throw new Error(
        'The AI could not evaluate your answer right now. Please try again in a moment.',
      );
    }

    throw new Error(
      `The backend returned an unexpected error (HTTP ${status}). Please try again.`,
    );
  }
}
