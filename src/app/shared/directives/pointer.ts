/** True only for mouse-like pointers on devices that allow motion. */
export function allowsPointerEffects(): boolean {
  return (
    matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
