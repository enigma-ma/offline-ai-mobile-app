import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';

// Placeholder data for conversation history
const historyData = [
  {
    id: '1',
    title: 'Conversation with Llama 3',
    lastMessage: 'That sounds interesting!',
    timestamp: '10:30 AM',
  },
  {
    id: '2',
    title: 'Technical Q&A',
    lastMessage: 'Can you explain how transformers work?',
    timestamp: 'Yesterday',
  },
  // Add more conversation history items here
];

export default function HistoryScreen() {
  const router = useRouter();

  const renderItem = ({ item }: { item: typeof historyData[0] }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => router.push(`/screens/chat/${item.id}`)} // Navigate to the specific chat
    >
      <View>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemText}>{item.lastMessage}</Text>
        <Text style={styles.itemTimestamp}>{item.timestamp}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chat History</Text>
      <FlatList
        data={historyData}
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
