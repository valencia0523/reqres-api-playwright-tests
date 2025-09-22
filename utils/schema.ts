import Ajv, { ErrorObject } from 'ajv';
import addFormats from 'ajv-formats';

const ajv = new Ajv({ allErrors: true, strict: true });
addFormats(ajv);

export type ValidationResult =
  | { valid: true }
  | { valid: false; errors: ErrorObject[] | null | undefined; message: string };

export const validateSchema = (
  schema: object,
  data: unknown
): ValidationResult => {
  const validate = ajv.compile(schema);
  const valid = validate(data);
  if (valid) return { valid: true };
  return {
    valid: false,
    errors: validate.errors,
    message: ajv.errorsText(validate.errors, { separator: '\n' }),
  };
};

export const listUsersSchema = {
  type: 'object',
  required: ['page', 'per_page', 'total', 'total_pages', 'data'],
  properties: {
    page: { type: 'integer' },
    per_page: { type: 'integer' },
    total: { type: 'integer' },
    total_pages: { type: 'integer' },
    data: {
      type: 'array',
      items: {
        type: 'object',
        required: ['id', 'email', 'first_name', 'last_name', 'avatar'],
        properties: {
          id: { type: 'integer' },
          email: { type: 'string', format: 'email' },
          first_name: { type: 'string' },
          last_name: { type: 'string' },
          avatar: { type: 'string' },
        },
        additionalProperties: true,
      },
    },
    support: { type: 'object', additionalProperties: true },
  },
  additionalProperties: true,
};

export const singleUserSchema = {
  type: 'object',
  required: ['data'],
  properties: {
    data: {
      type: 'object',
      required: ['id', 'email', 'first_name', 'last_name', 'avatar'],
      properties: {
        id: { type: 'integer' },
        email: { type: 'string', format: 'email' },
        first_name: { type: 'string' },
        last_name: { type: 'string' },
        avatar: { type: 'string' },
      },
      additionalProperties: true,
    },
    support: { type: 'object', additionalProperties: true },
  },
  additionalProperties: true,
};

export const emptyObjectSchema = {
  type: 'object',
  additionalProperties: false,
};

export const loginSuccessSchema = {
  type: 'object',
  required: ['token'],
  properties: {
    token: { type: 'string' },
  },
  additionalProperties: false,
};

export const loginErrorSchema = {
  type: 'object',
  required: ['error'],
  properties: {
    error: { type: 'string' },
  },
  additionalProperties: false,
};

export const createUserSchema = {
  type: 'object',
  required: ['name', 'job', 'id', 'createdAt'],
  properties: {
    name: { type: 'string' },
    job: { type: 'string' },
    id: { type: 'string' },
    createdAt: { type: 'string' }, // ISO datetime string
  },
  additionalProperties: true,
};

export const updateUserSchema = {
  type: 'object',
  required: ['name', 'job', 'updatedAt'],
  properties: {
    name: { type: 'string' },
    job: { type: 'string' },
    updatedAt: { type: 'string' },
  },
  additionalProperties: true,
};
