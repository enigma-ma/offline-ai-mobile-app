import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import ChatHeader from '../../../components/chat/ChatHeader';
import MessageList from '../../../components/chat/MessageList';
import MessageInput from '../../../components/chat/MessageInput';
import { InferenceService, Message } from '../../../services/InferenceService';
import { ConversationService, Conversation } from '../../../services/chat/ConversationService';
import { useLocalSearchParams } from 'expo-router';
import { v4 as uuidv4 } from 'uuid';
import { colors } from '../../../theme/colors';

export default function ChatScreen() {
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [model, setModel] = useState('Llama-3-8B-Instruct-q4f32'); // Default model
  const { conversationId, model: modelParam } = useLocalSearchParams();

  useEffect(() => {
    if (modelParam && typeof modelParam === 'string') {
      setModel(modelParam);
    }
  }, [modelParam]);

  useEffect(() => {
    const loadConversation = async () => {
      if (conversationId && typeof conversationId === 'string') {
        const loadedConversation = await ConversationService.getConversation(conversationId);
        if (loadedConversation) {
          setConversation(loadedConversation);
        }
      } else {
        // Start a new conversation if no ID is provided
        setConversation({
          id: uuidv4(),
          title: 'New Chat',
          messages: [],
          timestamp: Date.now(),
        });
      }
    };

    loadConversation();
  }, [conversationId]);

  const handleSendMessage = async (text: string) => {
    if (!conversation) return;

    const userMessage: Message = { role: 'user', content: text };
    const updatedMessages = [...conversation.messages, userMessage];
    const updatedConversation: Conversation = { ...conversation, messages: updatedMessages, timestamp: Date.now() };
    setConversation(updatedConversation);
    await ConversationService.saveConversation(updatedConversation);

    try {
      const aiResponse = await InferenceService.runInference(model, updatedMessages);
      const finalConversation: Conversation = { ...updatedConversation, messages: [...updatedMessages, aiResponse] };
      setConversation(finalConversation);
      await ConversationService.saveConversation(finalConversation);
    } catch (error) {
      console.error("Error during inference:", error);
      // Optionally handle inference errors in the UI
      const errorMessage: Message = {
        role: 'assistant',
        content: 'Sorry, an error occurred while processing your message.',
      };
      const finalConversation = { ...updatedConversation, messages: [...updatedMessages, errorMessage] };
      setConversation(finalConversation);
      await ConversationService.saveConversation(finalConversation);
    }
  };

  if (!conversation) {
    return null; // Or a loading indicator
  }

  return (
    <View style={styles.container}>
      <ChatHeader modelName={model} />
      <MessageList messages={conversation.messages} />
      <MessageInput onSendMessage={handleSendMessage} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
