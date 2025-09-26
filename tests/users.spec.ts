import { test, expect } from '@playwright/test';
import {
  validateSchema,
  ListUsersSchema,
  SingleUserSchema,
  EmptyObjectSchema,
} from '../utils/schema';
import { expectJsonResponse } from '../utils/http';

test.describe('Users API', () => {
  test('GET /users?page=2 -> list users with schema validation', async ({
    request,
  }, testInfo) => {
    const res = await test.step('Call GET /api/users?page=2', async () =>
      request.get('/api/users', { params: { page: 2 } }));

    const body = await test.step('Basic checks + JSON parse', async () =>
      expectJsonResponse(res, 200, testInfo, 'list-users-response'));

    await test.step('Schema validation', async () => {
      validateSchema(ListUsersSchema, body);
    });

    await test.step('Field assertion', async () => {
      expect(body.page).toBe(2);
      expect(Array.isArray(body.data)).toBe(true);
      expect(body.data.length).toBeGreaterThan(0);

      for (const user of body.data) {
        expect(typeof user.id).toBe('number');
        expect(typeof user.email).toBe('string');
      }
    });
  });

  test('GET /users/2 -> single user with schema validation', async ({
    request,
  }, testInfo) => {
    const res = await test.step('Call GET /api/users/2', async () =>
      request.get('/api/users/2'));

    const body = await test.step('Basic checks + JSON parse', async () =>
      expectJsonResponse(res, 200, testInfo, 'single-user-response'));

    await test.step('Schema validation', async () => {
      validateSchema(SingleUserSchema, body);
    });

    await test.step('Field assertion', async () => {
      expect(body.data.id).toBe(2);
      expect(body.data.email).toContain('@');
    });
  });

  test('GET /users/23 → 404 with empty object', async ({
    request,
  }, testInfo) => {
    const res = await test.step('Call GET /api/users/23', async () =>
      request.get('/api/users/23'));

    const body = await test.step('Basic checks + JSON parse', async () =>
      expectJsonResponse(res, 404, testInfo, 'single-user-not-found'));

    await test.step('Schema validation', async () => {
      validateSchema(EmptyObjectSchema, body);
    });

    await test.step('Field assertions', async () => {
      expect(Object.keys(body).length).toBe(0);
    });
  });
});
