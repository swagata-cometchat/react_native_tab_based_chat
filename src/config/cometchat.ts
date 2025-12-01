/**
 * CometChat Configuration for Tab-Based Chat
 * Replace these values with your actual CometChat credentials
 */
export const COMETCHAT_CONFIG = {
  APP_ID: "275166c6886e4a4d", // Replace with your CometChat App ID
  AUTH_KEY: "30b8ed1aeff456bc57de6b1d7e5a8dd7ea5464bc", // Replace with your App Auth Key
  REGION: "IN", // Replace with your App Region (us, eu, in)
  
  // Demo user for automatic login
  DEMO_USER: "cometchat-uid-1",
};

// UI Configuration for Tab-Based Chat
export const UI_CONFIG = {
  THEME: {
    PRIMARY_COLOR: "#3399FF",
    SECONDARY_COLOR: "#F0F8FF",
    SUCCESS_COLOR: "#4CAF50",
    ERROR_COLOR: "#F44336",
    WARNING_COLOR: "#FF9800",
    BACKGROUND_COLOR: "#F5F5F5",
    SURFACE_COLOR: "#FFFFFF",
    TEXT_PRIMARY: "#212121",
    TEXT_SECONDARY: "#757575",
    BORDER_COLOR: "#E0E0E0",
    TAB_ACTIVE_COLOR: "#3399FF",
    TAB_INACTIVE_COLOR: "#A1A1A1",
  },
  LAYOUT: {
    HEADER_HEIGHT: 60,
    TAB_HEIGHT: 70,
    COMPOSER_MIN_HEIGHT: 60,
    MESSAGE_BUBBLE_RADIUS: 12,
  },
  TABS: {
    CHATS: {
      name: "Chats",
      icon: "💬",
    },
    CALLS: {
      name: "Calls", 
      icon: "📞",
    },
    USERS: {
      name: "Users",
      icon: "👥",
    },
    GROUPS: {
      name: "Groups",
      icon: "👫",
    },
  },
};