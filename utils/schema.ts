import Ajv, { type ErrorObject, type ValidateFunction } from 'ajv';
import addFormats from 'ajv-formats';

const ajv = new Ajv({
  allErrors: true,
  strict: !!process.env.CI,
});
addFormats(ajv);

const cache = new WeakMap<object, ValidateFunction>();

function validator(schema: object): ValidateFunction {
  let v = cache.get(schema);
  if (!v) {
    v = ajv.compile(schema);
    cache.set(schema, v);
  }
  return v;
}

function formatErrors(errors: ErrorObject[] | null | undefined): string {
  if (!errors?.length) return '';
  return errors
    .map(
      (e) =>
        `${e.instancePath || '(root)'} ${e.message ?? ''} ${e.params ? JSON.stringify(e.params) : ''}`
    )
    .join('\n');
}

export function validateSchema(schema: object, data: unknown): void {
  const v = validator(schema);
  if (!v(data)) {
    throw new Error(`Schema validation failed:\n${formatErrors(v.errors)}`);
  }
}

export const UserSchema = {
  type: 'object',
  properties: {
    id: { type: 'integer', minimum: 1 },
    email: { type: 'string', format: 'email' },
    first_name: { type: 'string', minLength: 1 },
    last_name: { type: 'string', minLength: 1 },
    avatar: { type: 'string', format: 'uri' },
  },
  required: ['id', 'email', 'first_name', 'last_name', 'avatar'],
  additionalProperties: false,
};

export const ListUsersSchema = {
  type: 'object',
  properties: {
    page: { type: 'integer', minimum: 1 },
    per_page: { type: 'integer', minimum: 1 },
    total: { type: 'integer', minimum: 0 },
    total_pages: { type: 'integer', minimum: 0 },
    data: {
      type: 'array',
      items: UserSchema,
    },
    support: {
      type: 'object',
      properties: {
        url: { type: 'string', format: 'uri' },
        text: { type: 'string', minLength: 1 },
      },
      required: ['url', 'text'],
      additionalProperties: false,
    },
  },
  required: ['page', 'per_page', 'total', 'total_pages', 'data', 'support'],
  additionalProperties: false,
} as const;

export const SingleUserSchema = {
  type: 'object',
  properties: {
    data: UserSchema,
    support: {
      type: 'object',
      properties: {
        url: { type: 'string', format: 'uri' },
        test: { type: 'string', minLength: 1 },
      },
    },
  },
  required: ['data', 'support'],
  additionalProperties: false,
} as const;

export const EmptyObjectSchema = {
  type: 'object',
  properties: {},
  required: [],
  additionalProperties: false,
} as const;

export const LoginSuccessSchema = {
  type: 'object',
  properties: {
    token: { type: 'string' },
  },
  required: ['token'],
  additionalProperties: false,
} as const;

export const LoginErrorSchema = {
  type: 'object',
  properties: {
    error: { type: 'string', minLength: 1 },
  },
  required: ['error'],
  additionalProperties: false,
} as const;

export const CreateUserSchema = {
  type: 'object',
  properties: {
    name: { type: 'string', minLength: 1 },
    job: { type: 'string', minLength: 1 },
    id: { type: 'string', minLength: 1 },
    createdAt: { type: 'string', format: 'date-time' },
  },
  required: ['name', 'job', 'id', 'createdAt'],
  additionalProperties: false,
} as const;

export const UpdateUserSchema = {
  type: 'object',
  properties: {
    name: { type: 'string', minLength: 1 },
    job: { type: 'string', minLength: 1 },
    updatedAt: { type: 'string', format: 'date-time' },
  },
  required: ['name', 'job', 'updatedAt'],
  additionalProperties: false,
} as const;
