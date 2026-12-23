import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILLS,
  WORK_HISTORY,
} from '../data/portfolio-data';

@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.css',
})
export class ResumeComponent {
  profile = PROFILE;
  achievements = ACHIEVEMENTS;
  skills = Object.entries(SKILLS).map(([label, items]) => ({ label, items: items.join(', ') }));

  contacts = [
    { text: PROFILE.email, url: `mailto:${PROFILE.email}` },
    { text: this.shortUrl(PROFILE.github), url: PROFILE.github },
    { text: this.shortUrl(PROFILE.facebook), url: PROFILE.facebook },
  ];

  // Each project is paired with its experience entry (matched on the first word of the name),
  // so the same work is not listed twice.
  projects = PROJECTS.map(project => {
    const entry = EXPERIENCE.find(item => item.org.split(' ')[0] === project.name.split(' ')[0]);
    const links = [
      ...(project.link ? [{ label: 'Live', url: project.link }] : []),
      ...(project.repo ? [{ label: 'Code', url: project.repo }] : []),
      ...(project.links ?? []),
    ];
    return {
      name: project.name,
      role: project.role,
      year: project.year,
      description: project.description,
      bullets: entry?.bullets ?? project.contributions ?? [],
      tech: project.tech.map(item => item.name).join(', '),
      links: links.map(link => ({ ...link, text: this.shortUrl(link.url) })),
    };
  });

  // Newest first.
  otherWork = [...WORK_HISTORY]
    .reverse()
    .map(job => ({ ...job, period: job.period.replace(/\s*\(.*\)$/, '').replace(' to ', ' – ') }));

  // Elementary and junior high are left off a professional resume.
  education = EDUCATION.filter(item => item.level === 'College' || item.level === 'Senior High School');

  print(): void {
    window.print();
  }

  private shortUrl(url: string): string {
    return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  }
}
