import { test, expect } from '@playwright/test';
import {
  listUsersSchema,
  singleUserSchema,
  emptyObjectSchema,
  validateSchema,
} from '../utils/schema';

test.describe('Users API', () => {
  test('GET /users?page=2 → list users with schema validation', async ({
    request,
  }) => {
    const res = await request.get('/api/users', { params: { page: 2 } });
    expect(res.ok()).toBeTruthy();
    expect(res.status()).toBe(200);

    const body = await res.json();
    const result = validateSchema(listUsersSchema, body);
    expect(result.valid, result.valid ? '' : result.message).toBeTruthy();

    expect(body.page).toBe(2);
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);

    for (const user of body.data) {
      expect(typeof user.id).toBe('number');
      expect(typeof user.email).toBe('string');
    }
  });

  test('GET /users/2 → single user with schema validation', async ({
    request,
  }) => {
    const res = await request.get('/api/users/2');
    expect(res.ok()).toBeTruthy();
    expect(res.status()).toBe(200);

    const body = await res.json();
    const result = validateSchema(singleUserSchema, body);
    expect(result.valid, result.valid ? '' : result.message).toBeTruthy();

    expect(body.data.id).toBe(2);
    expect(body.data.email).toContain('@');
  });

  test('GET /users/23 → 404 with empty object', async ({ request }) => {
    const res = await request.get('/api/users/23');
    expect(res.status()).toBe(404);

    const body = await res.json();
    const result = validateSchema(emptyObjectSchema, body);
    expect(result.valid, result.valid ? '' : result.message).toBeTruthy();
  });
});
