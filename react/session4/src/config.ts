const API_BASE = import.meta.env.VITE_API_BASE


if (!API_BASE) {
  throw new Error(
    'config: VITE_API_BASE is required. Add it to your .env file.'
  )
}


export const config = {
  apiBase: API_BASE,
}


// Configuration explanation:
//
// This check runs at import time because config.ts executes when the module is
// loaded.
//
// Import-time validation fails immediately during application startup instead
// of allowing the app to run with missing configuration and fail later.