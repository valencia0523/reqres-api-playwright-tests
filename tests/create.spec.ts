import { test, expect } from '@playwright/test';
import {
  createUserSchema,
  updateUserSchema,
  validateSchema,
} from '../utils/schema';

test.describe('User create/update API', () => {
  test('POST /users → create user (201) with schema validation', async ({
    request,
  }) => {
    const payload = { name: 'morpheus', job: 'leader' };
    const res = await request.post('/api/users', { data: payload });

    // debugging
    if (res.status() !== 201) {
      console.error('POST /users', res.url(), res.status(), await res.text());
    }

    expect(res.status()).toBe(201);

    const body = await res.json();
    const result = validateSchema(createUserSchema, body);
    expect(result.valid, result.valid ? '' : result.message).toBeTruthy();

    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(typeof body.id).toBe('string');
    expect(typeof body.createdAt).toBe('string');
  });

  test('PUT /users/2 → update user (200) with schema validation', async ({
    request,
    baseURL,
  }) => {
    const payload = { name: 'neo', job: 'the one' };
    const res = await request.put('/api/users/2', { data: payload });
    expect(res.ok()).toBeTruthy();
    expect(res.status()).toBe(200);

    const body = await res.json();
    const result = validateSchema(updateUserSchema, body);
    expect(result.valid, result.valid ? '' : result.message).toBeTruthy();

    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(typeof body.updatedAt).toBe('string');
  });
});
