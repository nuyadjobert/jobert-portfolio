import { Component } from '@angular/core';
import { EDUCATION, ACHIEVEMENTS, EXPERIENCE, AWARD_IMAGE } from '../../data/portfolio-data';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { SpotlightDirective } from '../../shared/directives/spotlight.directive';
import { CertificateViewerComponent } from './certificate-viewer/certificate-viewer.component';

/** Splits "Name · kind" / "Title — issuer" strings from the data file. */
function splitOnce(text: string, separator: string): [string, string] {
  const [head, ...rest] = text.split(separator);
  return [head, rest.join(separator)];
}

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [SectionHeadingComponent, ScrollRevealDirective, SpotlightDirective, CertificateViewerComponent],
  templateUrl: './education.component.html',
  styleUrls: ['../../shared/styles/reveal-up.css', './education.component.css'],
})
export class EducationComponent {
  /** The project is what tells the jobs apart, so it leads. */
  readonly jobs = EXPERIENCE.map((job) => {
    const [name, kind] = splitOnce(job.org, ' · ');
    return { ...job, name, kind };
  });

  readonly awards = ACHIEVEMENTS.map((text) => {
    const [title, issuer] = splitOnce(text, ' — ');
    return { title, issuer };
  });

  readonly college = EDUCATION[0];
  readonly earlier = EDUCATION.slice(1).reverse();
  readonly awardImage = AWARD_IMAGE;
  readonly certificateAlt = `Certificate of Recognition: ${ACHIEVEMENTS[0] ?? ''}`;

  showCertificate = true;
  viewing = false;
}
