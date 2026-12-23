import { Component, EventEmitter, Input, Output } from '@angular/core';
import type { ProjectApplication } from '../../../../models/portfolio.model';
import { CarouselVariant, ImageCarouselComponent } from '../../image-carousel/image-carousel.component';
import { LightboxComponent } from '../../lightbox/lightbox.component';

/** A project's screenshots, one application at a time. */
@Component({
  selector: 'app-case-screens',
  standalone: true,
  imports: [ImageCarouselComponent, LightboxComponent],
  templateUrl: './case-screens.component.html',
  styleUrl: './case-screens.component.css'
})
export class CaseScreensComponent {
  @Input({ required: true }) applications: ProjectApplication[] = [];
  @Output() lightboxOpen = new EventEmitter<boolean>();

  selected = 0;
  /** Screenshot shown full screen, or null when the lightbox is shut. */
  enlarged: number | null = null;

  variantOf(app: ProjectApplication): CarouselVariant {
    return /android|ios|mobile/i.test(app.name) ? 'phone' : 'web';
  }

  enlarge(index: number): void {
    this.enlarged = index;
    this.lightboxOpen.emit(true);
  }

  shut(index: number, deck: ImageCarouselComponent): void {
    if (this.enlarged === null) return;
    this.enlarged = null;
    this.lightboxOpen.emit(false);
    deck.goTo(index);
  }
}
