# CreateApiKeyRequest

The API key to create. The properties you can send depend on the `type` property. You can only send `lifetime` for `scim-key` and `service-account-scim-key` keys. You must send `serviceAccountId` for the service account types, and you can only send it with them. The API rejects unknown properties.

This is a union type which means it could be any of several possible types.

# CreateUserApiKeyRequest

See all details about CreateUserApiKeyRequest model [here](CreateUserApiKeyRequest.md).

# CreateScimApiKeyRequest

See all details about CreateScimApiKeyRequest model [here](CreateScimApiKeyRequest.md).

# CreateServiceAccountApiKeyRequest

See all details about CreateServiceAccountApiKeyRequest model [here](CreateServiceAccountApiKeyRequest.md).

# CreateServiceAccountScimApiKeyRequest

See all details about CreateServiceAccountScimApiKeyRequest model [here](CreateServiceAccountScimApiKeyRequest.md).
