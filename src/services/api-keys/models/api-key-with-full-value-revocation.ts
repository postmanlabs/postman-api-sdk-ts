import { z } from 'zod';

/**
 * Zod schema for the ApiKeyWithFullValueRevocation model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const apiKeyWithFullValueRevocation = z.lazy(() => {
  return z.object({
    reason: z.string(),
    message: z.string(),
  });
});

/**
 * Why the key was revoked. This value is `null` unless `revoked` is `true`.
 * @typedef {ApiKeyWithFullValueRevocation} apiKeyWithFullValueRevocation
 * @property {string} reason - The reason code. For example, `inactivity`, `lifetime_reached`, `security`, or `revoked_by_admin`.
 * @property {string} message - A readable description of the reason.
 */
export type ApiKeyWithFullValueRevocation = z.infer<typeof apiKeyWithFullValueRevocation>;

/**
 * Zod schema for mapping API responses to the ApiKeyWithFullValueRevocation application shape.
 * Handles any property name transformations from the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const apiKeyWithFullValueRevocationResponse = z.lazy(() => {
  return z
    .object({
      reason: z.string(),
      message: z.string(),
    })
    .transform((data) => ({
      reason: data['reason'],
      message: data['message'],
    }));
});

/**
 * Zod schema for mapping the ApiKeyWithFullValueRevocation application shape to API requests.
 * Handles any property name transformations required by the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const apiKeyWithFullValueRevocationRequest = z.lazy(() => {
  return z
    .object({
      reason: z.string(),
      message: z.string(),
    })
    .transform((data) => ({
      reason: data['reason'],
      message: data['message'],
    }));
});
