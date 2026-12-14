import { z } from 'zod';
import {
  createUserApiKeyRequest,
  createUserApiKeyRequestRequest,
  createUserApiKeyRequestResponse,
} from './create-user-api-key-request';
import {
  createScimApiKeyRequest,
  createScimApiKeyRequestRequest,
  createScimApiKeyRequestResponse,
} from './create-scim-api-key-request';
import {
  createServiceAccountApiKeyRequest,
  createServiceAccountApiKeyRequestRequest,
  createServiceAccountApiKeyRequestResponse,
} from './create-service-account-api-key-request';
import {
  createServiceAccountScimApiKeyRequest,
  createServiceAccountScimApiKeyRequestRequest,
  createServiceAccountScimApiKeyRequestResponse,
} from './create-service-account-scim-api-key-request';

/**
 * Zod schema for the CreateApiKeyRequest model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const createApiKeyRequest = z.lazy(() => {
  return z.union([
    createUserApiKeyRequest,
    createScimApiKeyRequest,
    createServiceAccountApiKeyRequest,
    createServiceAccountScimApiKeyRequest,
  ]);
});

/**
 * The API key to create. The properties you can send depend on the `type` property. You can only send `lifetime` for `scim-key` and `service-account-scim-key` keys. You must send `serviceAccountId` for the service account types, and you can only send it with them. The API rejects unknown properties.
 * @typedef {CreateApiKeyRequest} createApiKeyRequest
 */
export type CreateApiKeyRequest = z.infer<typeof createApiKeyRequest>;

/**
 * The shape of the model mapping from the api schema into the application shape.
 * Is equal to application shape if all property names match the api schema
 */
export const createApiKeyRequestResponse = z.lazy(() => {
  return z.union([
    createUserApiKeyRequestResponse,
    createScimApiKeyRequestResponse,
    createServiceAccountApiKeyRequestResponse,
    createServiceAccountScimApiKeyRequestResponse,
  ]);
});

/**
 * The shape of the model mapping from the application shape into the api schema.
 * Is equal to application shape if all property names match the api schema
 */
export const createApiKeyRequestRequest = z.lazy(() => {
  return z.union([
    createUserApiKeyRequestRequest,
    createScimApiKeyRequestRequest,
    createServiceAccountApiKeyRequestRequest,
    createServiceAccountScimApiKeyRequestRequest,
  ]);
});
