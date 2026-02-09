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

  const handleGoToManagement = () => {
    router.push('/management');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{modelName}</Text>
      <View style={styles.actions}>
        <TouchableOpacity onPress={handleGoToManagement} style={styles.managementButton}>
          <Text style={styles.buttonText}>Manage</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleNewChat} style={styles.newChatButton}>
          <Text style={styles.buttonText}>New Chat</Text>
        </TouchableOpacity>
      </View>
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
    flexShrink: 1, // Prevent title from pushing buttons off-screen
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  newChatButton: {
    backgroundColor: colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginLeft: 10,
  },
  managementButton: {
    backgroundColor: colors.secondary, // Assuming you have a secondary color
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  buttonText: {
    color: colors.white,
    ...typography.body,
  },
});
