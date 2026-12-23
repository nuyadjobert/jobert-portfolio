import { Injectable } from '@angular/core';
import { ChatMessage } from '../models/chat.model';

const OFFLINE = 'Sorry, I could not connect to the assistant. Please try again later.';

@Injectable({ providedIn: 'root' })
export class ChatService {
  /** Never throws: problems come back as a message. */
  async reply(message: string): Promise<ChatMessage> {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      const data = await response.json();
      if (response.ok && data.answer) return { role: 'assistant', content: data.answer };
      return { role: 'assistant', content: data.message || OFFLINE };
    } catch (error) {
      console.error('Chatbot error:', error);
      return { role: 'assistant', content: OFFLINE };
    }
  }
}
