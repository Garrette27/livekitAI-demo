# Demo Mode Guide

## 🎭 What is Demo Mode?

Demo Mode allows you to bypass Firebase authentication and access the UI for presentation purposes. This is perfect for thesis demonstrations where you need to show the interface without setting up real user accounts.

## How to Use Demo Mode

### For Patient Dashboard:

1. Go to `http://localhost:3000/patient/login`
2. Look for the **"🎭 DEMO MODE (For Presentation)"** section
3. Click **"Enter as Demo Patient"** button
4. You'll be automatically logged in and redirected to `/patient/dashboard`

### For Doctor Dashboard:

1. Go to `http://localhost:3000/doctor/login`
2. Look for the **"🎭 DEMO MODE (For Presentation)"** section
3. Click **"Enter as Demo Doctor"** button
4. You'll be automatically logged in and redirected to `/doctor/dashboard`

## What Works in Demo Mode

✅ **All UI Pages** - You can navigate through all pages
✅ **Dashboards** - Patient and Doctor dashboards work
✅ **Navigation** - All links and routes work
✅ **Forms** - Forms can be filled (returns mock responses)
✅ **UI Components** - All components render correctly

## What Doesn't Work in Demo Mode

❌ **Real Data** - No data is fetched from Firebase
❌ **LiveKit Video** - Won't connect to real video server
❌ **AI Summaries** - No real AI-generated content
❌ **Data Persistence** - Changes aren't saved

## Demo User Information

- **Demo Patient**: 
  - Email: `demo.patient@example.com`
  - Name: `Demo Patient`
  
- **Demo Doctor**:
  - Email: `demo.doctor@example.com`
  - Name: `Dr. Demo User`

## Clearing Demo Mode

Demo mode is stored in `sessionStorage`, so:
- It clears when you close the browser tab
- Or you can clear it manually in browser DevTools (Application > Session Storage)

## For Your Thesis Presentation

This is perfect for:
- **Chapter 1-3**: UI/UX demonstration
- **Design showcase**: Show all pages without backend setup
- **User flow**: Demonstrate navigation and interactions
- **Visual presentation**: Show the interface to your panel

## Notes

- Demo mode works independently of Firebase
- No real authentication happens
- Safe to use - doesn't affect your working full-stack version
- All API calls still use mock data (as configured)

