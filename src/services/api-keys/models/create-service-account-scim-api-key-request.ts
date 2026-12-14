import { z } from 'zod';

/**
 * Zod schema for the CreateServiceAccountScimApiKeyRequest model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const createServiceAccountScimApiKeyRequest = z.lazy(() => {
  return z.object({
    type: z.string(),
    name: z
      .string()
      .min(3)
      .max(50)
      .regex(/^[a-zA-Z0-9][\w-]{2,49}$/),
    serviceAccountId: z.number().gte(1),
    lifetime: z.number().optional(),
  });
});

/**
 * @typedef {CreateServiceAccountScimApiKeyRequest} createServiceAccountScimApiKeyRequest
 * @property {CreateServiceAccountScimApiKeyRequestType} type - The API key's type.
 * @property {string} name - The API key's name. The name must be 3 to 50 characters long, start with an alphanumeric character, and contain at least one letter. It can only contain letters, numbers, underscores, and hyphens, and it cannot contain spaces.
 * @property {number} serviceAccountId - The ID of the service account that owns the key. The service account must belong to your team, and it can be disabled.
 * @property {ApiKeyLifetime} lifetime - The number of days the key is valid for.
 */
export type CreateServiceAccountScimApiKeyRequest = z.infer<
  typeof createServiceAccountScimApiKeyRequest
>;

/**
 * Zod schema for mapping API responses to the CreateServiceAccountScimApiKeyRequest application shape.
 * Handles any property name transformations from the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const createServiceAccountScimApiKeyRequestResponse = z.lazy(() => {
  return z
    .object({
      type: z.string(),
      name: z
        .string()
        .min(3)
        .max(50)
        .regex(/^[a-zA-Z0-9][\w-]{2,49}$/),
      serviceAccountId: z.number().gte(1),
      lifetime: z.number().optional(),
    })
    .transform((data) => ({
      type: data['type'],
      name: data['name'],
      serviceAccountId: data['serviceAccountId'],
      lifetime: data['lifetime'],
    }));
});

/**
 * Zod schema for mapping the CreateServiceAccountScimApiKeyRequest application shape to API requests.
 * Handles any property name transformations required by the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const createServiceAccountScimApiKeyRequestRequest = z.lazy(() => {
  return z
    .object({
      type: z.string(),
      name: z
        .string()
        .min(3)
        .max(50)
        .regex(/^[a-zA-Z0-9][\w-]{2,49}$/),
      serviceAccountId: z.number().gte(1),
      lifetime: z.number().optional(),
    })
    .transform((data) => ({
      type: data['type'],
      name: data['name'],
      serviceAccountId: data['serviceAccountId'],
      lifetime: data['lifetime'],
    }));
});
