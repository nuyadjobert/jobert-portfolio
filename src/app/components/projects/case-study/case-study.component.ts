import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import type { Project, ProjectLink } from '../../../models/portfolio.model';
import { CaseScreensComponent } from './case-screens/case-screens.component';

interface Section {
  id: string;
  label: string;
}

/** Modal case study for one project. Locks page scroll while it exists. */
@Component({
  selector: 'app-case-study',
  standalone: true,
  imports: [CaseScreensComponent],
  templateUrl: './case-study.component.html',
  styleUrl: './case-study.component.css'
})
export class CaseStudyComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input({ required: true }) project!: Project;
  @Output() closed = new EventEmitter<void>();

  @ViewChild('dialog', { static: true }) private dialog!: ElementRef<HTMLDialogElement>;
  @ViewChild('scroller', { static: true }) private scroller!: ElementRef<HTMLElement>;
  @ViewChild('nav') private nav?: ElementRef<HTMLElement>;

  /** Only the sections this project has content for. */
  sections: Section[] = [];
  links: ProjectLink[] = [];
  current = '';

  private opener: HTMLElement | null = null;
  private lightboxOpen = false;

  ngOnInit(): void {
    const p = this.project;
    this.sections = [
      { id: 'screens', label: 'Screens', show: !!p.applications?.length },
      { id: 'overview', label: 'Overview', show: this.hasOverview },
      { id: 'features', label: 'Features', show: !!p.features?.length },
      { id: 'work', label: 'My work', show: !!(p.contributions?.length || p.challenges?.length) }
    ].filter(s => s.show);
    this.current = this.sections[0]?.id ?? '';

    this.links = [
      ...(p.link ? [{ label: 'Visit website', url: p.link }] : []),
      ...(p.apk ? [{ label: 'Download Android APK', url: p.apk }] : []),
      ...(p.repo ? [{ label: 'GitHub repository', url: p.repo }] : []),
      ...(p.links ?? [])
    ];
  }

  get hasOverview(): boolean {
    const p = this.project;
    return !!(p.background || p.problem || p.solution || p.objectives?.length || p.architecture);
  }

  ngAfterViewInit(): void {
    this.opener = document.activeElement as HTMLElement | null;
    this.dialog.nativeElement.showModal(); // traps focus and moves it to the close button
    this.lockScroll(true);
  }

  ngOnDestroy(): void {
    this.dialog.nativeElement.close();
    this.lockScroll(false);
    this.opener?.focus({ preventScroll: true });
  }

  close(): void {
    this.closed.emit();
  }

  /** Escape key. While a screenshot is enlarged, Escape belongs to the lightbox. */
  onCancel(event: Event): void {
    if (event.target !== this.dialog.nativeElement) return;
    event.preventDefault();
    if (!this.lightboxOpen) this.close();
  }

  onDialogClose(event: Event): void {
    if (event.target === this.dialog.nativeElement) this.close();
  }

  /** The panel fills the dialog, so a click on the dialog itself is the backdrop. */
  onClick(event: MouseEvent): void {
    if (event.target === this.dialog.nativeElement) this.close();
  }

  onLightbox(open: boolean): void {
    this.lightboxOpen = open;
  }

  jumpTo(id: string): void {
    const target = this.find(id);
    if (!target) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scroller = this.scroller.nativeElement;
    scroller.scrollTo({ top: this.topOf(target) - this.navHeight(), behavior: reduced ? 'auto' : 'smooth' });
  }

  /** Marks the last section whose heading has passed under the nav. */
  onScroll(): void {
    const { scrollTop, clientHeight, scrollHeight } = this.scroller.nativeElement;
    const line = scrollTop + this.navHeight() + 80;
    let current = this.sections[0]?.id ?? '';
    for (const { id } of this.sections) {
      const el = this.find(id);
      if (el && this.topOf(el) <= line) current = id;
    }
    if (scrollTop + clientHeight >= scrollHeight - 2) current = this.sections.at(-1)?.id ?? current;
    this.current = current;
  }

  private find(id: string): HTMLElement | null {
    return this.scroller.nativeElement.querySelector<HTMLElement>(`#case-${id}`);
  }

  /** Position inside the scroller, unaffected by the dialog's entrance transform. */
  private topOf(el: HTMLElement): number {
    return el.offsetTop;
  }

  private navHeight(): number {
    return this.nav?.nativeElement.offsetHeight ?? 0;
  }

  private lockScroll(locked: boolean): void {
    // <html> has its own overflow-x, so locking <body> alone would not stop the page.
    for (const el of [document.documentElement, document.body]) {
      el.style.overflow = locked ? 'hidden' : '';
    }
  }
}
