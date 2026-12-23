import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy, QueryList, ViewChildren, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ThemeService } from '../../services/theme.service';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, MagneticDirective],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  readonly themeService = inject(ThemeService);

  readonly links = [
    { id: '01', label: 'About', target: 'about' },
    { id: '02', label: 'Stack', target: 'skills' },
    { id: '03', label: 'Work', target: 'projects' },
    { id: '04', label: 'Path', target: 'education' },
    { id: '05', label: 'Contact', target: 'contact' },
  ];

  @ViewChildren('navLink') private navLinks!: QueryList<ElementRef<HTMLElement>>;

  open = false;
  scrolled = false;
  /** Section id currently being read; empty while in the hero. */
  active = '';
  /** Position of the sliding pill behind the active desktop link. */
  indicator = { x: 0, width: 0 };

  private initTimer?: ReturnType<typeof setTimeout>;

  ngAfterViewInit(): void {
    // Deferred so sibling sections exist and bindings are not changed mid-check.
    this.initTimer = setTimeout(() => this.onScroll());
    document.fonts?.ready.then(() => this.moveIndicator());
  }

  ngOnDestroy(): void {
    clearTimeout(this.initTimer);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled = window.scrollY > 16;
    const active = this.findActiveSection();
    if (active !== this.active) {
      this.active = active;
      this.moveIndicator();
    }
  }

  @HostListener('window:resize')
  moveIndicator(): void {
    const index = this.links.findIndex((link) => link.target === this.active);
    const el = this.navLinks?.get(index)?.nativeElement;
    this.indicator = el
      ? { x: el.offsetLeft, width: el.offsetWidth }
      : { x: this.indicator.x, width: 0 };
  }

  @HostListener('document:keydown.escape')
  close(): void {
    this.open = false;
  }

  toggle(): void {
    this.open = !this.open;
  }

  scrollTo(id: string, event: Event): void {
    event.preventDefault();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    this.close();
  }

  /** The last section whose top has passed the upper part of the screen. */
  private findActiveSection(): string {
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom && window.scrollY > 0) return this.links[this.links.length - 1].target;

    const line = window.innerHeight * 0.4;
    let active = '';
    for (const { target } of this.links) {
      const top = document.getElementById(target)?.getBoundingClientRect().top;
      if (top !== undefined && top <= line) active = target;
    }
    return active;
  }
}
