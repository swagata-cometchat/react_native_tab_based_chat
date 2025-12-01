# 🚀 Quick Start Guide - Tab-Based Chat

Get your React Native tab-based messaging app running in **5 minutes**!

## **Step 1: Get CometChat Credentials** ⚙️

1. Visit [CometChat Dashboard](https://app.cometchat.com/)
2. Create a new app or select existing app
3. Copy your credentials:
   - **App ID** (from dashboard home)
   - **Auth Key** (from API Keys section)
   - **Region** (us, eu, or in)

## **Step 2: Configure the App** 📝

Open `src/config/cometchat.ts` and update:

```typescript
export const COMETCHAT_CONFIG = {
  APP_ID: "your-app-id-here",        // ← Paste your App ID
  AUTH_KEY: "your-auth-key-here",    // ← Paste your Auth Key  
  REGION: "us",                      // ← Your app's region
  
  // Demo user for automatic login
  DEMO_USER: "cometchat-uid-1",
};
```

## **Step 3: Create Test Data** 👥

In your CometChat Dashboard:

### **Users**
1. Go to **Users** section
2. Create test users:
   - **UID**: `cometchat-uid-1`, **Name**: `Demo User`
   - **UID**: `cometchat-uid-2`, **Name**: `Test User`
   - **UID**: `cometchat-uid-3`, **Name**: `Another User`

### **Groups** 
1. Go to **Groups** section
2. Create test groups:
   - **GUID**: `test-group-1`, **Name**: `General Discussion`
   - **GUID**: `test-group-2`, **Name**: `Tech Talk`

### **Enable Features**
1. Go to **Extensions** → Enable **Voice & Video Calling**
2. Go to **Extensions** → Enable **Message Reactions**

## **Step 4: Install & Run** 🏃‍♂️

```bash
# Install dependencies
npm install

# iOS only - install pods
cd ios && pod install && cd ..

# Start the app
npm start

# Run on your platform
npm run android
# or
npm run ios
```

## **That's it! 🎉**

Your app will show:
- ✅ **Chats Tab**: Recent conversations and new chat options
- ✅ **Calls Tab**: Call history and call logs
- ✅ **Users Tab**: Browse and start conversations with users
- ✅ **Groups Tab**: Join groups and group conversations
- ✅ **Real-time messaging** with full CometChat features

## **Test Your App** 💬

### **Try the Tabs**
1. **Chats Tab**: Start conversations with users or groups
2. **Calls Tab**: View call logs (make some test calls first)
3. **Users Tab**: Browse users and start new chats
4. **Groups Tab**: Join groups and participate in group chats

### **Test Features**
- Send text messages, photos, files
- Use emojis and reactions
- Try voice/video calls
- Check online/offline status
- Test typing indicators

## **Troubleshooting** 🔧

### **App won't start?**
- Check your CometChat credentials are correct
- Ensure internet connection is working
- Verify CometChat app is active

### **Empty tabs?**
- Create test users and groups in dashboard
- Check Auth Key permissions
- Ensure logged-in user has proper access

### **Build errors?**
- Run `npm install` to reinstall dependencies
- For iOS: `cd ios && pod install && cd ..`
- Clear cache: `npm start -- --reset-cache`

## **Next Steps** ➡️

### **Customize Your App**
- Modify colors and themes in `src/config/cometchat.ts`
- Add your own branding and icons
- Customize tab icons and names

### **Add Features**
- Push notifications
- Custom message types
- Advanced calling features
- Message encryption

**Happy messaging! 💬**