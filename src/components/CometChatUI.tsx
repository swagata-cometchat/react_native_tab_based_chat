import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { 
  CometChatConversations,
  CometChatUsers,
  CometChatGroups,
  CometChatCallLogs
} from '@cometchat/chat-uikit-react-native';

export interface CometChatUIProps {
  style?: any;
}

export function CometChatUI({ style }: CometChatUIProps) {
  const [activeTab, setActiveTab] = useState('chats');

  const tabs = [
    { id: 'chats', title: 'CHATS', icon: '💬' },
    { id: 'calls', title: 'CALLS', icon: '📞' },
    { id: 'users', title: 'USERS', icon: '👥' }, 
    { id: 'groups', title: 'GROUPS', icon: '👫' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'chats':
        return <CometChatConversations />;
      case 'calls':
        return <CometChatCallLogs />;
      case 'users':
        return <CometChatUsers />;
      case 'groups':
        return <CometChatGroups />;
      default:
        return (
          <View style={styles.tabContent}>
            <Text style={styles.placeholderText}>
              Select a tab to get started
            </Text>
          </View>
        );
    }
  };

  return (
    <View style={[styles.container, style]}>
      {/* Tab Content */}
      <View style={styles.content}>
        {renderTabContent()}
      </View>
      
      {/* Tab Bar */}
      <View style={styles.tabBar}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[
              styles.tab,
              activeTab === tab.id && styles.activeTab
            ]}
            onPress={() => setActiveTab(tab.id)}
          >
            <Text style={[
              styles.tabIcon,
              activeTab === tab.id && styles.activeTabIcon
            ]}>
              {tab.icon}
            </Text>
            <Text style={[
              styles.tabText,
              activeTab === tab.id && styles.activeTabText
            ]}>
              {tab.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
  },
  tabContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  placeholderText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  tabBar: {
    flexDirection: 'row',
    height: 80,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingHorizontal: 8,
    paddingBottom: 20,
  },
  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  activeTab: {
    // Add active styling if needed
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: 4,
    color: '#999',
  },
  activeTabIcon: {
    color: '#6851D6',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#999',
    textAlign: 'center',
  },
  activeTabText: {
    color: '#6851D6',
  },
});