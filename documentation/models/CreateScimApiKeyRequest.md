# CreateScimApiKeyRequest

**Properties**

| Name     | Type                                | Required | Description                                                                                                                                                                                                                        |
| :------- | :---------------------------------- | :------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| type     | CreateScimApiKeyRequestType         | ✅       | The API key's type.                                                                                                                                                                                                                |
| name     | string                              | ✅       | The API key's name. The name must be 3 to 50 characters long, start with an alphanumeric character, and contain at least one letter. It can only contain letters, numbers, underscores, and hyphens, and it cannot contain spaces. |
| lifetime | [ApiKeyLifetime](ApiKeyLifetime.md) | ❌       | The number of days the key is valid for.                                                                                                                                                                                           |

# CreateScimApiKeyRequestType

The API key's type.

**Properties**

| Name     | Type   | Required | Description |
| :------- | :----- | :------- | :---------- |
| SCIM_KEY | string | ✅       | "scim-key"  |
