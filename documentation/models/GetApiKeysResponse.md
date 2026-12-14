# GetApiKeysResponse

**Properties**

| Name | Type                  | Required | Description                                                                                                                                                                                 |
| :--- | :-------------------- | :------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| data | [ApiKey](ApiKey.md)[] | ✅       | The API keys, newest first. This array is empty if there are none, including when `serviceAccountId` is not a service account in your team. The response never includes a key's full value. |
