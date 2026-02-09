import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ConversationService, Conversation } from '../../../services/chat/ConversationService';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

export default function HistoryScreen() {
  const [history, setHistory] = useState<Conversation[]>([]);
  const router = useRouter();

  useEffect(() => {
    const loadHistory = async () => {
      const conversationHistory = await ConversationService.getConversationHistory();
      setHistory(conversationHistory.sort((a, b) => b.timestamp - a.timestamp));
    };

    loadHistory();
  }, []);

  const renderItem = ({ item }: { item: Conversation }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => router.push(`/screens/chat?conversationId=${item.id}`)}
    >
      <View>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemText} numberOfLines={1}>{item.messages[item.messages.length - 1]?.content}</Text>
        <Text style={styles.itemTimestamp}>{new Date(item.timestamp).toLocaleTimeString()}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chat History</Text>
      <FlatList
        data={history}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 10,
  },
  title: {
    ...typography.title,
    padding: 10,
  },
  itemContainer: {
    padding: 15,
    borderRadius: 10,
    backgroundColor: colors.white,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  itemTitle: {
    ...typography.subtitle,
  },
  itemText: {
    ...typography.body,
    marginTop: 5,
  },
  itemTimestamp: {
    ...typography.caption,
    marginTop: 10,
    textAlign: 'right',
  },
});
