
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, ElementRef, OnInit, OnDestroy, ViewChild, HostListener, inject } from '@angular/core';
import { ChatMessage, MAX_MESSAGE_LENGTH, SEND_COOLDOWN_MS } from '../../models/chat.model';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.css'
})
export class ChatbotComponent implements OnInit, OnDestroy {

  private readonly chat = inject(ChatService);
  readonly maxLength = MAX_MESSAGE_LENGTH;

  @ViewChild('body') private body?: ElementRef<HTMLElement>;

  isOpen = false;
  isLoading = false;
  coolingDown = false;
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
      content: "Hi! I'm Lourd Zion, Jobert's portfolio assistant. I can help you explore his background, technical skills, projects, and experience. What would you like to know?"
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

        this.showGreeting = window.scrollY < 200;
      }
    }, 4000);
  }

  ngOnDestroy(): void {
    if (this.greetingInterval) {
      clearInterval(this.greetingInterval);
    }
  }

  // The bubble is a first-screen hint; further down it would cover content.
  @HostListener('window:scroll')
  onScroll(): void {
    this.showGreeting = window.scrollY < 200;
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

  // Send Message
  async sendMessage(): Promise<void> {
    const question = this.userInput.trim();

    if (!question || this.isLoading || this.coolingDown) {
      return;
    }

    this.messages.push({
      role: 'user',
      content: question
    });

    this.userInput = '';
    this.isLoading = true;
    this.scrollToLatest();

    this.coolingDown = true;
    setTimeout(() => (this.coolingDown = false), SEND_COOLDOWN_MS);

    this.messages.push(await this.chat.reply(question));
    this.isLoading = false;
    this.scrollToLatest();
  }

  private scrollToLatest(): void {
    // Wait for the new bubble to render.
    setTimeout(() => {
      const element = this.body?.nativeElement;
      const bubbles = element?.querySelectorAll('.message-row');
      bubbles?.[bubbles.length - 1]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }
}
