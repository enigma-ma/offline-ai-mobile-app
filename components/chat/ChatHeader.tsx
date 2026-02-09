import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

interface ChatHeaderProps {
  modelName: string;
}

export default function ChatHeader({ modelName }: ChatHeaderProps) {
  const router = useRouter();

  const handleNewChat = () => {
    router.push('/screens/chat');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{modelName}</Text>
      <TouchableOpacity onPress={handleNewChat} style={styles.newChatButton}>
        <Text style={styles.newChatButtonText}>New Chat</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    ...typography.subtitle,
  },
  newChatButton: {
    backgroundColor: colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  newChatButtonText: {
    color: colors.white,
    ...typography.body,
  },
});
