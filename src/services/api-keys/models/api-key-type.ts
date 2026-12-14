import { z } from 'zod';

export enum ApiKeyType {
  USER_KEY = 'user-key',
  SCIM_KEY = 'scim-key',
  SERVICE_ACCOUNT_KEY = 'service-account-key',
  SERVICE_ACCOUNT_SCIM_KEY = 'service-account-scim-key',
}
