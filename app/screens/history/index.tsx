import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { Conversation, ConversationService } from '../../../services/chat/ConversationService';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export default function ConversationHistoryScreen() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const router = useRouter();

  const loadConversations = useCallback(async () => {
    const history = await ConversationService.getConversationHistory();
    // Sort conversations by timestamp in descending order (most recent first)
    history.sort((a, b) => b.timestamp - a.timestamp);
    setConversations(history);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadConversations();
    }, [loadConversations])
  );

  const handleSelectConversation = (conversationId: string) => {
    router.push(`/screens/chat?conversationId=${conversationId}`);
  };

  const handleDeleteConversation = (conversationId: string) => {
    Alert.alert(
      'Delete Conversation',
      'Are you sure you want to delete this conversation?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          onPress: async () => {
            await ConversationService.deleteConversation(conversationId);
            loadConversations(); // Refresh the list
          },
          style: 'destructive' 
        },
      ]
    );
  };

  const renderConversationItem = ({ item }: { item: Conversation }) => (
    <TouchableOpacity onPress={() => handleSelectConversation(item.id)} style={styles.itemContainer}>
      <View style={styles.itemTextContainer}>
        <Text style={styles.itemTitle}>{item.title || 'New Chat'}</Text>
        <Text style={styles.itemTimestamp}>{new Date(item.timestamp).toLocaleString()}</Text>
      </View>
      <TouchableOpacity onPress={() => handleDeleteConversation(item.id)} style={styles.deleteButton}>
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Conversation History</Text>
      {conversations.length > 0 ? (
        <FlatList
          data={conversations}
          renderItem={renderConversationItem}
          keyExtractor={(item) => item.id}
        />
      ) : (
        <Text style={styles.emptyMessage}>No conversation history yet.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  title: {
    ...typography.h1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  itemContainer: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 16,
    marginVertical: 4,
    marginHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  itemTextContainer: {
    flex: 1,
  },
  itemTitle: {
    ...typography.subtitle,
    color: colors.textPrimary,
  },
  itemTimestamp: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 4,
  },
  deleteButton: {
    backgroundColor: colors.accent,
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  deleteButtonText: {
    color: colors.white,
    ...typography.button,
  },
  emptyMessage: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 50,
  },
});
