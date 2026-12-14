import { z } from 'zod';

/**
 * Zod schema for the CreateServiceAccountApiKeyRequest model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const createServiceAccountApiKeyRequest = z.lazy(() => {
  return z.object({
    type: z.string(),
    name: z
      .string()
      .min(3)
      .max(50)
      .regex(/^[a-zA-Z0-9][\w-]{2,49}$/),
    serviceAccountId: z.number().gte(1),
  });
});

/**
 * @typedef {CreateServiceAccountApiKeyRequest} createServiceAccountApiKeyRequest
 * @property {CreateServiceAccountApiKeyRequestType} type - The API key's type.
 * @property {string} name - The API key's name. The name must be 3 to 50 characters long, start with an alphanumeric character, and contain at least one letter. It can only contain letters, numbers, underscores, and hyphens, and it cannot contain spaces.
 * @property {number} serviceAccountId - The ID of the service account that owns the key. It must be an active service account in your team.
 */
export type CreateServiceAccountApiKeyRequest = z.infer<typeof createServiceAccountApiKeyRequest>;

/**
 * Zod schema for mapping API responses to the CreateServiceAccountApiKeyRequest application shape.
 * Handles any property name transformations from the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const createServiceAccountApiKeyRequestResponse = z.lazy(() => {
  return z
    .object({
      type: z.string(),
      name: z
        .string()
        .min(3)
        .max(50)
        .regex(/^[a-zA-Z0-9][\w-]{2,49}$/),
      serviceAccountId: z.number().gte(1),
    })
    .transform((data) => ({
      type: data['type'],
      name: data['name'],
      serviceAccountId: data['serviceAccountId'],
    }));
});

/**
 * Zod schema for mapping the CreateServiceAccountApiKeyRequest application shape to API requests.
 * Handles any property name transformations required by the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const createServiceAccountApiKeyRequestRequest = z.lazy(() => {
  return z
    .object({
      type: z.string(),
      name: z
        .string()
        .min(3)
        .max(50)
        .regex(/^[a-zA-Z0-9][\w-]{2,49}$/),
      serviceAccountId: z.number().gte(1),
    })
    .transform((data) => ({
      type: data['type'],
      name: data['name'],
      serviceAccountId: data['serviceAccountId'],
    }));
});
