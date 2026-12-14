# CreateServiceAccountScimApiKeyRequest

**Properties**

| Name             | Type                                      | Required | Description                                                                                                                                                                                                                        |
| :--------------- | :---------------------------------------- | :------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| type             | CreateServiceAccountScimApiKeyRequestType | ✅       | The API key's type.                                                                                                                                                                                                                |
| name             | string                                    | ✅       | The API key's name. The name must be 3 to 50 characters long, start with an alphanumeric character, and contain at least one letter. It can only contain letters, numbers, underscores, and hyphens, and it cannot contain spaces. |
| serviceAccountId | number                                    | ✅       | The ID of the service account that owns the key. The service account must belong to your team, and it can be disabled.                                                                                                             |
| lifetime         | [ApiKeyLifetime](ApiKeyLifetime.md)       | ❌       | The number of days the key is valid for.                                                                                                                                                                                           |

# CreateServiceAccountScimApiKeyRequestType

The API key's type.

**Properties**

| Name                     | Type   | Required | Description                |
| :----------------------- | :----- | :------- | :------------------------- |
| SERVICE_ACCOUNT_SCIM_KEY | string | ✅       | "service-account-scim-key" |
