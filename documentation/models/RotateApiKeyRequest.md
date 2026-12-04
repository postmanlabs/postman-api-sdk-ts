# RotateApiKeyRequest

**Properties**

| Name           | Type    | Required | Description                                                                                                                                      |
| :------------- | :------ | :------- | :----------------------------------------------------------------------------------------------------------------------------------------------- |
| id             | string  | ✅       | The ID of the API key to rotate.                                                                                                                 |
| revokeExisting | boolean | ❌       | If true, the existing secret stops working immediately instead of after 6 hours. You must set this to `true` to rotate a revoked or expired key. |
