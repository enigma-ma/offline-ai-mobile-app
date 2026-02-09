import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, AppState } from 'react-native';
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
  const [model, setModel] = useState('Llama-3-8B-Instruct-q4f32');
  const { conversationId, model: modelParam } = useLocalSearchParams();

  // Using a ref to ensure the latest conversation state is available in callbacks
  const conversationRef = useRef<Conversation | null>(null);
  conversationRef.current = conversation;

  useEffect(() => {
    if (modelParam && typeof modelParam === 'string') {
      setModel(modelParam);
    }
  }, [modelParam]);

  useEffect(() => {
    const loadConversation = async () => {
      const id = conversationId as string;
      let loadedConversation = id ? await ConversationService.getConversation(id) : null;

      if (loadedConversation) {
        setConversation(loadedConversation);
      } else {
        setConversation({
          id: id || uuidv4(),
          title: 'New Chat',
          messages: [],
          timestamp: Date.now(),
        });
      }
    };

    loadConversation();
  }, [conversationId]);

  // Persist conversation when the app goes to the background
  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      if (nextAppState.match(/inactive|background/) && conversationRef.current) {
        ConversationService.saveConversation(conversationRef.current);
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);


  const handleSendMessage = async (text: string) => {
    if (!conversation) return;

    const userMessage: Message = { role: 'user', content: text };
    const assistantMessage: Message = { role: 'assistant', content: '' }; // Start with an empty message

    const updatedMessages = [...conversation.messages, userMessage, assistantMessage];
    const updatedConversation: Conversation = { ...conversation, messages: updatedMessages, timestamp: Date.now() };
    setConversation(updatedConversation);

    try {
      await InferenceService.runInference(model, [userMessage], (token) => {
        setConversation(currentConversation => {
          if (!currentConversation) return null;

          const lastMessage = currentConversation.messages[currentConversation.messages.length - 1];
          if (lastMessage && lastMessage.role === 'assistant') {
            const updatedMessages = [...currentConversation.messages];
            updatedMessages[currentConversation.messages.length - 1] = {
              ...lastMessage,
              content: lastMessage.content + token,
            };
            return { ...currentConversation, messages: updatedMessages };
          }
          return currentConversation;
        });
      });

      // Final save after the stream is complete
      if (conversationRef.current) {
        await ConversationService.saveConversation(conversationRef.current);
      }

    } catch (error) {
      console.error("Error during streaming inference:", error);
      // Handle inference errors
      setConversation(currentConversation => {
        if (!currentConversation) return null;
        const updatedMessages = [...currentConversation.messages];
        const lastMessage = updatedMessages[updatedMessages.length - 1];
        if (lastMessage.role === 'assistant') {
            updatedMessages[updatedMessages.length - 1].content = 'Sorry, an error occurred.';
        }
        const finalConversation = { ...currentConversation, messages: updatedMessages };
        ConversationService.saveConversation(finalConversation);
        return finalConversation;
      });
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
