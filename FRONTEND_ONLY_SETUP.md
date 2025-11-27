# Frontend-Only Setup Guide

This project has been configured to run as a **frontend-only** version for thesis presentation (Chapters 1-3).

## What Was Changed

### ✅ Removed Backend Dependencies
- Removed from `package.json`:
  - `firebase-admin` (server-side only)
  - `jsonwebtoken` (server-side only)
  - `livekit-server-sdk` (server-side only)
  - `cors` (server-side only)
  - `@types/jsonwebtoken` (dev dependency)

### ✅ Deleted Backend Files
- `lib/firebase-admin.ts` - Server-side Firebase admin
- `lib/rate-limit.ts` - Server-side rate limiting
- `app/api/` - All API routes (already deleted by you)
- `functions/` - Firebase functions (already deleted by you)

### ✅ Created Mock API System
- `lib/mock-api.ts` - Mock API responses for all endpoints
- `lib/api-client.ts` - API client that automatically uses mocks

### ✅ Updated All Frontend Files
All files that called `/api/` endpoints now use `apiFetch` which automatically returns mock data:
- `app/room/[room]/page.tsx`
- `app/room/[room]/patient/page.tsx`
- `app/room/[room]/doctor/page.tsx`
- `app/invite/[token]/page.tsx`
- `app/patient/login/page.tsx`
- `app/patient/dashboard/page.tsx`
- `app/debug/page.tsx`
- `app/test/page.tsx`
- `components/PatientRegistration.tsx`
- `components/InvitationManager.tsx`

### ✅ Simplified Middleware
- `middleware.ts` - Removed backend validation, kept security headers

## How to Run

1. **Install dependencies** (if needed):
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Access the application**:
   - Open http://localhost:3000 in your browser
   - All API calls will automatically return mock data
   - UI will work normally, but without real backend functionality

## What Works (Frontend-Only)

✅ **UI Components** - All pages and components render correctly
✅ **Navigation** - All routes work
✅ **Forms** - Forms can be filled and submitted (returns mock responses)
✅ **Mock Data** - All API calls return realistic mock data
✅ **Firebase Client** - Firebase client-side auth still works (if configured)
✅ **LiveKit Client** - LiveKit client components work (but won't connect to real server)

## What Doesn't Work (Expected)

❌ **Real API Calls** - All `/api/` endpoints return mock data only
❌ **LiveKit Video** - Won't connect to real LiveKit server (needs backend token generation)
❌ **Firebase Admin** - Server-side Firebase operations don't work
❌ **Real Data Persistence** - No data is actually saved to backend

## Mock API Endpoints

All these endpoints now return mock data:

- `POST /api/token` - Returns mock LiveKit token
- `POST /api/invite/validate` - Returns mock validation response
- `POST /api/invite/create` - Returns mock invitation URL
- `POST /api/track-consultation` - Returns success (no actual tracking)
- `POST /api/link-patient-consultations` - Returns success
- `POST /api/doctor-access` - Returns access granted
- `POST /api/password-reset` - Returns success message
- `POST /api/user/register` - Returns mock user ID
- `GET /api/env-check` - Returns mock environment status
- `POST /api/test-webhook` - Returns mock webhook response
- `POST /api/test-livekit-webhook` - Returns mock LiveKit webhook response

## For Thesis Presentation

This frontend-only version is perfect for:
- **Chapter 1-3**: UI/UX demonstration
- **Design showcase**: Show all pages and components
- **User flow**: Demonstrate navigation and user interactions
- **Visual presentation**: Show the interface without backend complexity

## Restoring Full-Stack Version

If you need to restore the full-stack version:
1. Restore `app/api/` folder from your original project
2. Restore `functions/` folder from your original project
3. Restore backend dependencies in `package.json`
4. Restore `lib/firebase-admin.ts` and `lib/rate-limit.ts`
5. Replace `apiFetch` with `fetch` in all files (or create a toggle)

## Notes

- **Firebase Client**: Still works if you have Firebase config in `.env.local`
- **LiveKit Client**: Components render but won't connect without backend
- **No Environment Variables Needed**: Mock API doesn't require any env vars
- **Safe to Demo**: No risk of breaking your working full-stack version

