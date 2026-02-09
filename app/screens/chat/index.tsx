import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, StyleSheet, AppState } from 'react-native';
import ChatHeader from '../../../components/chat/ChatHeader';
import MessageList from '../../../components/chat/MessageList';
import MessageInput from '../../../components/chat/MessageInput';
import { InferenceService, Message } from '../../../services/InferenceService';
import { ConversationService, Conversation } from '../../../services/chat/ConversationService';
import { ModelService } from '../../../services/management/ModelService';
import { useLocalSearchParams, useFocusEffect } from 'expo-router';
import { v4 as uuidv4 } from 'uuid';
import { colors } from '../../../theme/colors';

export default function ChatScreen() {
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [modelName, setModelName] = useState('Llama-3-8B-Instruct-q4f32');
  const { conversationId } = useLocalSearchParams();

  const conversationRef = useRef<Conversation | null>(null);
  conversationRef.current = conversation;

  useFocusEffect(
    useCallback(() => {
      const loadModel = async () => {
        const selectedModelId = await ModelService.getSelectedModel();
        if (selectedModelId) {
          const availableModels = await ModelService.getAvailableModels();
          const modelDetails = availableModels.find(m => m.id === selectedModelId);
          setModelName(modelDetails?.name || 'Llama-3-8B-Instruct-q4f32');
        } else {
          setModelName('Llama-3-8B-Instruct-q4f32'); // Default model
        }
      };

      loadModel();
    }, [])
  );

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
    const assistantMessage: Message = { role: 'assistant', content: '' };

    const updatedMessages = [...conversation.messages, userMessage, assistantMessage];
    const updatedConversation: Conversation = { ...conversation, messages: updatedMessages, timestamp: Date.now() };
    setConversation(updatedConversation);

    try {
      const modelId = await ModelService.getSelectedModel() || 'Llama-3-8B-Instruct-q4f32';
      await InferenceService.runInference(modelId, [userMessage], (token) => {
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

      if (conversationRef.current) {
        await ConversationService.saveConversation(conversationRef.current);
      }

    } catch (error) {
      console.error("Error during streaming inference:", error);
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
    return null;
  }

  return (
    <View style={styles.container}>
      <ChatHeader modelName={modelName} />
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
