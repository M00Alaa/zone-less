import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { Icon } from '../shared/icon';
import { SeoService } from '../core/seo.service';

@Component({
  selector: 'app-not-found',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <section class="container page-head not-found">
      <p class="mono accent">error NG404: route not found</p>
      <h1 class="page-title">This page compiled to nothing.</h1>
      <p class="section__lead">The link may be old. Everything that matters is one click away.</p>
      <div class="hero__cta">
        <a routerLink="/" class="btn btn--primary"><app-icon name="back" /> Home</a>
        <a routerLink="/work" class="btn btn--ghost">View work</a>
      </div>
    </section>
  `,
})
export class NotFoundPage {
  constructor() {
    inject(SeoService).set({ title: 'Page not found', description: 'This page does not exist.', path: '/404' });
    inject(Meta).updateTag({ name: 'robots', content: 'noindex' });
  }
}
