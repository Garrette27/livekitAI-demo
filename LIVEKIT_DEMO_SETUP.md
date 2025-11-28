# LiveKit Demo Setup (Without AI Summarization)

This guide explains how to enable **LiveKit video calls** in demo mode while keeping **AI summarization disabled**.

## What's Different

✅ **LiveKit Video Calls**: Real video/audio communication works  
❌ **AI Summarization**: Disabled (no OpenAI calls, no summaries generated)  
✅ **Everything Else**: Still uses mock API (invitations, tracking, etc.)

## Setup Instructions

### 1. Install LiveKit Server SDK

The `livekit-server-sdk` dependency has been added back to `package.json`. Install it:

```bash
npm install
```

### 2. Get LiveKit Credentials

1. Go to [LiveKit Cloud](https://cloud.livekit.io/)
2. Sign up/Login
3. Create a project
4. Get your API credentials:
   - **API Key** (32+ characters)
   - **API Secret** (64+ characters)
   - **Server URL** (e.g., `wss://your-project.livekit.cloud`)

### 3. Add Environment Variables

Create or update `.env.local` in your project root:

```env
# LiveKit Configuration (REQUIRED for video calls)
LIVEKIT_API_KEY=your_actual_livekit_api_key_here
LIVEKIT_API_SECRET=your_actual_livekit_api_secret_here
NEXT_PUBLIC_LIVEKIT_URL=wss://your-project.livekit.cloud

# Firebase Configuration (optional, for auth)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# DO NOT ADD OpenAI API Key - AI summarization is disabled
# OPENAI_API_KEY=... (DO NOT ADD THIS)
```

### 4. Restart Development Server

```bash
npm run dev
```

## How It Works

### Real API Route (Only One)

- **`/api/token`**: Generates real LiveKit JWT tokens using `livekit-server-sdk`
  - Uses your LiveKit credentials
  - Creates valid tokens for video calls
  - Falls back to mock token if credentials not configured

### Mock API Routes (Everything Else)

All other endpoints use mock responses:
- `/api/invite/*` - Mock invitation system
- `/api/track-consultation` - Mock tracking
- `/api/webhook` - Not implemented (AI summarization disabled)
- All other `/api/*` routes - Mock responses

## What Works

✅ **Video Calls**: Real LiveKit video/audio communication  
✅ **Room Creation**: Create rooms and join as doctor/patient  
✅ **Screen Sharing**: Works if LiveKit supports it  
✅ **UI/UX**: All pages and components work  
✅ **Demo Mode**: Still works for UI demonstration  

## What Doesn't Work (By Design)

❌ **AI Summarization**: No summaries generated after calls  
❌ **Webhooks**: No webhook processing (would trigger AI)  
❌ **Call History**: No real data stored (uses mocks)  
❌ **Invitations**: Mock system (no real database)  

## Testing

1. **Start Demo Mode**:
   - Go to `/doctor/login`
   - Click "Enter as Demo Doctor"

2. **Create a Room**:
   - Go to `/` (main page)
   - Enter a room name
   - Click "Create Room"

3. **Join as Doctor**:
   - Click "Join Room" or go to `/room/[roomName]`
   - You should get a real LiveKit token
   - Video/audio should work

4. **Join as Patient**:
   - Use the patient link: `/room/[roomName]/patient`
   - Enter patient name
   - Video/audio should work

## Troubleshooting

### "Invalid token" Error
- Check that `LIVEKIT_API_KEY` and `LIVEKIT_API_SECRET` are correct
- Verify `NEXT_PUBLIC_LIVEKIT_URL` matches your LiveKit project URL
- Restart the dev server after adding env variables

### "Mock token" Message
- This means LiveKit credentials are not configured
- Add the environment variables and restart

### Video Not Connecting
- Check browser console for errors
- Verify LiveKit server URL is correct
- Make sure you're using HTTPS in production (LiveKit requires it)

## Notes

- **No AI Costs**: Since AI summarization is disabled, you won't incur OpenAI API costs
- **LiveKit Costs**: You may incur LiveKit usage costs based on your plan
- **Demo Mode**: Still works - you can demo UI without LiveKit credentials
- **Production**: For production, you'd want to restore webhook routes (but without OpenAI calls)

