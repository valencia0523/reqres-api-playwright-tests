import { expect, type APIResponse, type TestInfo } from '@playwright/test';

export const ISO_DATETIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/;

export async function expectJsonResponse<T = unknown>(
  res: APIResponse,
  expectedStatus: number,
  testInfo: TestInfo,
  attachName: string
): Promise<T> {
  expect(res.status(), `Unexpected status for ${attachName}`).toBe(
    expectedStatus
  );

  const ct = res.headers()['content-type'] ?? '';
  expect(ct.toLowerCase(), 'Response must be JSON').toContain(
    'application/json'
  );

  const raw = await res.text();

  if (res.status() !== expectedStatus) {
    await testInfo.attach(`${attachName}-raw`, {
      body: raw,
      contentType: ct || 'text/plain',
    });
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    await testInfo.attach(`${attachName}-invalid-json`, {
      body: raw,
      contentType: 'text/plain',
    });
    throw new Error(`Invalid JSON in ${attachName}`);
  }
}
