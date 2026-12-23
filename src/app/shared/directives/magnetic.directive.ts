import { Directive, ElementRef, HostListener, inject } from '@angular/core';
import { allowsPointerEffects } from './pointer';

/** The element leans a few pixels toward the pointer. */
@Directive({
  selector: '[appMagnetic]',
  standalone: true,
  host: { class: 'magnetic' },
})
export class MagneticDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly enabled = allowsPointerEffects();

  @HostListener('pointermove', ['$event'])
  onMove(event: PointerEvent): void {
    if (!this.enabled) return;
    const box = this.el.getBoundingClientRect();
    const x = event.clientX - (box.left + box.width / 2);
    const y = event.clientY - (box.top + box.height / 2);
    this.el.style.translate = `${x * 0.2}px ${y * 0.2}px`;
  }

  @HostListener('pointerleave')
  onLeave(): void {
    this.el.style.translate = '';
  }
}
