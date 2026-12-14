import { z } from 'zod';

/**
 * Zod schema for the RotateApiKeyRequest model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const rotateApiKeyRequest = z.lazy(() => {
  return z.object({
    id: z.string().regex(/^[a-zA-Z0-9]+$/),
    revokeExisting: z.boolean().optional(),
  });
});

/**
 * @typedef {RotateApiKeyRequest} rotateApiKeyRequest
 * @property {string} id - The ID of the API key to rotate.
 * @property {boolean} revokeExisting - If true, the existing secret stops working immediately instead of after 6 hours. You must set this to `true` to rotate a revoked or expired key.
 */
export type RotateApiKeyRequest = z.infer<typeof rotateApiKeyRequest>;

/**
 * Zod schema for mapping API responses to the RotateApiKeyRequest application shape.
 * Handles any property name transformations from the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const rotateApiKeyRequestResponse = z.lazy(() => {
  return z
    .object({
      id: z.string().regex(/^[a-zA-Z0-9]+$/),
      revokeExisting: z.boolean().optional(),
    })
    .transform((data) => ({
      id: data['id'],
      revokeExisting: data['revokeExisting'],
    }));
});

/**
 * Zod schema for mapping the RotateApiKeyRequest application shape to API requests.
 * Handles any property name transformations required by the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const rotateApiKeyRequestRequest = z.lazy(() => {
  return z
    .object({
      id: z.string().regex(/^[a-zA-Z0-9]+$/),
      revokeExisting: z.boolean().optional(),
    })
    .transform((data) => ({
      id: data['id'],
      revokeExisting: data['revokeExisting'],
    }));
});
