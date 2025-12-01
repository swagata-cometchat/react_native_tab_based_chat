/**
 * CometChat Tab-Based Chat React Native App
 * A comprehensive messaging interface with tabs for Chats, Calls, Users, and Groups
 *
 * @format
 */

import React, { useEffect, useState } from "react";
import { 
  StatusBar, 
  StyleSheet, 
  useColorScheme, 
  View, 
  Text,
  Platform,
  PermissionsAndroid,
  Alert
} from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import {
  CometChatUIKit,
  UIKitSettings,
  CometChatThemeProvider
} from "@cometchat/chat-uikit-react-native";
import { CometChat } from "@cometchat/chat-sdk-react-native";

import { CometChatUI } from "./src/components/CometChatUI";
import { COMETCHAT_CONFIG, UI_CONFIG } from "./src/config/cometchat";

/**
 * App
 * ---
 * The root component:
 *  1. Initializes the CometChat UI Kit.
 *  2. Logs in a demo user.
 *  3. Shows a tab-based interface with Chats, Calls, Users, and Groups.
 */
function App() {
  const isDarkMode = useColorScheme() === 'dark';
  
  /* ------------------------------------------------------------------ */
  /* Local state                                                         */
  /* ------------------------------------------------------------------ */
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loggedIn, setLoggedIn] = useState(false);
  
  // Create theme for CometChat (v5 style)
  const customTheme = {
    light: {
      color: {
        primary: '#6851D6',
        background1: '#ffffff',
        background2: '#f5f5f5',
      },
    },
    dark: {
      color: {
        primary: '#6851D6',
        background1: '#1a1a1a',
        background2: '#2a2a2a',
      },
    },
  };

  /* ------------------------------------------------------------------ */
  /* Request permissions (Android only)                                 */
  /* ------------------------------------------------------------------ */
  const requestPermissions = async () => {
    if (Platform.OS === 'android') {
      try {
        await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.CAMERA,
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        ]);
      } catch (error) {
        console.warn('Permission request failed:', error);
      }
    }
  };

  /* ------------------------------------------------------------------ */
  /* Initialize CometChat and login user                                */
  /* ------------------------------------------------------------------ */
  useEffect(() => {
    const init = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Request permissions first
        await requestPermissions();

        // Initialize CometChat UI Kit
        const uiKitSettings: UIKitSettings = {
          appId: COMETCHAT_CONFIG.APP_ID,
          authKey: COMETCHAT_CONFIG.AUTH_KEY,
          region: COMETCHAT_CONFIG.REGION,
          subscriptionType: "ALL_USERS",
        };

        await CometChatUIKit.init(uiKitSettings);
        console.log("CometChat UI Kit initialized successfully");

        // Check if user is already logged in
        const loggedInUser = await CometChat.getLoggedinUser();
        if (loggedInUser) {
          console.log("User already logged in:", loggedInUser.getName());
          setLoggedIn(true);
        } else {
          // Try to login demo user, create if doesn't exist
          try {
            const user = await CometChat.login(COMETCHAT_CONFIG.DEMO_USER, COMETCHAT_CONFIG.AUTH_KEY);
            console.log("Login successful:", user.getName());
            
            // Verify user is properly loaded
            const verifiedUser = await CometChat.getLoggedinUser();
            if (verifiedUser) {
              console.log("User verification successful:", verifiedUser.getUid());
              setLoggedIn(true);
            } else {
              throw new Error("User verification failed after login");
            }
          } catch (loginError: any) {
            console.log("Login failed, attempting to create user:", loginError.message);
            
            // Create demo user if login fails
            try {
              const newUser = new CometChat.User(COMETCHAT_CONFIG.DEMO_USER);
              newUser.setName("Demo User");
              newUser.setAvatar("https://data-us.cometchat.com/assets/images/avatars/ironman.png");
              
              const createdUser = await CometChat.createUser(newUser, COMETCHAT_CONFIG.AUTH_KEY);
              console.log("User created successfully:", createdUser.getName());
              
              // Now login the newly created user
              const loggedUser = await CometChat.login(COMETCHAT_CONFIG.DEMO_USER, COMETCHAT_CONFIG.AUTH_KEY);
              console.log("Login successful after creation:", loggedUser.getName());
              
              // Verify user is properly loaded
              const verifiedUser = await CometChat.getLoggedinUser();
              if (verifiedUser) {
                console.log("User verification successful:", verifiedUser.getUid());
                setLoggedIn(true);
              } else {
                throw new Error("User verification failed after login");
              }
            } catch (createError: any) {
              throw new Error(`Failed to create or login user: ${createError.message}`);
            }
          }
        }
      } catch (err: any) {
        console.error("Initialization failed:", err);
        setError(err?.message || "Failed to initialize CometChat");
        
        // Show user-friendly error
        Alert.alert(
          "Connection Error",
          "Unable to connect to CometChat. Please check your credentials and internet connection.",
          [
            { 
              text: "Retry", 
              onPress: () => {
                setError(null);
                init();
              }
            },
            { text: "OK", style: "cancel" }
          ]
        );
      } finally {
        setIsLoading(false);
      }
    };

    init();
  }, []);

  /* ------------------------------------------------------------------ */
  /* Render methods                                                      */
  /* ------------------------------------------------------------------ */
  const renderLoadingState = () => (
    <View style={styles.centerContainer}>
      <Text style={styles.loadingText}>Initializing CometChat...</Text>
      <Text style={styles.loadingSubText}>Setting up your messaging experience</Text>
    </View>
  );

  const renderErrorState = () => (
    <View style={styles.centerContainer}>
      <Text style={styles.errorTitle}>Connection Error</Text>
      <Text style={styles.errorText}>{error}</Text>
      <Text style={styles.errorSubText}>
        Please check your CometChat credentials and internet connection
      </Text>
    </View>
  );

  /* ------------------------------------------------------------------ */
  /* Main render                                                         */
  /* ------------------------------------------------------------------ */
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        {isLoading ? (
          renderLoadingState()
        ) : error ? (
          renderErrorState()
        ) : loggedIn ? (
          <CometChatThemeProvider theme={customTheme}>
            <CometChatUI />
          </CometChatThemeProvider>
        ) : (
          renderLoadingState()
        )}
      </View>
    </SafeAreaProvider>
  );
}

/* -------------------------------------------------------------------------- */
/* Styles                                                                     */
/* -------------------------------------------------------------------------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: UI_CONFIG.THEME.BACKGROUND_COLOR,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: UI_CONFIG.THEME.BACKGROUND_COLOR,
  },
  loadingText: {
    fontSize: 18,
    color: UI_CONFIG.THEME.TEXT_PRIMARY,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  loadingSubText: {
    fontSize: 14,
    color: UI_CONFIG.THEME.TEXT_SECONDARY,
    textAlign: 'center',
  },
  errorTitle: {
    fontSize: 20,
    color: UI_CONFIG.THEME.ERROR_COLOR,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  errorText: {
    fontSize: 16,
    color: UI_CONFIG.THEME.TEXT_PRIMARY,
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 22,
  },
  errorSubText: {
    fontSize: 14,
    color: UI_CONFIG.THEME.TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default App;
