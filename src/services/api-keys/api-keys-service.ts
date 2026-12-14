import { z } from 'zod';
import { BaseService } from '../base-service';
import { ContentType, HttpResponse, SdkConfig } from '../../http/types';
import { RequestBuilder } from '../../http/transport/request-builder';
import { SerializationStyle } from '../../http/serialization/base-serializer';
import { ThrowableError } from '../../http/errors/throwable-error';
import { Environment } from '../../http/environment';
import { GetApiKeysResponse, getApiKeysResponseResponse } from './models/get-api-keys-response';
import { ErrorTypeTitleDetailStatusInstance } from '../common/error-type-title-detail-status-instance';
import { Common401Error } from '../common/common401-error';
import { Common500Error } from '../common/common500-error';
import { GetApiKeysParams } from './request-params';
import { CreateApiKeyRequest, createApiKeyRequestRequest } from './models/create-api-key-request';
import { ApiKeyWithFullValue, apiKeyWithFullValueResponse } from './models/api-key-with-full-value';
import { RotateApiKeyRequest, rotateApiKeyRequestRequest } from './models/rotate-api-key-request';

/**
 * Service class for ApiKeysService operations.
 * Provides methods to interact with ApiKeysService-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ApiKeysService extends BaseService {
  protected getApiKeysConfig?: Partial<SdkConfig>;

  protected createApiKeyConfig?: Partial<SdkConfig>;

  protected rotateApiKeyConfig?: Partial<SdkConfig>;

  /**
   * Sets method-level configuration for getApiKeys.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  setGetApiKeysConfig(config: Partial<SdkConfig>): this {
    this.getApiKeysConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for createApiKey.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  setCreateApiKeyConfig(config: Partial<SdkConfig>): this {
    this.createApiKeyConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for rotateApiKey.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  setRotateApiKeyConfig(config: Partial<SdkConfig>): this {
    this.rotateApiKeyConfig = config;
    return this;
  }

  /**
 * Gets the API keys you can manage, newest first. This endpoint never returns an API key's full value.
The keys you get depend on your permissions:

- `user-key` — Your own keys. You can always get these.
- `scim-key` — Your team's SCIM keys. Requires the permission to manage SCIM keys.
- `service-account-key` — Keys owned by one service account in your team. Requires the `serviceAccountId` query parameter, the permission to manage service accounts, and the service accounts feature.
- `service-account-scim-key` — SCIM keys owned by service accounts in your team. Requires the permission to manage service accounts and the permission to manage SCIM keys.

Without the `type` or `serviceAccountId` query parameters, the response includes every key type you can manage except `service-account-key`, because you can only get those keys one service account at a time. If you pass `serviceAccountId` without `type`, the response includes both service account key types for that service account, and you must have permission to manage both. Requesting a type you cannot manage returns an HTTP `403 Forbidden` response. Use the `serviceAccountId` query parameter to get one service account's keys, the `createdBy` query parameter to get the keys a given user created, and `populateUsers=true` to add user details to each key's `owner` and `createdBy` objects.

The response is not paginated, because each owner can only have a limited number of API keys.

 * @param {string} [params.type] - A comma-separated list of key types to return, from `user-key`, `scim-key`, `service-account-key`, and `service-account-scim-key`. The `service-account-key` type requires the `serviceAccountId` parameter. Defaults to every type you can manage except `service-account-key`, or to both service account types if you pass `serviceAccountId`. Requesting a type you cannot manage returns an HTTP `403 Forbidden` response.
 * @param {number} [params.serviceAccountId] - Only return the keys owned by this service account in your team. This parameter is required to get `service-account-key` keys. You can only combine it with the `service-account-key` and `service-account-scim-key` types. If the ID is not a service account in your team, the response contains no keys.
 * @param {number} [params.createdBy] - Only return the keys created by this user.
 * @param {boolean} [params.populateUsers] - If true, adds the `name`, `username`, `email`, and `profilePic` properties to each key's `owner` and `createdBy` objects.
 * @param {Partial<SdkConfig>} [requestConfig] - The request configuration for retry and validation.
 * @returns {Promise<HttpResponse<GetApiKeysResponse>>} - Successful Response
 */
  async getApiKeys(
    params?: GetApiKeysParams,
    requestConfig?: Partial<SdkConfig>,
  ): Promise<GetApiKeysResponse> {
    const resolvedConfig = this.getResolvedConfig(this.getApiKeysConfig, requestConfig);
    z.object({
      type: z.string().optional(),
      serviceAccountId: z.number().optional(),
      createdBy: z.number().optional(),
      populateUsers: z.boolean().optional(),
    }).parse(params ?? {});
    const request = new RequestBuilder()
      .setConfig(resolvedConfig)
      .setBaseUrl(resolvedConfig)
      .setMethod('GET')
      .setPath('/api-keys')
      .setRequestSchema(z.any())
      .addApiKeyAuth(resolvedConfig?.apiKey, 'x-api-key', 'header')
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getApiKeysResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addError({
        error: ErrorTypeTitleDetailStatusInstance,
        contentType: ContentType.Json,
        status: 400,
      })
      .addError({
        error: Common401Error,
        contentType: ContentType.Json,
        status: 401,
      })
      .addError({
        error: ErrorTypeTitleDetailStatusInstance,
        contentType: ContentType.Json,
        status: 403,
      })
      .addError({
        error: ErrorTypeTitleDetailStatusInstance,
        contentType: ContentType.Json,
        status: 429,
      })
      .addError({
        error: Common500Error,
        contentType: ContentType.Json,
        status: 500,
      })
      .addError({
        error: ErrorTypeTitleDetailStatusInstance,
        contentType: ContentType.Json,
        status: 503,
      })
      .addQueryParam({
        key: 'type',
        value: params?.type,
      })
      .addQueryParam({
        key: 'serviceAccountId',
        value: params?.serviceAccountId,
      })
      .addQueryParam({
        key: 'createdBy',
        value: params?.createdBy,
      })
      .addQueryParam({
        key: 'populateUsers',
        value: params?.populateUsers,
      })
      .build();
    return this.client.callDirect<GetApiKeysResponse>(request);
  }

  /**
 * Creates an API key of the given `type`:
- `user-key` — Owned by you. Not allowed if your team admin disabled API key creation.
- `scim-key` — Owned by you, for SCIM provisioning in your team. Requires the permission to manage SCIM keys, the SCIM feature on your team's plan, SCIM enabled for the team, and at least one configured SSO authentication method. Use the `lifetime` property to set how many days the key is valid.
- `service-account-key` — Owned by the service account in the `serviceAccountId` property. Requires the permission to manage service accounts and the service accounts feature. The service account must be an active service account in your team. Not allowed if your team admin disabled API key creation. If the service account is a Super Admin, you must be a Super Admin too.
- `service-account-scim-key` — A SCIM key owned by the service account in the `serviceAccountId` property. Requires the permission to manage service accounts, the service accounts feature, and the permission to manage SCIM keys. The service account must also hold that permission, and the SCIM requirements for `scim-key` apply. The service account must belong to your team, but it can be disabled. If the service account is a Super Admin, you must be a Super Admin too. Use the `lifetime` property to set how many days the key is valid.

Keys are created with the default API key scopes. Each owner can have a limited number of API keys, and an owner's user, SCIM, and service account keys all count toward the same limit. On success, this returns an HTTP `201 Created` response that includes the key's full value. This is the only time the API returns the full value, so store it securely.

 * @param {Partial<SdkConfig>} [requestConfig] - The request configuration for retry and validation.
 * @returns {Promise<HttpResponse<ApiKeyWithFullValue>>} - Created. The response includes the API key's full value, which you cannot retrieve again.
 */
  async createApiKey(
    body: CreateApiKeyRequest,
    requestConfig?: Partial<SdkConfig>,
  ): Promise<ApiKeyWithFullValue> {
    const resolvedConfig = this.getResolvedConfig(this.createApiKeyConfig, requestConfig);
    const request = new RequestBuilder()
      .setConfig(resolvedConfig)
      .setBaseUrl(resolvedConfig)
      .setMethod('POST')
      .setPath('/api-keys')
      .setRequestSchema(createApiKeyRequestRequest)
      .addApiKeyAuth(resolvedConfig?.apiKey, 'x-api-key', 'header')
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: apiKeyWithFullValueResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .addError({
        error: ErrorTypeTitleDetailStatusInstance,
        contentType: ContentType.Json,
        status: 400,
      })
      .addError({
        error: Common401Error,
        contentType: ContentType.Json,
        status: 401,
      })
      .addError({
        error: ErrorTypeTitleDetailStatusInstance,
        contentType: ContentType.Json,
        status: 403,
      })
      .addError({
        error: ErrorTypeTitleDetailStatusInstance,
        contentType: ContentType.Json,
        status: 429,
      })
      .addError({
        error: Common500Error,
        contentType: ContentType.Json,
        status: 500,
      })
      .addError({
        error: ErrorTypeTitleDetailStatusInstance,
        contentType: ContentType.Json,
        status: 503,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(body)
      .build();
    return this.client.callDirect<ApiKeyWithFullValue>(request);
  }

  /**
 * Generates a new secret for the API key in the `id` property. The key keeps its ID, name, and owner. Rotation clears the key's revoked state and resets its `expiresAt` property.
You can rotate:

- `user-key` — Your own keys. Not allowed if your team admin disabled API key creation.
- `scim-key` — Your team's SCIM keys, if you can manage SCIM keys.
- `service-account-key` — Keys of service accounts in your team, if you can manage service accounts and your team has the service accounts feature. Not allowed if your team admin disabled API key creation. A Super Admin service account's keys require a Super Admin.
- `service-account-scim-key` — SCIM keys of service accounts in your team, including disabled service accounts. Requires the service account requirements above and the permission to manage SCIM keys.

If you cannot rotate a key because it is not yours, it is not in your team, or it belongs to a service account you cannot manage, this returns an HTTP `404 Not Found` response, the same as for a key that does not exist.

**The existing secret keeps working for 6 hours after rotation**, so you can roll out the new key. To make the existing secret stop working immediately, set `revokeExisting` to `true`. You must set it to `true` to rotate a revoked or expired key.

On success, this returns an HTTP `201 Created` response that includes the new full key value. This is the only time the API returns it, so store it securely.

 * @param {Partial<SdkConfig>} [requestConfig] - The request configuration for retry and validation.
 * @returns {Promise<HttpResponse<ApiKeyWithFullValue>>} - Created. The response includes the rotated API key's new full value, which you cannot retrieve again.
 */
  async rotateApiKey(
    body: RotateApiKeyRequest,
    requestConfig?: Partial<SdkConfig>,
  ): Promise<ApiKeyWithFullValue> {
    const resolvedConfig = this.getResolvedConfig(this.rotateApiKeyConfig, requestConfig);
    const request = new RequestBuilder()
      .setConfig(resolvedConfig)
      .setBaseUrl(resolvedConfig)
      .setMethod('POST')
      .setPath('/rotate-api-keys')
      .setRequestSchema(rotateApiKeyRequestRequest)
      .addApiKeyAuth(resolvedConfig?.apiKey, 'x-api-key', 'header')
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: apiKeyWithFullValueResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .addError({
        error: ErrorTypeTitleDetailStatusInstance,
        contentType: ContentType.Json,
        status: 400,
      })
      .addError({
        error: Common401Error,
        contentType: ContentType.Json,
        status: 401,
      })
      .addError({
        error: ErrorTypeTitleDetailStatusInstance,
        contentType: ContentType.Json,
        status: 403,
      })
      .addError({
        error: ErrorTypeTitleDetailStatusInstance,
        contentType: ContentType.Json,
        status: 404,
      })
      .addError({
        error: ErrorTypeTitleDetailStatusInstance,
        contentType: ContentType.Json,
        status: 429,
      })
      .addError({
        error: Common500Error,
        contentType: ContentType.Json,
        status: 500,
      })
      .addError({
        error: ErrorTypeTitleDetailStatusInstance,
        contentType: ContentType.Json,
        status: 503,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(body)
      .build();
    return this.client.callDirect<ApiKeyWithFullValue>(request);
  }
}
