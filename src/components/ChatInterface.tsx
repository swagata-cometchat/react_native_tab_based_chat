import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  CometChatMessageHeader,
  CometChatMessageList,
  CometChatMessageComposer,
} from '@cometchat/chat-uikit-react-native';
import { CometChat } from '@cometchat/chat-sdk-react-native';
import { UI_CONFIG } from '../config/cometchat';

interface ChatInterfaceProps {
  user?: CometChat.User;
  group?: CometChat.Group;
  call?: CometChat.Call;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  user,
  group,
  call
}) => {
  // If a call is selected, show call details (simplified for now)
  if (call) {
    return (
      <View style={styles.callDetailsContainer}>
        <Text style={styles.callDetailsTitle}>Call Details</Text>
        <Text style={styles.callDetailsText}>
          {call.getType() === 'audio' ? '📞' : '📹'} {call.getType().toUpperCase()} Call
        </Text>
        <Text style={styles.callDetailsText}>
          Status: {call.getStatus()}
        </Text>
        <Text style={styles.callDetailsText}>
          Call completed
        </Text>
      </View>
    );
  }

  // If user or group is selected, show chat interface
  if (user || group) {
    return (
      <View style={styles.container}>
        <CometChatMessageHeader 
          user={user} 
          group={group} 
        />
        <CometChatMessageList 
          user={user} 
          group={group} 
        />
        <CometChatMessageComposer 
          user={user} 
          group={group} 
        />
      </View>
    );
  }

  // Empty state when no conversation is selected
  return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>💬</Text>
      <Text style={styles.emptyText}>Select a conversation to start chatting</Text>
      <Text style={styles.emptySubText}>Choose from chats, calls, users, or groups to begin messaging</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: UI_CONFIG.THEME.BACKGROUND_COLOR,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: UI_CONFIG.THEME.SURFACE_COLOR,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    color: UI_CONFIG.THEME.TEXT_PRIMARY,
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubText: {
    fontSize: 14,
    color: UI_CONFIG.THEME.TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight: 20,
  },
  callDetailsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: UI_CONFIG.THEME.SURFACE_COLOR,
    padding: 20,
  },
  callDetailsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: UI_CONFIG.THEME.TEXT_PRIMARY,
    marginBottom: 20,
  },
  callDetailsText: {
    fontSize: 16,
    color: UI_CONFIG.THEME.TEXT_SECONDARY,
    marginVertical: 5,
    textAlign: 'center',
  },
});