
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, OnInit, OnDestroy } from '@angular/core';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.css'
})
export class ChatbotComponent implements OnInit, OnDestroy {

  isOpen = false;
  isLoading = false;
  userInput = '';

  // Lourd Zion Speech Bubble
  showGreeting = true;
  currentGreeting = 0;

  greetings: string[] = [
    'Hi there! 👋',
    "Need help exploring Jobert's portfolio?",
    'Ask me about his projects!',
    "I'm Lourd Zion. Let's talk!"
  ];

  // Chat Messages
  messages: ChatMessage[] = [
    {
      role: 'assistant',
      content: "Hi! I'm Lourd Zion, Jobert's AI assistant. I can help you explore his background, technical skills, projects, and experience. What would you like to know?"
    }
  ];

  // Suggested Questions
  suggestedQuestions: string[] = [
    'Tell me about Jobert.',
    'What are his technical skills?',
    'What projects has he developed?',
    'What is his experience with Angular?'
  ];

  // Greeting Timer
  private greetingInterval?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.greetingInterval = setInterval(() => {
      if (!this.isOpen) {
        this.currentGreeting =
          (this.currentGreeting + 1) % this.greetings.length;

        this.showGreeting = true;
      }
    }, 4000);
  }

  ngOnDestroy(): void {
    if (this.greetingInterval) {
      clearInterval(this.greetingInterval);
    }
  }

  // Open and Close Chat
  toggleChat(): void {
    this.isOpen = !this.isOpen;

    if (this.isOpen) {
      this.showGreeting = false;
    }
  }

  // Use Suggested Question
  useSuggestion(question: string): void {
    this.userInput = question;
    void this.sendMessage();
  }

  // Send Message to AI
  async sendMessage(): Promise<void> {
    const question = this.userInput.trim();

    if (!question || this.isLoading) {
      return;
    }

    this.messages.push({
      role: 'user',
      content: question
    });

    this.userInput = '';
    this.isLoading = true;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: question })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to get a response.');
      }

      this.messages.push({
        role: 'assistant',
        content: data.answer || 'Sorry, I could not generate a response.'
      });

    } catch (error) {
      console.error('Chatbot error:', error);

      this.messages.push({
        role: 'assistant',
        content: 'Sorry, I could not connect to the AI assistant. Please try again later.'
      });

    } finally {
      this.isLoading = false;
    }
  }
}
