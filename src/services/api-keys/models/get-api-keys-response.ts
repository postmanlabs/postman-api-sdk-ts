import { z } from 'zod';
import { ApiKey, apiKey, apiKeyRequest, apiKeyResponse } from './api-key';

/**
 * Zod schema for the GetApiKeysResponse model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const getApiKeysResponse = z.lazy(() => {
  return z.object({
    data: z.array(apiKey),
  });
});

/**
 * @typedef {GetApiKeysResponse} getApiKeysResponse
 * @property {ApiKey[]} data - The API keys, newest first. This array is empty if there are none, including when `serviceAccountId` is not a service account in your team. The response never includes a key's full value.
 */
export type GetApiKeysResponse = z.infer<typeof getApiKeysResponse>;

/**
 * Zod schema for mapping API responses to the GetApiKeysResponse application shape.
 * Handles any property name transformations from the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const getApiKeysResponseResponse = z.lazy(() => {
  return z
    .object({
      data: z.array(apiKeyResponse),
    })
    .transform((data) => ({
      data: data['data'],
    }));
});

/**
 * Zod schema for mapping the GetApiKeysResponse application shape to API requests.
 * Handles any property name transformations required by the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const getApiKeysResponseRequest = z.lazy(() => {
  return z
    .object({
      data: z.array(apiKeyRequest),
    })
    .transform((data) => ({
      data: data['data'],
    }));
});
