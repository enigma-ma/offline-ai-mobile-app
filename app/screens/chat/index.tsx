import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import ChatHeader from '../../components/chat/ChatHeader';
import MessageList from '../../components/chat/MessageList';
import MessageInput from '../../components/chat/MessageInput';
import { InferenceService, Message } from '../../services/InferenceService';
import { colors } from '../../../theme/colors';

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [model, setModel] = useState('Llama-3-8B-Instruct-q4f32'); // Default model

  useEffect(() => {
    // Load initial messages or model details here if needed
  }, []);

  const handleSendMessage = async (text: string) => {
    const userMessage: Message = { role: 'user', content: text };
    setMessages((prevMessages) => [...prevMessages, userMessage]);

    try {
      const aiResponse = await InferenceService.runInference(model, [...messages, userMessage]);
      setMessages((prevMessages) => [...prevMessages, aiResponse]);
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    }
  };

  return (
    <View style={styles.container}>
      <ChatHeader modelName={model} />
      <MessageList messages={messages} />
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
