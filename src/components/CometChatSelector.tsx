import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { CometChat } from '@cometchat/chat-sdk-react-native';
import {
  CometChatConversations,
} from '@cometchat/chat-uikit-react-native';
import { CometChatTabs, TabItem } from './CometChatTabs';
import { UI_CONFIG } from '../config/cometchat';

export type SelectorItemType = CometChat.User | CometChat.Group | CometChat.Conversation | CometChat.Call;

interface CometChatSelectorProps {
  onSelectorItemClicked?: (item: SelectorItemType, type: string) => void;
  onHide?: () => void;
  onNewChatClicked?: () => void;
}

export const CometChatSelector: React.FC<CometChatSelectorProps> = ({
  onSelectorItemClicked = () => {},
  onHide,
  onNewChatClicked
}) => {
  const [loggedInUser, setLoggedInUser] = useState<CometChat.User | null>(null);
  const [activeItem, setActiveItem] = useState<SelectorItemType | undefined>();
  const [activeTab, setActiveTab] = useState<string>('chats');

  useEffect(() => {
    // Check if user is already logged in
    const getLoggedInUser = async () => {
      try {
        const user = await CometChat.getLoggedinUser();
        setLoggedInUser(user);
      } catch (error) {
        console.log('Error getting logged in user:', error);
      }
    };

    getLoggedInUser();
  }, []);

  const handleTabClick = (tabItem: TabItem) => {
    setActiveTab(tabItem.key);
    setActiveItem(undefined); // Clear active item when switching tabs
  };

  const handleConversationClick = (conversation: CometChat.Conversation) => {
    setActiveItem(conversation);
    onSelectorItemClicked(conversation, 'updateSelectedItem');
  };

  const renderTabContent = () => {
    if (!loggedInUser) {
      return (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      );
    }

    switch (activeTab) {
      case 'chats':
        try {
          // Additional safety check for authenticated user before rendering conversations
          const currentUser = CometChat.getLoggedinUser();
          if (!currentUser) {
            return (
              <View style={styles.placeholderContainer}>
                <Text style={styles.placeholderText}>🔄</Text>
                <Text style={styles.placeholderSubText}>Connecting to chat...</Text>
              </View>
            );
          }
          
          return (
            <CometChatConversations />
          );
        } catch (error) {
          console.error('Error rendering conversations:', error);
          return (
            <View style={styles.placeholderContainer}>
              <Text style={styles.placeholderText}>⚠️</Text>
              <Text style={styles.placeholderSubText}>Error loading conversations</Text>
            </View>
          );
        }

      case 'calls':
        return (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderText}>📞</Text>
            <Text style={styles.placeholderSubText}>Calls feature coming soon</Text>
          </View>
        );

      case 'users':
        return (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderText}>👥</Text>
            <Text style={styles.placeholderSubText}>Browse users to start new chats</Text>
          </View>
        );

      case 'groups':
        return (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderText}>👫</Text>
            <Text style={styles.placeholderSubText}>Join groups for team conversations</Text>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        {renderTabContent()}
      </View>
      <CometChatTabs 
        activeTab={activeTab} 
        onTabClicked={handleTabClick}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: UI_CONFIG.THEME.BACKGROUND_COLOR,
  },
  contentContainer: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    fontSize: 16,
    color: UI_CONFIG.THEME.TEXT_SECONDARY,
  },
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  placeholderText: {
    fontSize: 48,
    marginBottom: 16,
  },
  placeholderSubText: {
    fontSize: 16,
    color: UI_CONFIG.THEME.TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight: 22,
  },
});