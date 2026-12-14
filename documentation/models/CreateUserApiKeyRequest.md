# CreateUserApiKeyRequest

**Properties**

| Name | Type                        | Required | Description                                                                                                                                                                                                                        |
| :--- | :-------------------------- | :------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| type | CreateUserApiKeyRequestType | ✅       | The API key's type.                                                                                                                                                                                                                |
| name | string                      | ✅       | The API key's name. The name must be 3 to 50 characters long, start with an alphanumeric character, and contain at least one letter. It can only contain letters, numbers, underscores, and hyphens, and it cannot contain spaces. |

# CreateUserApiKeyRequestType

The API key's type.

**Properties**

| Name     | Type   | Required | Description |
| :------- | :----- | :------- | :---------- |
| USER_KEY | string | ✅       | "user-key"  |
