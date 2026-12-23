export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export const MAX_MESSAGE_LENGTH = 300;
/** Shortest gap between two messages from the chat window. */
export const SEND_COOLDOWN_MS = 2000;
