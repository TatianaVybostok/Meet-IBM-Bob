// Mutable scene state shared between the scroll orchestrator (GSAP) and the 3D scene (R3F).
// Kept outside React state so scroll updates never trigger re-renders.

export const sceneState = {
  /** Overall page progress 0..1 */
  progress: 0,
  /** Index of the active chapter, -1 while in the hero */
  active: -1,
  /** Accent hex of the active chapter */
  accent: '#3a86ff',
  /** Hero zoom progress 0..1 */
  hero: 0,
};

export const nav = {
  scrollTo: (_target: string | number) => {},
};
