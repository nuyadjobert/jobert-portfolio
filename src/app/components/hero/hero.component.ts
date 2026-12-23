import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ACHIEVEMENTS, PROFILE, PROJECTS } from '../../data/portfolio-data';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';

const TYPE_MS = 70;
const DELETE_MS = 45;
const HOLD_MS = 2000;
const NEXT_MS = 500;

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, MagneticDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent implements OnInit, OnDestroy {
  readonly profile = PROFILE;

  readonly roles = [
    'Full-Stack Developer',
    'Web Developer',
    'App Developer',
    'UI/UX Designer',
  ];

  readonly stack = [
    { name: 'Angular', icon: 'devicon-angular-plain' },
    { name: 'React', icon: 'devicon-react-original colored' },
    { name: 'Laravel', icon: 'devicon-laravel-original colored' },
    { name: 'Rust', icon: 'devicon-rust-original' },
    { name: 'Flutter', icon: 'devicon-flutter-plain colored' },
  ];

  /** Quick facts, all read from the portfolio data so they stay true. */
  readonly facts = [
    { value: `${PROJECTS.length}`, label: 'Featured projects' },
    { value: 'Web + Mobile', label: 'Apps I design and build' },
    // achievement reads like "Title — School, Month Day, Year"
    { value: ACHIEVEMENTS[0].match(/\d{4}$/)?.[0] ?? '', label: ACHIEVEMENTS[0].split(' — ')[0] },
  ];

  /** Headline split into letters; `order` drives the stagger across both lines. */
  readonly titleLines = this.splitLines(['app/web', 'Developer']);

  currentRole = '';

  private roleIndex = 0;
  private deleting = false;
  private timer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.currentRole = this.roles[0];
      return;
    }
    this.tick();
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }

  /** One typewriter step: add or remove a letter, then schedule the next. */
  private tick(): void {
    const role = this.roles[this.roleIndex];
    this.currentRole = role.slice(0, this.currentRole.length + (this.deleting ? -1 : 1));

    let delay = this.deleting ? DELETE_MS : TYPE_MS;

    if (!this.deleting && this.currentRole === role) {
      this.deleting = true;
      delay = HOLD_MS;
    } else if (this.deleting && !this.currentRole) {
      this.deleting = false;
      this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      delay = NEXT_MS;
    }

    this.timer = setTimeout(() => this.tick(), delay);
  }

  private splitLines(lines: string[]) {
    let order = 0;
    return lines.map((text) => ({
      text,
      chars: Array.from(text, (char) => ({ char, order: order++ })),
    }));
  }
}
