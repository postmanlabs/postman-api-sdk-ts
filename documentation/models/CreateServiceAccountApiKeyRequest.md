# CreateServiceAccountApiKeyRequest

**Properties**

| Name             | Type                                  | Required | Description                                                                                                                                                                                                                        |
| :--------------- | :------------------------------------ | :------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| type             | CreateServiceAccountApiKeyRequestType | ✅       | The API key's type.                                                                                                                                                                                                                |
| name             | string                                | ✅       | The API key's name. The name must be 3 to 50 characters long, start with an alphanumeric character, and contain at least one letter. It can only contain letters, numbers, underscores, and hyphens, and it cannot contain spaces. |
| serviceAccountId | number                                | ✅       | The ID of the service account that owns the key. It must be an active service account in your team.                                                                                                                                |

# CreateServiceAccountApiKeyRequestType

The API key's type.

**Properties**

| Name                | Type   | Required | Description           |
| :------------------ | :----- | :------- | :-------------------- |
| SERVICE_ACCOUNT_KEY | string | ✅       | "service-account-key" |
