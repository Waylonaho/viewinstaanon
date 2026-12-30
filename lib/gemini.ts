import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Single server-side Gemini helper for every AI route.
 *
 * - Defaults to a free-tier Flash model. Set GEMINI_MODEL to override.
 * - Fails over across GEMINI_API_KEY, GEMINI_API_KEY_BACKUP_1,
 *   GEMINI_API_KEY_BACKUP_2, and any comma-separated GEMINI_API_KEYS
 *   when Google returns 429 (quota / rate limit) or 503 (unavailable).
 * - Never throws and never leaks raw Google errors or key fragments.
 *   Callers get a clean result object and decide how to degrade.
 */

export const GEMINI_CAPACITY_MESSAGE =
  'Our AI analysis engine is temporarily at capacity right now. Your core public metrics are still shown below—please try again in a few minutes.';

export const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';

const PER_KEY_TIMEOUT_MS = 20_000;

export function getGeminiModelName(): string {
  return process.env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL;
}

export function getGeminiApiKeys(): string[] {
  const raw = [
    process.env.GEMINI_API_KEY,
    process.env.GEMINI_API_KEY_BACKUP_1,
    process.env.GEMINI_API_KEY_BACKUP_2,
    ...(process.env.GEMINI_API_KEYS?.split(',') ?? []),
  ];
  const seen = new Set<string>();
  const keys: string[] = [];
  for (const candidate of raw) {
    const key = candidate?.trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    keys.push(key);
  }
  return keys;
}

function readStatus(err: unknown): number | undefined {
  const status = (err as { status?: unknown } | null)?.status;
  return typeof status === 'number' ? status : undefined;
}

function isRetryableError(err: unknown): boolean {
  const status = readStatus(err);
  if (status === 429 || status === 503 || status === 502 || status === 504) return true;
  const code = (err as { code?: unknown } | null)?.code;
  const message = err instanceof Error ? err.message : String(err ?? '');
  return /429|502|503|504|RESOURCE_EXHAUSTED|UNAVAILABLE|overloaded|rate limit|quota|timeout|timed out|fetch failed|network|socket|ECONN|ETIMEDOUT/i.test(
    `${String(code ?? '')} ${message}`
  );
}

export type GeminiJsonResult<T> =
  | { ok: true; data: T; model: string }
  | { ok: false; reason: 'capacity' | 'no_keys' | 'error'; message: string };

export async function generateGeminiJson<T = any>(options: {
  prompt: string;
  generationConfig?: Record<string, any>;
}): Promise<GeminiJsonResult<T>> {
  const keys = getGeminiApiKeys();
  const modelName = getGeminiModelName();

  if (keys.length === 0) {
    return { ok: false as const, reason: 'no_keys', message: GEMINI_CAPACITY_MESSAGE };
  }

  let sawRetryableError = false;

  for (const apiKey of keys) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel(
        {
          model: modelName,
          generationConfig: {
            responseMimeType: 'application/json',
            ...(options.generationConfig ?? {}),
          } as any,
        },
        { timeout: PER_KEY_TIMEOUT_MS }
      );
      const result = await model.generateContent(options.prompt);
      const text = result.response.text();
      return { ok: true as const, data: JSON.parse(text) as T, model: modelName };
    } catch (err) {
      const status = readStatus(err);
      if (isRetryableError(err)) {
        sawRetryableError = true;
        // Try the next key. Log only stable metadata — never the key or raw payload.
        console.warn(
          `Gemini ${modelName} transient failure (${status ?? 'network'}); failing over to backup key.`
        );
        continue;
      }
      console.error(
        `Gemini ${modelName} request failed (${status ?? 'unknown'}).`
      );
      return {
        ok: false as const,
        reason: 'error',
        message: 'AI analysis could not finish right now. Please try again in a few minutes.',
      };
    }
  }

  return {
    ok: false as const,
    reason: sawRetryableError ? 'capacity' : 'error',
    message: sawRetryableError
      ? GEMINI_CAPACITY_MESSAGE
      : 'AI analysis could not finish right now. Please try again in a few minutes.',
  };
}
