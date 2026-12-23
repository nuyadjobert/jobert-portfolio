import { Component } from '@angular/core';
import { HOW_I_WORK, JOURNEY } from '../../data/portfolio-data';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [SectionHeadingComponent, ScrollRevealDirective],
  templateUrl: './about.component.html',
  styleUrls: ['../../shared/styles/reveal-up.css', './about.component.css'],
})
export class AboutComponent {
  readonly journey = JOURNEY;
  readonly process = HOW_I_WORK;
}
