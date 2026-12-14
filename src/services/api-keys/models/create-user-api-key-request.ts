import { z } from 'zod';

/**
 * Zod schema for the CreateUserApiKeyRequest model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const createUserApiKeyRequest = z.lazy(() => {
  return z.object({
    type: z.string(),
    name: z
      .string()
      .min(3)
      .max(50)
      .regex(/^[a-zA-Z0-9][\w-]{2,49}$/),
  });
});

/**
 * @typedef {CreateUserApiKeyRequest} createUserApiKeyRequest
 * @property {CreateUserApiKeyRequestType} type - The API key's type.
 * @property {string} name - The API key's name. The name must be 3 to 50 characters long, start with an alphanumeric character, and contain at least one letter. It can only contain letters, numbers, underscores, and hyphens, and it cannot contain spaces.
 */
export type CreateUserApiKeyRequest = z.infer<typeof createUserApiKeyRequest>;

/**
 * Zod schema for mapping API responses to the CreateUserApiKeyRequest application shape.
 * Handles any property name transformations from the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const createUserApiKeyRequestResponse = z.lazy(() => {
  return z
    .object({
      type: z.string(),
      name: z
        .string()
        .min(3)
        .max(50)
        .regex(/^[a-zA-Z0-9][\w-]{2,49}$/),
    })
    .transform((data) => ({
      type: data['type'],
      name: data['name'],
    }));
});

/**
 * Zod schema for mapping the CreateUserApiKeyRequest application shape to API requests.
 * Handles any property name transformations required by the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const createUserApiKeyRequestRequest = z.lazy(() => {
  return z
    .object({
      type: z.string(),
      name: z
        .string()
        .min(3)
        .max(50)
        .regex(/^[a-zA-Z0-9][\w-]{2,49}$/),
    })
    .transform((data) => ({
      type: data['type'],
      name: data['name'],
    }));
});
