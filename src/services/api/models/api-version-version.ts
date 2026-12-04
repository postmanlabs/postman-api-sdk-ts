import { z } from 'zod';
import {
  VersionSchemas,
  versionSchemas,
  versionSchemasRequest,
  versionSchemasResponse,
} from './version-schemas';
import {
  VersionCollections,
  versionCollections,
  versionCollectionsRequest,
  versionCollectionsResponse,
} from './version-collections';

/**
 * Zod schema for the ApiVersionVersion model.
 * Defines the structure and validation rules for this data type.
 * This is the shape used in application code - what developers interact with.
 */
export const apiVersionVersion = z.lazy(() => {
  return z.object({
    id: z.string().optional(),
    name: z.string().optional(),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional(),
    releaseNotes: z.string().optional(),
    schemas: z.array(versionSchemas).optional(),
    collections: z.array(versionCollections).optional(),
  });
});

/**
 * Information about the API version.
 * @typedef {ApiVersionVersion} apiVersionVersion
 * @property {string} id - The version's ID.
 * @property {string} name - The version's name.
 * @property {string} createdAt - The date and time at which the version was created.
 * @property {string} updatedAt - The date and time at which the version was last updated.
 * @property {string} releaseNotes - The version's release notes.
 * @property {VersionSchemas[]} schemas - A list of the API's schemas.
 * @property {VersionCollections[]} collections - A list of the API's collections.
 */
export type ApiVersionVersion = z.infer<typeof apiVersionVersion>;

/**
 * Zod schema for mapping API responses to the ApiVersionVersion application shape.
 * Handles any property name transformations from the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const apiVersionVersionResponse = z.lazy(() => {
  return z
    .object({
      id: z.string().optional(),
      name: z.string().optional(),
      createdAt: z.string().optional(),
      updatedAt: z.string().optional(),
      releaseNotes: z.string().optional(),
      schemas: z.array(versionSchemasResponse).optional(),
      collections: z.array(versionCollectionsResponse).optional(),
    })
    .transform((data) => ({
      id: data['id'],
      name: data['name'],
      createdAt: data['createdAt'],
      updatedAt: data['updatedAt'],
      releaseNotes: data['releaseNotes'],
      schemas: data['schemas'],
      collections: data['collections'],
    }));
});

/**
 * Zod schema for mapping the ApiVersionVersion application shape to API requests.
 * Handles any property name transformations required by the API schema.
 * If property names match the API schema exactly, this is identical to the application shape.
 */
export const apiVersionVersionRequest = z.lazy(() => {
  return z
    .object({
      id: z.string().optional(),
      name: z.string().optional(),
      createdAt: z.string().optional(),
      updatedAt: z.string().optional(),
      releaseNotes: z.string().optional(),
      schemas: z.array(versionSchemasRequest).optional(),
      collections: z.array(versionCollectionsRequest).optional(),
    })
    .transform((data) => ({
      id: data['id'],
      name: data['name'],
      createdAt: data['createdAt'],
      updatedAt: data['updatedAt'],
      releaseNotes: data['releaseNotes'],
      schemas: data['schemas'],
      collections: data['collections'],
    }));
});
