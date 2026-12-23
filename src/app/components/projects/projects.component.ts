import { Component } from '@angular/core';
import { PROJECTS } from '../../data/portfolio-data';
import type { Project } from '../../models/portfolio.model';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { CaseStudyComponent } from './case-study/case-study.component';
import { ProjectCardComponent } from './project-card/project-card.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [SectionHeadingComponent, ScrollRevealDirective, ProjectCardComponent, CaseStudyComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  readonly projects = PROJECTS;
  selectedProject: Project | null = null;
}
