# ApiKeyUser

A user. By default, only the `id` property is returned. If you set `populateUsers` to `true`, the `name`, `username`, `email`, and `profilePic` properties are also returned. These properties are `null` if the user cannot be found.

**Properties**

| Name       | Type   | Required | Description                                                                        |
| :--------- | :----- | :------- | :--------------------------------------------------------------------------------- |
| id         | number | ✅       | The user's ID.                                                                     |
| name       | string | ❌       | The user's name. Only returned if `populateUsers` is `true`.                       |
| username   | string | ❌       | The user's username. Only returned if `populateUsers` is `true`.                   |
| email      | string | ❌       | The user's email address. Only returned if `populateUsers` is `true`.              |
| profilePic | string | ❌       | The URL of the user's profile picture. Only returned if `populateUsers` is `true`. |
