import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

interface ChatHeaderProps {
  modelName: string;
}

export default function ChatHeader({ modelName }: ChatHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Chat</Text>
      <Text style={styles.modelName}>{`Model: ${modelName}`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    alignItems: 'center',
  },
  title: {
    ...typography.subtitle,
  },
  modelName: {
    ...typography.caption,
    marginTop: 5,
  },
});
