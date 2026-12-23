import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../../data/portfolio-data';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

/** "https://github.com/name" -> "@name" */
const handle = (url: string) => '@' + url.replace(/\/+$/, '').split('/').pop();

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [NgTemplateOutlet, RouterLink, SectionHeadingComponent, ScrollRevealDirective],
  templateUrl: './contact.component.html',
  styleUrls: ['../../shared/styles/reveal-up.css', './contact.component.css'],
})
export class ContactComponent {
  readonly profile = PROFILE;
  readonly mailto = `mailto:${PROFILE.email}`;
  readonly links = [
    {
      label: 'GitHub',
      detail: handle(PROFILE.github),
      url: PROFILE.github,
      external: true,
      icon: 'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z',
    },
    {
      label: 'Facebook',
      detail: handle(PROFILE.facebook),
      url: PROFILE.facebook,
      external: true,
      icon: 'M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.19 2.24.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12z',
    },
    {
      label: 'Résumé',
      detail: 'View online',
      url: '/resume',
      external: false,
      icon: 'M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm7 2v5h5zM8 12v2h8v-2zm0 4v2h8v-2z',
    },
  ];
}
