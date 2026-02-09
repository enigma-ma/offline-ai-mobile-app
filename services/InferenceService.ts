export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export class InferenceService {
  /**
   * Mocks running inference on the device.
   * In a real implementation, this would involve a local inference engine.
   * @param model The model to use (ignored in mock).
   * @param messages The message history.
   * @returns A promise that resolves to the AI's response message.
   */
  static async runInference(model: string, messages: Message[]): Promise<Message> {
    console.log(`Running mock inference with model: ${model}`);

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1500));

    const lastUserMessage = messages[messages.length - 1]?.content.toLowerCase() || "";

    let responseContent = "This is a mock response from the offline inference service. In a real app, I would be processing your request on the device.";

    if (lastUserMessage.includes("hello")) {
        responseContent = "Hello there! This is a mock response.";
    } else if (lastUserMessage.includes("how are you")) {
        responseContent = "I am a mock service, so I have no feelings, but thanks for asking!";
    }

    const aiResponse: Message = {
      role: 'assistant',
      content: responseContent,
    };

    return aiResponse;
  }
}
