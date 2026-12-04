# ApiKeyWithFullValue

**Properties**

| Name       | Type                          | Required | Description                                                                                                                                                                                                                            |
| :--------- | :---------------------------- | :------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| id         | string                        | ✅       | The API key's ID.                                                                                                                                                                                                                      |
| name       | string                        | ✅       | The API key's name.                                                                                                                                                                                                                    |
| type       | [ApiKeyType](ApiKeyType.md)   | ✅       | The API key's type.                                                                                                                                                                                                                    |
| version    | ApiKeyWithFullValueVersion    | ✅       | The API key's version. Both SCIM key types use `scim`.                                                                                                                                                                                 |
| owner      | [ApiKeyUser](ApiKeyUser.md)   | ✅       | A user. By default, only the `id` property is returned. If you set `populateUsers` to `true`, the `name`, `username`, `email`, and `profilePic` properties are also returned. These properties are `null` if the user cannot be found. |
| createdBy  | [ApiKeyUser](ApiKeyUser.md)   | ✅       | A user. By default, only the `id` property is returned. If you set `populateUsers` to `true`, the `name`, `username`, `email`, and `profilePic` properties are also returned. These properties are `null` if the user cannot be found. |
| enabled    | boolean                       | ✅       | If true, the key is enabled.                                                                                                                                                                                                           |
| revoked    | boolean                       | ✅       | If true, the key is revoked. The API returns an expired key as revoked.                                                                                                                                                                |
| revocation | ApiKeyWithFullValueRevocation | ✅       | Why the key was revoked. This value is `null` unless `revoked` is `true`.                                                                                                                                                              |
| createdAt  | string                        | ✅       | The date and time at which the key was created.                                                                                                                                                                                        |
| accessedAt | string                        | ✅       | The date and time at which the key was last used. This value is `null` if the key has never been used.                                                                                                                                 |
| expiresAt  | string                        | ✅       | The date and time after which the key expires. This value is `null` if the key does not expire.                                                                                                                                        |
| key        | string                        | ✅       | The full API key. The API only returns this value in the create and rotate responses. You cannot retrieve it again.                                                                                                                    |

# ApiKeyWithFullValueVersion

The API key's version. Both SCIM key types use `scim`.

**Properties**

| Name | Type   | Required | Description |
| :--- | :----- | :------- | :---------- |
| V1   | string | ✅       | "v1"        |
| V2   | string | ✅       | "v2"        |
| SCIM | string | ✅       | "scim"      |

# ApiKeyWithFullValueRevocation

Why the key was revoked. This value is `null` unless `revoked` is `true`.

**Properties**

| Name    | Type   | Required | Description                                                                                        |
| :------ | :----- | :------- | :------------------------------------------------------------------------------------------------- |
| reason  | string | ✅       | The reason code. For example, `inactivity`, `lifetime_reached`, `security`, or `revoked_by_admin`. |
| message | string | ✅       | A readable description of the reason.                                                              |
