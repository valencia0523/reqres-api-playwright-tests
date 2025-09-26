import { test, expect } from '@playwright/test';
import {
  validateSchema,
  LoginSuccessSchema,
  LoginErrorSchema,
} from '../utils/schema';
import { expectJsonResponse } from '../utils/http';

test.describe('Auth (Login) API', () => {
  test('POST /login -> success with token', async ({ request }, testInfo) => {
    const res = await test.step('Call POST /api/login', async () =>
      request.post('/api/login', {
        data: {
          email: 'eve.holt@reqres.in',
          password: 'cityslicka',
        },
      }));
    const body = await test.step('Basic checks + JSON parse', async () =>
      expectJsonResponse(res, 200, testInfo, 'successful-login'));

    await test.step('Schema validation', async () => {
      validateSchema(LoginSuccessSchema, body);
    });

    await test.step('Field assertions', async () => {
      expect(typeof body.token).toBe('string');
      expect(body.token.length).toBeGreaterThan(0);
    });
  });

  test('POST /login -> 400 when missing password', async ({
    request,
  }, testInfo) => {
    const res = await test.step('Call POST /api/login', async () =>
      request.post('/api/login', {
        data: {
          email: 'peter@klaven',
        },
      }));
    const body = await test.step('Basic checks + JSON parse', async () =>
      expectJsonResponse(res, 400, testInfo, 'unsuccessful-login'));

    await test.step('Schema validation', async () => {
      validateSchema(LoginErrorSchema, body);
    });

    await test.step('Field assertions', async () => {
      expect(body.error).toMatch(/missing password/i);
    });
  });
});
