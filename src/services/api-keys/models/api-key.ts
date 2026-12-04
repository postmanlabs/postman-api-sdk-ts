import { z } from 'zod';
import { ApiKeyUser, apiKeyUser, apiKeyUserRequest, apiKeyUserResponse } from './api-key-user';
import {
  ApiKeyRevocation,
  apiKeyRevocation,
  apiKeyRevocationRequest,
  apiKeyRevocationResponse,
} from './api-key-revocation';

/**
 * Zod schema for the ApiKey model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const apiKey = z.lazy(() => {
  return z.object({
    id: z.string(),
    name: z.string(),
    type: z.string(),
    version: z.string(),
    owner: apiKeyUser,
    createdBy: apiKeyUser,
    enabled: z.boolean(),
    revoked: z.boolean(),
    revocation: apiKeyRevocation.nullable(),
    createdAt: z.string(),
    accessedAt: z.string().nullable(),
    expiresAt: z.string().nullable(),
  });
});

/**
 * An API key. The full key value is never returned when you list keys.
 * @typedef {ApiKey} apiKey
 * @property {string} id - The API key's ID.
 * @property {string} name - The API key's name.
 * @property {ApiKeyType} type - The API key's type.
 * @property {ApiKeyVersion} version - The API key's version. Both SCIM key types use `scim`.
 * @property {ApiKeyUser} owner - A user. By default, only the `id` property is returned. If you set `populateUsers` to `true`, the `name`, `username`, `email`, and `profilePic` properties are also returned. These properties are `null` if the user cannot be found.
 * @property {ApiKeyUser} createdBy - A user. By default, only the `id` property is returned. If you set `populateUsers` to `true`, the `name`, `username`, `email`, and `profilePic` properties are also returned. These properties are `null` if the user cannot be found.
 * @property {boolean} enabled - If true, the key is enabled.
 * @property {boolean} revoked - If true, the key is revoked. The API returns an expired key as revoked.
 * @property {ApiKeyRevocation} revocation - Why the key was revoked. This value is `null` unless `revoked` is `true`.
 * @property {string} createdAt - The date and time at which the key was created.
 * @property {string} accessedAt - The date and time at which the key was last used. This value is `null` if the key has never been used.
 * @property {string} expiresAt - The date and time after which the key expires. This value is `null` if the key does not expire.
 */
export type ApiKey = z.infer<typeof apiKey>;

/**
 * Zod schema for mapping API responses to the ApiKey application shape.
 * Handles any property name transformations from the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const apiKeyResponse = z.lazy(() => {
  return z
    .object({
      id: z.string(),
      name: z.string(),
      type: z.string(),
      version: z.string(),
      owner: apiKeyUserResponse,
      createdBy: apiKeyUserResponse,
      enabled: z.boolean(),
      revoked: z.boolean(),
      revocation: apiKeyRevocationResponse.nullable(),
      createdAt: z.string(),
      accessedAt: z.string().nullable(),
      expiresAt: z.string().nullable(),
    })
    .transform((data) => ({
      id: data['id'],
      name: data['name'],
      type: data['type'],
      version: data['version'],
      owner: data['owner'],
      createdBy: data['createdBy'],
      enabled: data['enabled'],
      revoked: data['revoked'],
      revocation: data['revocation'],
      createdAt: data['createdAt'],
      accessedAt: data['accessedAt'],
      expiresAt: data['expiresAt'],
    }));
});

/**
 * Zod schema for mapping the ApiKey application shape to API requests.
 * Handles any property name transformations required by the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const apiKeyRequest = z.lazy(() => {
  return z
    .object({
      id: z.string(),
      name: z.string(),
      type: z.string(),
      version: z.string(),
      owner: apiKeyUserRequest,
      createdBy: apiKeyUserRequest,
      enabled: z.boolean(),
      revoked: z.boolean(),
      revocation: apiKeyRevocationRequest.nullable(),
      createdAt: z.string(),
      accessedAt: z.string().nullable(),
      expiresAt: z.string().nullable(),
    })
    .transform((data) => ({
      id: data['id'],
      name: data['name'],
      type: data['type'],
      version: data['version'],
      owner: data['owner'],
      createdBy: data['createdBy'],
      enabled: data['enabled'],
      revoked: data['revoked'],
      revocation: data['revocation'],
      createdAt: data['createdAt'],
      accessedAt: data['accessedAt'],
      expiresAt: data['expiresAt'],
    }));
});
