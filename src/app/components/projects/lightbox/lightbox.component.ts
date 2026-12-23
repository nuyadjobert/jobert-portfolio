import { AfterViewInit, Component, ElementRef, EventEmitter, HostListener, Input, OnDestroy, Output, ViewChild } from '@angular/core';

/** Full-screen view of one screenshot, with arrow keys, buttons and swipe. */
@Component({
  selector: 'app-lightbox',
  standalone: true,
  templateUrl: './lightbox.component.html',
  styleUrl: './lightbox.component.css'
})
export class LightboxComponent implements AfterViewInit, OnDestroy {
  @Input({ required: true }) images: string[] = [];
  @Input() label = 'Image';
  @Input() index = 0;
  /** Emits the image that was in view, so the caller can stay on it. */
  @Output() closed = new EventEmitter<number>();

  @ViewChild('dialog', { static: true }) private dialog!: ElementRef<HTMLDialogElement>;

  private opener: HTMLElement | null = null;
  private touchX: number | null = null;

  ngAfterViewInit(): void {
    this.opener = document.activeElement as HTMLElement | null;
    this.dialog.nativeElement.showModal();
  }

  ngOnDestroy(): void {
    this.dialog.nativeElement.close();
    this.opener?.focus({ preventScroll: true });
  }

  close(): void {
    this.closed.emit(this.index);
  }

  onCancel(event: Event): void {
    event.preventDefault();
    this.close();
  }

  /** Anything but the picture or a button counts as the backdrop. */
  onClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (target.closest('button')) return;
    if (target instanceof HTMLImageElement && this.onPicture(target, event)) return;
    this.close();
  }

  /** The <img> box is letterboxed by object-fit, so test against the drawn picture. */
  private onPicture(img: HTMLImageElement, { clientX, clientY }: MouseEvent): boolean {
    const box = img.getBoundingClientRect();
    const scale = Math.min(box.width / img.naturalWidth, box.height / img.naturalHeight);
    return Math.abs(clientX - (box.left + box.width / 2)) <= (img.naturalWidth * scale) / 2
      && Math.abs(clientY - (box.top + box.height / 2)) <= (img.naturalHeight * scale) / 2;
  }

  step(by: number): void {
    this.index = (this.index + by + this.images.length) % this.images.length;
  }

  @HostListener('keydown.arrowleft')
  previous(): void {
    this.step(-1);
  }

  @HostListener('keydown.arrowright')
  next(): void {
    this.step(1);
  }

  onTouchStart(event: TouchEvent): void {
    this.touchX = event.touches.length === 1 ? event.touches[0].clientX : null;
  }

  onTouchEnd(event: TouchEvent): void {
    if (this.touchX === null) return;
    const moved = event.changedTouches[0].clientX - this.touchX;
    this.touchX = null;
    if (Math.abs(moved) > 50) this.step(moved < 0 ? 1 : -1);
  }
}
