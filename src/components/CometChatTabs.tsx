import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { UI_CONFIG } from '../config/cometchat';

export interface TabItem {
  name: string;
  icon: string;
  key: string;
}

interface CometChatTabsProps {
  onTabClicked?: (tabItem: TabItem) => void;
  activeTab?: string;
}

export const CometChatTabs: React.FC<CometChatTabsProps> = ({
  onTabClicked = () => {},
  activeTab = 'chats'
}) => {
  const [pressedTab, setPressedTab] = useState<string>('');

  const tabItems: TabItem[] = [
    {
      name: 'CHATS',
      icon: '💬',
      key: 'chats'
    },
    {
      name: 'CALLS',
      icon: '📞',
      key: 'calls'
    },
    {
      name: 'USERS',
      icon: '👥',
      key: 'users'
    },
    {
      name: 'GROUPS',
      icon: '👫',
      key: 'groups'
    }
  ];

  const handleTabPress = (tabItem: TabItem) => {
    onTabClicked(tabItem);
  };

  return (
    <View style={styles.container}>
      {tabItems.map((tabItem) => {
        const isActive = activeTab === tabItem.key;
        const isPressed = pressedTab === tabItem.key;
        
        return (
          <TouchableOpacity
            key={tabItem.key}
            style={[
              styles.tab,
              isActive && styles.activeTab
            ]}
            onPress={() => handleTabPress(tabItem)}
            onPressIn={() => setPressedTab(tabItem.key)}
            onPressOut={() => setPressedTab('')}
            activeOpacity={0.7}
          >
            <Text style={[
              styles.tabIcon,
              isActive && styles.activeTabIcon,
              isPressed && styles.pressedTabIcon
            ]}>
              {tabItem.icon}
            </Text>
            <Text style={[
              styles.tabText,
              isActive && styles.activeTabText,
              isPressed && styles.pressedTabText
            ]}>
              {tabItem.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: UI_CONFIG.LAYOUT.TAB_HEIGHT,
    backgroundColor: UI_CONFIG.THEME.SURFACE_COLOR,
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderColor: UI_CONFIG.THEME.BORDER_COLOR,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  activeTab: {
    // Additional styling for active tab if needed
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: 4,
    color: UI_CONFIG.THEME.TAB_INACTIVE_COLOR,
  },
  activeTabIcon: {
    color: UI_CONFIG.THEME.TAB_ACTIVE_COLOR,
  },
  pressedTabIcon: {
    color: UI_CONFIG.THEME.TAB_ACTIVE_COLOR,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '500',
    color: UI_CONFIG.THEME.TEXT_SECONDARY,
    textAlign: 'center',
  },
  activeTabText: {
    color: UI_CONFIG.THEME.TAB_ACTIVE_COLOR,
  },
  pressedTabText: {
    color: UI_CONFIG.THEME.TAB_ACTIVE_COLOR,
  },
});