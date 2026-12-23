import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';

export type CarouselVariant = 'web' | 'phone';

/** Swipeable screenshot deck with arrows and dots. Works with any image list. */
@Component({
  selector: 'app-image-carousel',
  standalone: true,
  templateUrl: './image-carousel.component.html',
  styleUrl: './image-carousel.component.css'
})
export class ImageCarouselComponent {
  @Input({ required: true }) images: string[] = [];
  /** Used in the images' alt text and control labels. */
  @Input() label = 'Image';
  @Input() variant: CarouselVariant = 'web';

  /** A screenshot was chosen for a closer look. */
  @Output() expand = new EventEmitter<number>();

  @ViewChild('track', { static: true }) private track!: ElementRef<HTMLElement>;

  /** Index of the slide in view. */
  active = 0;

  onScroll(): void {
    const step = this.step();
    if (!step) return;
    const index = Math.round(this.track.nativeElement.scrollLeft / step);
    this.active = Math.min(Math.max(index, 0), this.images.length - 1);
  }

  goTo(index: number): void {
    const target = Math.min(Math.max(index, 0), this.images.length - 1);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.track.nativeElement.scrollTo({ left: target * this.step(), behavior: reduced ? 'auto' : 'smooth' });
  }

  private step(): number {
    const slides = this.track.nativeElement.children as HTMLCollectionOf<HTMLElement>;
    return slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : 0;
  }
}
