/**
 * API Client for frontend-only demo
 * Automatically uses mock API instead of real backend
 */

import { mockFetch } from './mock-api';

/**
 * Frontend-only API client
 * All API calls are automatically mocked
 */
export async function apiFetch(url: string, options?: RequestInit): Promise<Response> {
  // Use mock API for all /api/ calls
  if (url.startsWith('/api/') || url.includes('/api/')) {
    return mockFetch(url, options);
  }
  
  // For non-API calls, use regular fetch (e.g., external resources)
  return fetch(url, options);
}

// Export as default fetch replacement
export default apiFetch;

