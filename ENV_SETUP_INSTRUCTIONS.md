# Environment Variables Setup

Add these to your `.env.local` file:

```env
# LiveKit Configuration (for video calls)
LIVEKIT_API_KEY=APlorbHQ5RwPL9d
LIVEKIT_API_SECRET=t1UOSek550Z2KHTZEIAVM9FSjyRw49ROmPBYyBvUjM0
NEXT_PUBLIC_LIVEKIT_URL=wss://teleconsole-cjalpc26.livekit.cloud

# Firebase Configuration (if you have it)
# NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_key
# NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_domain
# NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
# NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_bucket
# NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
# NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## Important Notes:

1. **Server-side variables** (no `NEXT_PUBLIC_` prefix):
   - `LIVEKIT_API_KEY` - Used by `/api/token` route
   - `LIVEKIT_API_SECRET` - Used by `/api/token` route

2. **Client-side variables** (needs `NEXT_PUBLIC_` prefix):
   - `NEXT_PUBLIC_LIVEKIT_URL` - Used by LiveKit client components

3. **After adding**: Restart your dev server (`npm run dev`)

4. **Security**: Never commit `.env.local` to git (it's already in `.gitignore`)

