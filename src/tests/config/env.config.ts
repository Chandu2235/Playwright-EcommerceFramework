import dotenv from 'dotenv';
import path from 'path';

// Load .env if present
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

// Try to read credentials from data file, fallback to env vars
let credentials = { username: process.env.E2E_USERNAME || 'standard_user', password: process.env.E2E_PASSWORD || 'secret_sauce' };
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const creds = require('../data/credentials.json');
  if (creds && creds.valid) credentials = creds.valid;
} catch (e) {
  // ignore if file not present
}

function normalizeBaseUrl(raw?: string) {
  const fallback = 'https://www.saucedemo.com';
  const candidate = raw || process.env.BASE_URL || fallback;
  try {
    // Ensure it's a valid URL and remove any trailing '/undefined' or duplicate slashes
    const u = new URL(candidate);
    // remove trailing slash
    return u.origin + u.pathname.replace(/\/+$|\/undefined+$/g, '').replace(/\/undefined/g, '');
  } catch (e) {
    return fallback;
  }
}

const baseURL = normalizeBaseUrl(process.env.BASE_URL);

export { baseURL, credentials };

export default { baseURL, credentials };
