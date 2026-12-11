/**
 * Contrato entre el host del hero (WP2, hero.component) y un concepto de hero (WP4).
 * PLAN §2.4. Archivo congelado: cambiarlo solo por la vía "WP0 follow-up".
 *
 * Un concepto vive en /assets/hero/<id>/ (carpeta versionada) y exporta un HeroModule
 * desde `entry`. El host lo importa solo en el navegador; en el servidor y sin JS se ve el póster.
 */
export type AppLang = 'es' | 'en';
export type HeroMode = 'full' | 'still';
export interface HeroImage { src: string; width: number; height: number; }
export interface HeroConcept {
  id: string;            // versioned folder under /assets/hero/, e.g. '6-3d-v1'
  entry: string;         // ES module inside that folder, e.g. 'hero.js'
  css?: string;          // optional stylesheet in the same folder
  needsWebGL2: boolean;
  views: number;         // number of module buttons; labels come from pxHero.modules
  frame: { desktop: [number, number]; mobile: [number, number] }; // aspect ratios; mobile = ≤699px (HERO_FRAME_MOBILE_MAX in hero.component.ts)
  posters: Record<AppLang, { desktop: HeroImage; mobile: HeroImage }>;
}
export interface HeroMountOptions {
  lang: AppLang;
  mode: HeroMode;        // 'still' = no animation loop and no three.js download
  basePath: string;      // '/assets/hero/<id>/'
  onView(index: number, byUser: boolean): void;
  onReady(): void;       // first live frame painted: the host fades the poster out
  onFail(reason: string): void; // the host keeps the poster
}
export interface HeroController {
  goTo(index: number): void;
  pause(): void;
  resume(): void;
  dispose(): void;       // cancel rAF, timers and listeners; WebGL: renderer.dispose() + forceContextLoss()
}
export interface HeroModule {
  mount(root: HTMLElement, opts: HeroMountOptions): HeroController | Promise<HeroController>;
}
