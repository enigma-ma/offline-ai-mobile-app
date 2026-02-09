import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { Message } from '../../services/InferenceService';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

interface MessageListProps {
  messages: Message[];
}

export default function MessageList({ messages }: MessageListProps) {
  const renderItem = ({ item }: { item: Message }) => {
    const isUser = item.role === 'user';
    return (
      <View style={[styles.messageContainer, isUser ? styles.userMessage : styles.aiMessage]}>
        <Text style={isUser ? styles.userText : styles.aiText}>{item.content}</Text>
      </View>
    );
  };

  return (
    <FlatList
      data={messages}
      renderItem={renderItem}
      keyExtractor={(_, index) => index.toString()}
      contentContainerStyle={styles.listContainer}
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    padding: 10,
  },
  messageContainer: {
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    maxWidth: '80%',
  },
  userMessage: {
    backgroundColor: colors.primary,
    alignSelf: 'flex-end',
  },
  aiMessage: {
    backgroundColor: colors.secondary,
    alignSelf: 'flex-start',
  },
  userText: {
    ...typography.body,
    color: colors.white,
  },
  aiText: {
    ...typography.body,
    color: colors.textPrimary,
  },
});
