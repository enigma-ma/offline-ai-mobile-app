import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Model {
  id: string; // e.g., 'Llama-3-8B-Instruct-q4f32'
  name: string; // e.g., 'Llama 3 8B Instruct q4f32'
  size: string; // e.g., '4.2 GB'
  description: string; // A short description
  isDownloaded?: boolean;
}

const AVAILABLE_MODELS: Model[] = [
  {
    id: 'Llama-3-8B-Instruct-q4f32',
    name: 'Llama 3 8B Instruct q4f32',
    size: '4.2 GB',
    description: 'The most capable 8B model, ideal for mixed-use cases.',
  },
  {
    id: 'Phi-3-mini-4k-instruct-q4f32',
    name: 'Phi-3 Mini 4k Instruct q4f32',
    size: '2.1 GB',
    description: 'A powerful 3.8B model, great for on-device chat.',
  },
  {
    id: 'Gemma-2B-it-q4f32',
    name: 'Gemma 2B IT q4f32',
    size: '1.5 GB',
    description: 'Google\'s 2B model, optimized for conversation.',
  },
];

const SELECTED_MODEL_KEY = 'selected_model';

export class ModelService {
  static async getAvailableModels(): Promise<Model[]> {
    // In a real app, you might fetch this from a server
    // and check local storage to see which are downloaded.
    return AVAILABLE_MODELS.map(m => ({ ...m, isDownloaded: false }));
  }

  static async setSelectedModel(modelId: string): Promise<void> {
    await AsyncStorage.setItem(SELECTED_MODEL_KEY, modelId);
  }

  static async getSelectedModel(): Promise<string | null> {
    return await AsyncStorage.getItem(SELECTED_MODEL_KEY);
  }
}
