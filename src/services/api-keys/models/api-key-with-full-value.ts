import { z } from 'zod';
import { ApiKeyUser, apiKeyUser, apiKeyUserRequest, apiKeyUserResponse } from './api-key-user';
import {
  ApiKeyWithFullValueRevocation,
  apiKeyWithFullValueRevocation,
  apiKeyWithFullValueRevocationRequest,
  apiKeyWithFullValueRevocationResponse,
} from './api-key-with-full-value-revocation';
import { ApiKey, apiKey, apiKeyRequest, apiKeyResponse } from './api-key';

/**
 * Zod schema for the ApiKeyWithFullValue model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const apiKeyWithFullValue = z.lazy(() => {
  return z.object({
    id: z.string(),
    name: z.string(),
    type: z.string(),
    version: z.string(),
    owner: apiKeyUser,
    createdBy: apiKeyUser,
    enabled: z.boolean(),
    revoked: z.boolean(),
    revocation: apiKeyWithFullValueRevocation.nullable(),
    createdAt: z.string(),
    accessedAt: z.string().nullable(),
    expiresAt: z.string().nullable(),
    key: z.string(),
  });
});

/**
 * @typedef {ApiKeyWithFullValue} apiKeyWithFullValue
 * @property {string} id - The API key's ID.
 * @property {string} name - The API key's name.
 * @property {ApiKeyType} type - The API key's type.
 * @property {ApiKeyWithFullValueVersion} version - The API key's version. Both SCIM key types use `scim`.
 * @property {ApiKeyUser} owner - A user. By default, only the `id` property is returned. If you set `populateUsers` to `true`, the `name`, `username`, `email`, and `profilePic` properties are also returned. These properties are `null` if the user cannot be found.
 * @property {ApiKeyUser} createdBy - A user. By default, only the `id` property is returned. If you set `populateUsers` to `true`, the `name`, `username`, `email`, and `profilePic` properties are also returned. These properties are `null` if the user cannot be found.
 * @property {boolean} enabled - If true, the key is enabled.
 * @property {boolean} revoked - If true, the key is revoked. The API returns an expired key as revoked.
 * @property {ApiKeyWithFullValueRevocation} revocation - Why the key was revoked. This value is `null` unless `revoked` is `true`.
 * @property {string} createdAt - The date and time at which the key was created.
 * @property {string} accessedAt - The date and time at which the key was last used. This value is `null` if the key has never been used.
 * @property {string} expiresAt - The date and time after which the key expires. This value is `null` if the key does not expire.
 * @property {string} key - The full API key. The API only returns this value in the create and rotate responses. You cannot retrieve it again.
 */
export type ApiKeyWithFullValue = z.infer<typeof apiKeyWithFullValue>;

/**
 * Zod schema for mapping API responses to the ApiKeyWithFullValue application shape.
 * Handles any property name transformations from the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const apiKeyWithFullValueResponse = z.lazy(() => {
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
      revocation: apiKeyWithFullValueRevocationResponse.nullable(),
      createdAt: z.string(),
      accessedAt: z.string().nullable(),
      expiresAt: z.string().nullable(),
      key: z.string(),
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
      key: data['key'],
    }));
});

/**
 * Zod schema for mapping the ApiKeyWithFullValue application shape to API requests.
 * Handles any property name transformations required by the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const apiKeyWithFullValueRequest = z.lazy(() => {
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
      revocation: apiKeyWithFullValueRevocationRequest.nullable(),
      createdAt: z.string(),
      accessedAt: z.string().nullable(),
      expiresAt: z.string().nullable(),
      key: z.string(),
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
      key: data['key'],
    }));
});
