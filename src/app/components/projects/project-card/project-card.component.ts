import { Component, EventEmitter, Input, Output } from '@angular/core';
import type { Project } from '../../../models/portfolio.model';
import { SpotlightDirective } from '../../../shared/directives/spotlight.directive';

/** One project tile: summary, links and preview image. */
@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [SpotlightDirective],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.css'
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;
  /** Puts the image on the left in wide featured cards. */
  @Input() flip = false;
  @Output() view = new EventEmitter<Project>();

  get screenCount(): number {
    return this.project.applications?.reduce((n, app) => n + app.images.length, 0) ?? 0;
  }

  open(trigger: HTMLButtonElement): void {
    trigger.focus({ preventScroll: true }); // Safari does not focus on click; the popup returns focus here
    this.view.emit(this.project);
  }
}
