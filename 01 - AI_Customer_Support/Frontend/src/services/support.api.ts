import axios, { AxiosError } from 'axios';
import type { SupportReplyRequest, SupportReplyResponse } from '../types/support';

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

const SUPPORT_REPLY_PATH = '/support/reply';
const REQUEST_TIMEOUT_MS = 65_000; // Backend allows the model up to 60s.

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
  },
});

export type SupportApiErrorKind =
  | 'validation'
  | 'model'
  | 'not-found'
  | 'timeout'
  | 'network'
  | 'unknown';

export class SupportApiError extends Error {
  readonly kind: SupportApiErrorKind;
  readonly status?: number;

  constructor(message: string, kind: SupportApiErrorKind, status?: number) {
    super(message);
    this.name = 'SupportApiError';
    this.kind = kind;
    this.status = status;
  }
}

interface ValidationIssue {
  message?: string;
}

function extractValidationMessage(data: unknown): string | undefined {
  if (data && typeof data === 'object' && 'errors' in data) {
    const issues = (data as { errors?: ValidationIssue[] }).errors;
    const messages = issues
      ?.map((issue) => issue?.message)
      .filter((message): message is string => Boolean(message));
    if (messages && messages.length > 0) {
      return messages.join(' ');
    }
  }
  return undefined;
}

function toSupportApiError(error: unknown): SupportApiError {
  if (error instanceof SupportApiError) {
    return error;
  }

  if (!axios.isAxiosError(error)) {
    return new SupportApiError(
      'Something unexpected went wrong while generating the reply. Please try again.',
      'unknown',
    );
  }

  const axiosError = error as AxiosError<unknown>;
  const status = axiosError.response?.status;

  if (axiosError.code === 'ECONNABORTED' || axiosError.code === 'ETIMEDOUT') {
    return new SupportApiError(
      'The request timed out. The AI model took too long to respond — please try again.',
      'timeout',
      status,
    );
  }

  if (!axiosError.response) {
    return new SupportApiError(
      `Cannot reach the backend at ${API_BASE_URL}. Make sure the server is running (npm run dev in the Backend folder), then try again.`,
      'network',
    );
  }

  if (status === 400) {
    const message =
      extractValidationMessage(axiosError.response.data) ??
      'Please check the customer name and complaint, then try again.';
    return new SupportApiError(message, 'validation', status);
  }

  if (status === 404) {
    return new SupportApiError(
      `Endpoint not found at ${API_BASE_URL}${SUPPORT_REPLY_PATH}. Check that the backend exposes POST /support/reply.`,
      'not-found',
      status,
    );
  }

  if (status === 502) {
    return new SupportApiError(
      'The AI model could not generate a response right now. Please try again in a moment.',
      'model',
      status,
    );
  }

  return new SupportApiError(
    `The backend returned an unexpected error (HTTP ${status ?? 'unknown'}). Please try again.`,
    'unknown',
    status,
  );
}

/**
 * Generates a support reply draft via POST ${VITE_API_URL}/support/reply.
 * Resolves with the reply text only — never returns a fabricated response.
 */
export async function generateSupportReply(
  input: SupportReplyRequest,
): Promise<string> {
  try {
    const { data } = await apiClient.post<SupportReplyResponse>(
      SUPPORT_REPLY_PATH,
      {
        customerName: input.customerName.trim(),
        complaint: input.complaint.trim(),
        tone: input.tone,
      },
    );

    const response = data?.response;
    if (typeof response !== 'string' || response.trim() === '') {
      throw new SupportApiError(
        'The backend returned an empty response. Please try generating again.',
        'model',
      );
    }

    return response;
  } catch (error) {
    throw toSupportApiError(error);
  }
}

/**
 * Probes GET /health on the backend.
 * Resolves true if the server responds at all, false on network/timeout errors.
 */
export async function checkBackendConnection(
  timeoutMs = 5_000,
): Promise<boolean> {
  try {
    await axios.get(`${API_BASE_URL}/health`, {
      timeout: timeoutMs,
      headers: { 'Content-Type': 'application/json' },
    });
    return true;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      // Any HTTP response (even an error status) means the server is reachable.
      return true;
    }
    return false;
  }
}
