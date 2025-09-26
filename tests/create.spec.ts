import { test, expect } from '@playwright/test';
import {
  CreateUserSchema,
  UpdateUserSchema,
  validateSchema,
} from '../utils/schema';

import { expectJsonResponse, ISO_DATETIME } from '../utils/http';

test.describe('User create/update API', () => {
  test('POST /users -> create user (201) with schema + fields validation', async ({
    request,
  }, testInfo) => {
    const payload = { name: 'morpheus', job: 'leader' };

    const res = await test.step('Call POST /api/users', async () =>
      request.post('/api/users', { data: payload }));

    const body = await test.step('Basic checks + JSON parse', async () =>
      expectJsonResponse(res, 201, testInfo, 'create-user'));

    await test.step('Schema validation', async () => {
      validateSchema(CreateUserSchema, body);
    });

    await test.step('Field assertions', async () => {
      expect(body).toMatchObject({ name: payload.name, job: payload.job });
      expect(typeof body.id).toBe('string');
      expect(typeof body.createdAt).toBe('string');
      expect(ISO_DATETIME.test(body.createdAt)).toBeTruthy();
    });
  });

  test('PUT /users/2 -> update user (200) with schema + fields validation', async ({
    request,
  }, testInfo) => {
    const payload = { name: 'neo', job: 'the one' };

    const res = await test.step('Call PUT /api/users/2', async () =>
      request.put('/api/users/2', { data: payload }));

    const body = await test.step('Basic checks + JSON parse', async () =>
      expectJsonResponse(res, 200, testInfo, 'update-user'));

    await test.step('Schema validation', async () => {
      validateSchema(UpdateUserSchema, body);
    });

    await test.step('Field assertions', async () => {
      expect(body).toMatchObject({ name: payload.name, job: payload.job });

      expect(typeof body.updatedAt).toBe('string');
      expect(ISO_DATETIME.test(body.updatedAt)).toBeTruthy();
    });
  }); //test
}); //test.describe
