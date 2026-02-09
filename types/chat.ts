export type Message = {
  id: string;
  text: string;
  timestamp: number;
  sender: 'user' | 'ai';
};
