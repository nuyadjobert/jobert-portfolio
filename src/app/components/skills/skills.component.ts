import { Component } from '@angular/core';
import { SKILLS } from '../../data/portfolio-data';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { SpotlightDirective } from '../../shared/directives/spotlight.directive';

interface Skill {
  name: string;
  /** Devicon class, when the skill has a logo. */
  icon?: string;
  /** Skills without a logo: a short text badge or the MVC diagram. */
  badge?: string;
  diagram?: boolean;
  /** Logo colour shown on hover. Without one the accent gold is used. */
  brand?: string;
}

const ICONS: Record<string, string> = {
  TypeScript: 'devicon-typescript-plain',
  JavaScript: 'devicon-javascript-plain',
  HTML: 'devicon-html5-plain',
  CSS: 'devicon-css3-plain',
  Dart: 'devicon-dart-plain',
  Kotlin: 'devicon-kotlin-plain',
  Java: 'devicon-java-plain',
  PHP: 'devicon-php-plain',
  Rust: 'devicon-rust-original',
  React: 'devicon-react-original',
  Angular: 'devicon-angularjs-plain',
  Flutter: 'devicon-flutter-plain',
  'Tailwind CSS': 'devicon-tailwindcss-original',
  Bootstrap: 'devicon-bootstrap-plain',
  Laravel: 'devicon-laravel-original',
  MySQL: 'devicon-mysql-plain',
  PostgreSQL: 'devicon-postgresql-plain',
  'VS Code': 'devicon-vscode-plain',
  'Android Studio': 'devicon-androidstudio-plain',
  GitHub: 'devicon-github-original',
  Figma: 'devicon-figma-plain',
};

/** Logo colours. CSS blends them toward the text colour so they read in both themes. */
const BRANDS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f7df1e',
  HTML: '#e34f26',
  CSS: '#1572b6',
  Dart: '#0175c2',
  Kotlin: '#7f52ff',
  Java: '#ea2d2e',
  PHP: '#777bb4',
  Rust: '#ce6a35',
  React: '#61dafb',
  Angular: '#dd0031',
  Flutter: '#47c5fb',
  'Tailwind CSS': '#06b6d4',
  Bootstrap: '#7952b3',
  Laravel: '#ff2d20',
  MySQL: '#4479a1',
  PostgreSQL: '#4169e1',
  'VS Code': '#007acc',
  'Android Studio': '#3ddc84',
  GitHub: 'rgb(var(--color-cream))',
  Figma: '#f24e1e',
};

/** One line under each category title. */
const NOTES: Record<string, string> = {
  Languages: 'What I write, from page markup to app code.',
  Frontend: 'Interfaces for the web and for mobile.',
  Backend: 'Server logic, data, and how it is organised.',
  Tools: 'Where I design, code, and keep versions.',
};

/** Most tiles per row on phones, tablets / small laptops, and wide screens. */
const MAX_PER_ROW = { narrow: 3, medium: 5, wide: 9 };

/**
 * For each of `count` tiles, how many tiles share its row. Rows differ by at
 * most one tile and each row fills the full width, so nothing is left orphaned.
 */
function rowSizes(count: number, max: number): number[] {
  const rows = Math.ceil(count / max);
  return Array.from({ length: rows }, (_, row) => {
    const size = Math.floor(count / rows) + (row < count % rows ? 1 : 0);
    return Array<number>(size).fill(size);
  }).flat();
}

function toSkill(name: string): Skill {
  if (name === 'REST API') return { name, badge: 'API' };
  if (name === 'MVC Architecture') return { name, diagram: true };
  return { name, icon: ICONS[name] ?? 'devicon-code-plain', brand: BRANDS[name] };
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [SectionHeadingComponent, ScrollRevealDirective, SpotlightDirective],
  templateUrl: './skills.component.html',
  styleUrls: ['../../shared/styles/reveal-up.css', './skills.component.css'],
})
export class SkillsComponent {
  readonly groups = Object.entries(SKILLS).map(([title, names]) => {
    const narrow = rowSizes(names.length, MAX_PER_ROW.narrow);
    const medium = rowSizes(names.length, MAX_PER_ROW.medium);
    const wide = rowSizes(names.length, MAX_PER_ROW.wide);

    return {
      title,
      note: NOTES[title],
      skills: names.map((name, i) => ({
        ...toSkill(name),
        perRow: { narrow: narrow[i], medium: medium[i], wide: wide[i] },
      })),
    };
  });
}
