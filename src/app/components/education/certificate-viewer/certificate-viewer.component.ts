import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnDestroy, Output, ViewChild } from '@angular/core';

/** Full-size certificate in a modal dialog. Locks page scroll while it exists. */
@Component({
  selector: 'app-certificate-viewer',
  standalone: true,
  templateUrl: './certificate-viewer.component.html',
  styleUrl: './certificate-viewer.component.css',
})
export class CertificateViewerComponent implements AfterViewInit, OnDestroy {
  @Input({ required: true }) src!: string;
  @Input({ required: true }) alt!: string;
  @Input({ required: true }) heading!: string;
  @Output() closed = new EventEmitter<void>();

  @ViewChild('dialog', { static: true }) private dialog!: ElementRef<HTMLDialogElement>;

  private opener: HTMLElement | null = null;

  ngAfterViewInit(): void {
    this.opener = document.activeElement as HTMLElement | null;
    this.dialog.nativeElement.showModal();
    this.lockScroll(true);
  }

  ngOnDestroy(): void {
    this.dialog.nativeElement.close();
    this.lockScroll(false);
    this.opener?.focus({ preventScroll: true });
  }

  /** The frame fills the dialog, so a click on the dialog itself is the backdrop. */
  onClick(event: MouseEvent): void {
    if (event.target === this.dialog.nativeElement) this.closed.emit();
  }

  /** Escape key. */
  onCancel(event: Event): void {
    event.preventDefault();
    this.closed.emit();
  }

  private lockScroll(locked: boolean): void {
    // <html> has its own overflow-x, so locking <body> alone would not stop the page.
    for (const el of [document.documentElement, document.body]) {
      el.style.overflow = locked ? 'hidden' : '';
    }
  }
}
