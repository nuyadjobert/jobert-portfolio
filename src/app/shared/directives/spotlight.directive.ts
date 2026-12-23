import { Directive, ElementRef, HostListener, Input, inject } from '@angular/core';
import { allowsPointerEffects } from './pointer';

/** A light that follows the pointer across a card; [tilt]="true" adds a 3D tilt. */
@Directive({
  selector: '[appSpotlight]',
  standalone: true,
  host: { class: 'spotlight' },
})
export class SpotlightDirective {
  @Input() tilt = false;

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly enabled = allowsPointerEffects();

  @HostListener('pointermove', ['$event'])
  onMove(event: PointerEvent): void {
    if (!this.enabled) return;
    const box = this.el.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    this.el.style.setProperty('--spot-x', `${x * 100}%`);
    this.el.style.setProperty('--spot-y', `${y * 100}%`);
    if (this.tilt) {
      this.el.style.setProperty('--tilt-x', `${(0.5 - y) * 4}deg`);
      this.el.style.setProperty('--tilt-y', `${(x - 0.5) * 4}deg`);
    }
  }

  @HostListener('pointerleave')
  onLeave(): void {
    this.el.style.removeProperty('--tilt-x');
    this.el.style.removeProperty('--tilt-y');
  }
}
