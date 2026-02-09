import { createGenerator, Llama2Prompt, } from 'react-native-transformers';
import { Message } from './InferenceService';

export { Message };

const getSystemPrompt = (messages: Message[]): string => {
    let prompt = "";
    for (let i = 0; i < messages.length - 1; i++) {
        const message = messages[i];
        prompt += message.role === 'user' ? `[INST] ${message.content} [/INST]\n` : `${message.content}\n`;
    }
    const lastMessage = messages[messages.length - 1];
    if (lastMessage.role === 'user') {
        prompt += `[INST] ${lastMessage.content} [/INST]\n`;
    }
    return prompt;
};

export class InferenceService {
    static async runInference(model: string, messages: Message[], onToken: (token: string) => void): Promise<void> {
        try {
            const generator = await createGenerator({
                model: `asset://models/${model}`,
                threads: 4,
            });

            const prompt = getSystemPrompt(messages);
            const result = await generator.generate(prompt, {
                max_length: 2048,
                temperature: 0.7,
                on_token: onToken,
            });

        } catch (error) {
            console.error('Error running inference:', error);
            onToken("Sorry, I encountered an error. Please try again.");
        }
    }
}
