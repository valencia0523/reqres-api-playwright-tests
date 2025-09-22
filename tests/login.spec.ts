import { test, expect } from '@playwright/test';
import {
  loginSuccessSchema,
  loginErrorSchema,
  validateSchema,
} from '../utils/schema';

test.describe('Auth (Login) API', () => {
  test('POST /login → success with token', async ({ request }) => {
    const res = await request.post('/api/login', {
      data: {
        email: 'eve.holt@reqres.in',
        password: 'cityslicka',
      },
    });
    expect(res.ok()).toBeTruthy();
    expect(res.status()).toBe(200);

    const body = await res.json();
    const result = validateSchema(loginSuccessSchema, body);
    expect(result.valid, result.valid ? '' : result.message).toBeTruthy();

    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);
  });

  test('POST /login → 400 when missing password', async ({ request }) => {
    const res = await request.post('/api/login', {
      data: {
        email: 'peter@klaven',
      },
    });
    expect(res.status()).toBe(400);

    const body = await res.json();
    const result = validateSchema(loginErrorSchema, body);
    expect(result.valid, result.valid ? '' : result.message).toBeTruthy();

    expect(body.error.toLowerCase()).toContain('missing password');
  });
});
