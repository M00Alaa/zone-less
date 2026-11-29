import { RenderMode, ServerRoute } from '@angular/ssr';
import { CASE_STUDIES } from './data/profile';

// Everything is prerendered to static HTML at build time (outputMode: "static").
export const serverRoutes: ServerRoute[] = [
  {
    path: 'work/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => CASE_STUDIES.map((c) => ({ slug: c.slug })),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
