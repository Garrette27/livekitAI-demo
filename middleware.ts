import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Middleware for frontend-only demo
 * Simplified version without backend validation
 */

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // For frontend-only demo, allow all routes but add security headers
  const response = NextResponse.next();
  addSecurityHeaders(response);
  
  return response;
}

function addSecurityHeaders(response: NextResponse) {
  // Add security headers for invitation pages
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  // Allow camera and microphone on this origin so LiveKit can access devices
  response.headers.set('Permissions-Policy', 'camera=(self), microphone=(self), geolocation=()');
  
  // Content Security Policy for invitation pages
  const csp = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.gstatic.com https://www.google.com https://apis.google.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: https:",
    "font-src 'self' https://fonts.gstatic.com",
    "connect-src 'self' https://api.openai.com https://*.livekit.cloud wss://*.livekit.cloud https://*.firebaseapp.com https://*.web.app https://*.googleapis.com https://www.google.com https://apis.google.com https://securetoken.google.com https://identitytoolkit.googleapis.com http://ip-api.com https://ip-api.com",
    "media-src 'self' https://*.livekit.cloud",
    "frame-src 'self' https://accounts.google.com https://apis.google.com https://www.gstatic.com https://*.firebaseapp.com https://*.web.app",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests"
  ].join('; ');
  
  response.headers.set('Content-Security-Policy', csp);
  
  return response;
}

// Configure which paths the middleware should run on
export const config = {
  matcher: [
    '/invite/:path*',
    '/room/:path*/patient',
    '/access-denied'
  ]
};
