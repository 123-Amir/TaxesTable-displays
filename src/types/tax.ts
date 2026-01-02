import type { Country } from './country';

/**
 * Tax entity returned by the API.
 * - `country` is stored as the country name in the API.
 * - `countryId` may reference a Country record when available.
 */
export interface Tax {
  id: string;
  name: string;
  country: string; // country name
  tax?: number;
  date?: string;
  entity?: string;
  gender?: string;
  countryId?: string; // optional reference to a Country.id
  requestDate?: string;
  normalizedCountry?: string;
  createdAt: string;

  // Optional hydrated relation for local use (not sent to API on PUT)
  _countryObj?: Country;
}
