import AsyncStorage from '@react-native-async-storage/async-storage';
import { Message } from '../InferenceService';

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  timestamp: number;
}

const CONVERSATION_HISTORY_KEY = 'CONVERSATION_HISTORY';

export const ConversationService = {
  async getConversationHistory(): Promise<Conversation[]> {
    try {
      const historyJson = await AsyncStorage.getItem(CONVERSATION_HISTORY_KEY);
      return historyJson ? JSON.parse(historyJson) : [];
    } catch (error) {
      console.error('Error getting conversation history:', error);
      return [];
    }
  },

  async saveConversation(conversation: Conversation): Promise<void> {
    try {
      const history = await this.getConversationHistory();
      const existingIndex = history.findIndex((c) => c.id === conversation.id);

      if (existingIndex !== -1) {
        history[existingIndex] = conversation;
      } else {
        history.push(conversation);
      }

      await AsyncStorage.setItem(CONVERSATION_HISTORY_KEY, JSON.stringify(history));
    } catch (error) {
      console.error('Error saving conversation:', error);
    }
  },

  async getConversation(id: string): Promise<Conversation | null> {
    try {
      const history = await this.getConversationHistory();
      return history.find((c) => c.id === id) || null;
    } catch (error) {
      console.error('Error getting conversation:', error);
      return null;
    }
  },

  async deleteConversation(id: string): Promise<void> {
    try {
      let history = await this.getConversationHistory();
      history = history.filter((c) => c.id !== id);
      await AsyncStorage.setItem(CONVERSATION_HISTORY_KEY, JSON.stringify(history));
    } catch (error) {
      console.error('Error deleting conversation:', error);
    }
  },
};
