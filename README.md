# Building A Messaging UI With Tabs - React Native

This guide walks you through creating a **tab-based messaging UI** using **React Native** and **CometChat UIKit**. The UI includes different sections for **Chats, Calls, Users, and Groups**, allowing seamless navigation in a mobile-first experience.

![Tab-Based Chat Preview](https://via.placeholder.com/400x300/3399FF/FFFFFF?text=Tab-Based+Chat)

> **Tip:** You can **clone** this project, insert your **CometChat credentials** (App ID, Region, Auth Key) in the configuration, and immediately preview how the UI and messages respond in real time.

---

## **User Interface Preview**

This layout consists of:

1. **Tab Navigation** – Bottom tabs for switching between Chats, Calls, Users, and Groups
2. **Sidebar (Conversation List)** – Displays content based on selected tab
3. **Message View** – Shows the selected chat with real-time messages
4. **Message Input Box** – Allows users to send messages seamlessly

### **Key Components**

1. **Tab Bar** – Bottom navigation with visual indicators for active tab
2. **Content Area** – Dynamic content showing conversations, calls, users, or groups
3. **Chat Interface** – Message header, list, and composer when a conversation is selected

---

## **Quick Setup Guide**

### **Step 1: Configure Your CometChat Credentials**

Open `src/config/cometchat.ts` and replace with your actual credentials:

```typescript
export const COMETCHAT_CONFIG = {
  APP_ID: "your-app-id-here",
  AUTH_KEY: "your-auth-key-here", 
  REGION: "us", // us, eu, or in
  
  // Demo user for automatic login
  DEMO_USER: "cometchat-uid-1",
};
```

### **Step 2: Create Test Data in CometChat Dashboard**

1. Go to your [CometChat Dashboard](https://app.cometchat.com/)
2. Create users, groups, and enable calling features
3. Add some test conversations and call logs

### **Step 3: Install Dependencies**

```bash
npm install
```

For iOS, also run:
```bash
cd ios && pod install && cd ..
```

### **Step 4: Run the Application**

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS  
npm run ios
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
