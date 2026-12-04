# ApiKeysService

A list of all methods in the `ApiKeysService` service. Click on the method name to view detailed information about that method.

| Methods                       | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [getApiKeys](#getapikeys)     | Gets the API keys you can manage, newest first. This endpoint never returns an API key's full value. The keys you get depend on your permissions: - `user-key` — Your own keys. You can always get these. - `scim-key` — Your team's SCIM keys. Requires the permission to manage SCIM keys. - `service-account-key` — Keys owned by one service account in your team. Requires the `serviceAccountId` query parameter, the permission to manage service accounts, and the service accounts feature. - `service-account-scim-key` — SCIM keys owned by service accounts in your team. Requires the permission to manage service accounts and the permission to manage SCIM keys. Without the `type` or `serviceAccountId` query parameters, the response includes every key type you can manage except `service-account-key`, because you can only get those keys one service account at a time. If you pass `serviceAccountId` without `type`, the response includes both service account key types for that service account, and you must have permission to manage both. Requesting a type you cannot manage returns an HTTP `403 Forbidden` response. Use the `serviceAccountId` query parameter to get one service account's keys, the `createdBy` query parameter to get the keys a given user created, and `populateUsers=true` to add user details to each key's `owner` and `createdBy` objects. The response is not paginated, because each owner can only have a limited number of API keys.                                                                                                                                                                                                                                                  |
| [createApiKey](#createapikey) | Creates an API key of the given `type`: - `user-key` — Owned by you. Not allowed if your team admin disabled API key creation. - `scim-key` — Owned by you, for SCIM provisioning in your team. Requires the permission to manage SCIM keys, the SCIM feature on your team's plan, SCIM enabled for the team, and at least one configured SSO authentication method. Use the `lifetime` property to set how many days the key is valid. - `service-account-key` — Owned by the service account in the `serviceAccountId` property. Requires the permission to manage service accounts and the service accounts feature. The service account must be an active service account in your team. Not allowed if your team admin disabled API key creation. If the service account is a Super Admin, you must be a Super Admin too. - `service-account-scim-key` — A SCIM key owned by the service account in the `serviceAccountId` property. Requires the permission to manage service accounts, the service accounts feature, and the permission to manage SCIM keys. The service account must also hold that permission, and the SCIM requirements for `scim-key` apply. The service account must belong to your team, but it can be disabled. If the service account is a Super Admin, you must be a Super Admin too. Use the `lifetime` property to set how many days the key is valid. Keys are created with the default API key scopes. Each owner can have a limited number of API keys, and an owner's user, SCIM, and service account keys all count toward the same limit. On success, this returns an HTTP `201 Created` response that includes the key's full value. This is the only time the API returns the full value, so store it securely. |
| [rotateApiKey](#rotateapikey) | Generates a new secret for the API key in the `id` property. The key keeps its ID, name, and owner. Rotation clears the key's revoked state and resets its `expiresAt` property. You can rotate: - `user-key` — Your own keys. Not allowed if your team admin disabled API key creation. - `scim-key` — Your team's SCIM keys, if you can manage SCIM keys. - `service-account-key` — Keys of service accounts in your team, if you can manage service accounts and your team has the service accounts feature. Not allowed if your team admin disabled API key creation. A Super Admin service account's keys require a Super Admin. - `service-account-scim-key` — SCIM keys of service accounts in your team, including disabled service accounts. Requires the service account requirements above and the permission to manage SCIM keys. If you cannot rotate a key because it is not yours, it is not in your team, or it belongs to a service account you cannot manage, this returns an HTTP `404 Not Found` response, the same as for a key that does not exist. **The existing secret keeps working for 6 hours after rotation**, so you can roll out the new key. To make the existing secret stop working immediately, set `revokeExisting` to `true`. You must set it to `true` to rotate a revoked or expired key. On success, this returns an HTTP `201 Created` response that includes the new full key value. This is the only time the API returns it, so store it securely.                                                                                                                                                                                                                                                           |

## getApiKeys

Gets the API keys you can manage, newest first. This endpoint never returns an API key's full value. The keys you get depend on your permissions: - `user-key` — Your own keys. You can always get these. - `scim-key` — Your team's SCIM keys. Requires the permission to manage SCIM keys. - `service-account-key` — Keys owned by one service account in your team. Requires the `serviceAccountId` query parameter, the permission to manage service accounts, and the service accounts feature. - `service-account-scim-key` — SCIM keys owned by service accounts in your team. Requires the permission to manage service accounts and the permission to manage SCIM keys. Without the `type` or `serviceAccountId` query parameters, the response includes every key type you can manage except `service-account-key`, because you can only get those keys one service account at a time. If you pass `serviceAccountId` without `type`, the response includes both service account key types for that service account, and you must have permission to manage both. Requesting a type you cannot manage returns an HTTP `403 Forbidden` response. Use the `serviceAccountId` query parameter to get one service account's keys, the `createdBy` query parameter to get the keys a given user created, and `populateUsers=true` to add user details to each key's `owner` and `createdBy` objects. The response is not paginated, because each owner can only have a limited number of API keys.

- HTTP Method: `GET`
- Endpoint: `/api-keys`

**Parameters**

| Name             | Type    | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                     |
| :--------------- | :------ | :------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| type             | string  | ❌       | A comma-separated list of key types to return, from `user-key`, `scim-key`, `service-account-key`, and `service-account-scim-key`. The `service-account-key` type requires the `serviceAccountId` parameter. Defaults to every type you can manage except `service-account-key`, or to both service account types if you pass `serviceAccountId`. Requesting a type you cannot manage returns an HTTP `403 Forbidden` response. |
| serviceAccountId | number  | ❌       | Only return the keys owned by this service account in your team. This parameter is required to get `service-account-key` keys. You can only combine it with the `service-account-key` and `service-account-scim-key` types. If the ID is not a service account in your team, the response contains no keys.                                                                                                                     |
| createdBy        | number  | ❌       | Only return the keys created by this user.                                                                                                                                                                                                                                                                                                                                                                                      |
| populateUsers    | boolean | ❌       | If true, adds the `name`, `username`, `email`, and `profilePic` properties to each key's `owner` and `createdBy` objects.                                                                                                                                                                                                                                                                                                       |

**Return Type**

`GetApiKeysResponse`

**Example Usage Code Snippet**

```typescript
import { PostmanApi } from '@postman/api-sdk';

(async () => {
  const postmanApi = new PostmanApi({
    apiKey: 'YOUR_API_KEY',
  });

  const data = await postmanApi.apiKeys.getApiKeys({
    type: 'service-account-key,service-account-scim-key',
    serviceAccountId: 23456789,
    createdBy: 12345678,
    populateUsers: true,
  });

  console.log(data);
})();
```

## createApiKey

Creates an API key of the given `type`: - `user-key` — Owned by you. Not allowed if your team admin disabled API key creation. - `scim-key` — Owned by you, for SCIM provisioning in your team. Requires the permission to manage SCIM keys, the SCIM feature on your team's plan, SCIM enabled for the team, and at least one configured SSO authentication method. Use the `lifetime` property to set how many days the key is valid. - `service-account-key` — Owned by the service account in the `serviceAccountId` property. Requires the permission to manage service accounts and the service accounts feature. The service account must be an active service account in your team. Not allowed if your team admin disabled API key creation. If the service account is a Super Admin, you must be a Super Admin too. - `service-account-scim-key` — A SCIM key owned by the service account in the `serviceAccountId` property. Requires the permission to manage service accounts, the service accounts feature, and the permission to manage SCIM keys. The service account must also hold that permission, and the SCIM requirements for `scim-key` apply. The service account must belong to your team, but it can be disabled. If the service account is a Super Admin, you must be a Super Admin too. Use the `lifetime` property to set how many days the key is valid. Keys are created with the default API key scopes. Each owner can have a limited number of API keys, and an owner's user, SCIM, and service account keys all count toward the same limit. On success, this returns an HTTP `201 Created` response that includes the key's full value. This is the only time the API returns the full value, so store it securely.

- HTTP Method: `POST`
- Endpoint: `/api-keys`

**Parameters**

| Name | Type                                                    | Required | Description       |
| :--- | :------------------------------------------------------ | :------- | :---------------- |
| body | [CreateApiKeyRequest](../models/CreateApiKeyRequest.md) | ✅       | The request body. |

**Return Type**

`ApiKeyWithFullValue`

**Example Usage Code Snippet**

```typescript
import {
  CreateApiKeyRequest,
  CreateUserApiKeyRequest,
  CreateUserApiKeyRequestType,
  PostmanApi,
} from '@postman/api-sdk';

(async () => {
  const postmanApi = new PostmanApi({
    apiKey: 'YOUR_API_KEY',
  });

  const createUserApiKeyRequestType = CreateUserApiKeyRequestType.USER_KEY;

  const createUserApiKeyRequest: CreateUserApiKeyRequest = {
    type: createUserApiKeyRequestType,
    name: 'ci-pipeline-key',
  };

  const data = await postmanApi.apiKeys.createApiKey(createUserApiKeyRequest);

  console.log(data);
})();
```

## rotateApiKey

Generates a new secret for the API key in the `id` property. The key keeps its ID, name, and owner. Rotation clears the key's revoked state and resets its `expiresAt` property. You can rotate: - `user-key` — Your own keys. Not allowed if your team admin disabled API key creation. - `scim-key` — Your team's SCIM keys, if you can manage SCIM keys. - `service-account-key` — Keys of service accounts in your team, if you can manage service accounts and your team has the service accounts feature. Not allowed if your team admin disabled API key creation. A Super Admin service account's keys require a Super Admin. - `service-account-scim-key` — SCIM keys of service accounts in your team, including disabled service accounts. Requires the service account requirements above and the permission to manage SCIM keys. If you cannot rotate a key because it is not yours, it is not in your team, or it belongs to a service account you cannot manage, this returns an HTTP `404 Not Found` response, the same as for a key that does not exist. **The existing secret keeps working for 6 hours after rotation**, so you can roll out the new key. To make the existing secret stop working immediately, set `revokeExisting` to `true`. You must set it to `true` to rotate a revoked or expired key. On success, this returns an HTTP `201 Created` response that includes the new full key value. This is the only time the API returns it, so store it securely.

- HTTP Method: `POST`
- Endpoint: `/rotate-api-keys`

**Parameters**

| Name | Type                                                    | Required | Description       |
| :--- | :------------------------------------------------------ | :------- | :---------------- |
| body | [RotateApiKeyRequest](../models/RotateApiKeyRequest.md) | ✅       | The request body. |

**Return Type**

`ApiKeyWithFullValue`

**Example Usage Code Snippet**

```typescript
import { PostmanApi, RotateApiKeyRequest } from '@postman/api-sdk';

(async () => {
  const postmanApi = new PostmanApi({
    apiKey: 'YOUR_API_KEY',
  });

  const rotateApiKeyRequest: RotateApiKeyRequest = {
    id: 'a1b2c3d4e5f6a1b2c3d4e5f6',
    revokeExisting: true,
  };

  const data = await postmanApi.apiKeys.rotateApiKey(rotateApiKeyRequest);

  console.log(data);
})();
```
