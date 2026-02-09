export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

/**
 * A map of keywords to mock responses to simulate a real conversation.
 */
const mockResponses: { [key: string]: string } = {
  "default": "This is a mock response. In a real app, a local LLM would generate this text based on the loaded model.",
  "hello": "Hi there! How can I, as a locally-run AI model, help you today?",
  "how are you": "I am a set of instructions running on your device, so I don't have feelings, but I'm operating at full capacity!",
  "offline": "Yes, I am running completely offline. Your data never leaves your device, ensuring total privacy.",
  "privacy": "Your privacy is guaranteed. All conversations are processed locally on this phone.",
  "what can you do": "I can answer your questions and engage in conversation, all without an internet connection. My capabilities depend on the specific LLM file loaded."
};

/**
 * Finds a suitable response from the mock response map.
 * @param message The user's message content.
 * @returns A string with a mock response.
 */
function getMockResponse(message: string): string {
  const lowerCaseMessage = message.toLowerCase();
  for (const key in mockResponses) {
    if (lowerCaseMessage.includes(key)) {
      return mockResponses[key];
    }
  }
  return mockResponses["default"];
}

export class InferenceService {
  /**
   * Mocks running inference on the device with streaming.
   * This simulates a real local inference engine by streaming back a response word by word.
   * @param model The model to use (e.g., 'Llama-3-8B-Instruct-q4f32').
   * @param messages The message history.
   * @param onToken A callback function that receives each token (word) of the response.
   * @returns A promise that resolves when the entire response has been streamed.
   */
  static async runInference(model: string, messages: Message[], onToken: (token: string) => void): Promise<void> {
    console.log(`Running mock streaming inference with model: ${model}`);

    const lastUserMessage = messages[messages.length - 1]?.content || "";
    const responseContent = getMockResponse(lastUserMessage);
    const tokens = responseContent.split(' ');

    for (const token of tokens) {
      // Simulate the variable time it takes to generate a token.
      await new Promise(resolve => setTimeout(resolve, 50 + Math.random() * 100));
      onToken(token + ' ');
    }
  }
}
