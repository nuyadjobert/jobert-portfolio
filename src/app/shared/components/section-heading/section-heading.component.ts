import { Component, Input } from '@angular/core';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

/** The "01 — Journey ———" line at the top of each section. */
@Component({
  selector: 'app-section-heading',
  standalone: true,
  imports: [ScrollRevealDirective],
  template: `
    <div class="flex items-center gap-4 mb-8 scroll-reveal-left" appScrollReveal>
      <span class="section-kicker">{{ index }} — {{ label }}</span>
      <div class="gold-rule flex-1"></div>
    </div>
  `,
})
export class SectionHeadingComponent {
  @Input({ required: true }) index!: string;
  @Input({ required: true }) label!: string;
}
