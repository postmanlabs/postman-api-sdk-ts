import { z } from 'zod';

/**
 * Zod schema for the ApiKeyUser model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const apiKeyUser = z.lazy(() => {
  return z.object({
    id: z.number(),
    name: z.string().optional().nullable(),
    username: z.string().optional().nullable(),
    email: z.string().optional().nullable(),
    profilePic: z.string().optional().nullable(),
  });
});

/**
 * A user. By default, only the `id` property is returned. If you set `populateUsers` to `true`, the `name`, `username`, `email`, and `profilePic` properties are also returned. These properties are `null` if the user cannot be found.
 * @typedef {ApiKeyUser} apiKeyUser
 * @property {number} id - The user's ID.
 * @property {string} name - The user's name. Only returned if `populateUsers` is `true`.
 * @property {string} username - The user's username. Only returned if `populateUsers` is `true`.
 * @property {string} email - The user's email address. Only returned if `populateUsers` is `true`.
 * @property {string} profilePic - The URL of the user's profile picture. Only returned if `populateUsers` is `true`.
 */
export type ApiKeyUser = z.infer<typeof apiKeyUser>;

/**
 * Zod schema for mapping API responses to the ApiKeyUser application shape.
 * Handles any property name transformations from the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const apiKeyUserResponse = z.lazy(() => {
  return z
    .object({
      id: z.number(),
      name: z.string().optional().nullable(),
      username: z.string().optional().nullable(),
      email: z.string().optional().nullable(),
      profilePic: z.string().optional().nullable(),
    })
    .transform((data) => ({
      id: data['id'],
      name: data['name'],
      username: data['username'],
      email: data['email'],
      profilePic: data['profilePic'],
    }));
});

/**
 * Zod schema for mapping the ApiKeyUser application shape to API requests.
 * Handles any property name transformations required by the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const apiKeyUserRequest = z.lazy(() => {
  return z
    .object({
      id: z.number(),
      name: z.string().optional().nullable(),
      username: z.string().optional().nullable(),
      email: z.string().optional().nullable(),
      profilePic: z.string().optional().nullable(),
    })
    .transform((data) => ({
      id: data['id'],
      name: data['name'],
      username: data['username'],
      email: data['email'],
      profilePic: data['profilePic'],
    }));
});
