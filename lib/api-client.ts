/**
 * API Client for frontend-only demo
 * Uses real LiveKit token generation, mocks everything else
 */

import { mockFetch } from './mock-api';

/**
 * Hybrid API client
 * - Real API: /api/token (for LiveKit video calls)
 * - Mock API: Everything else (invitations, tracking, etc.)
 */
export async function apiFetch(url: string, options?: RequestInit): Promise<Response> {
  // Use REAL API for LiveKit token generation
  if (url === '/api/token' || url.endsWith('/api/token')) {
    return fetch(url, options);
  }
  
  // Use mock API for all other endpoints
  if (url.startsWith('/api/') || url.includes('/api/')) {
    return mockFetch(url, options);
  }
  
  // For non-API calls, use regular fetch (e.g., external resources)
  return fetch(url, options);
}

// Export as default fetch replacement
export default apiFetch;

