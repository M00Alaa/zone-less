import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../shared/icon';
import { PROFILE, SITE } from '../data/profile';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <footer class="site-footer">
      <div class="container site-footer__grid">
        <div>
          <p class="site-footer__title">Let’s build something that ships.</p>
          <p class="muted">
            Open to remote roles with teams anywhere. {{ p.location }} ({{ p.timezone }}).
          </p>
          <div class="site-footer__cta">
            <a routerLink="/contact" class="btn btn--primary">Get in touch <app-icon name="arrow" /></a>
            <a class="btn btn--ghost" [href]="cv" download><app-icon name="download" /> Download CV</a>
          </div>
        </div>
        <ul class="site-footer__links" aria-label="Elsewhere">
          <li><a [href]="'mailto:' + p.email"><app-icon name="mail" /> {{ p.email }}</a></li>
          <li><a [href]="p.links.linkedin" target="_blank" rel="noopener"><app-icon name="linkedin" /> LinkedIn</a></li>
          <li><a [href]="p.links.github" target="_blank" rel="noopener"><app-icon name="github" /> GitHub</a></li>
          <li><a [href]="p.links.x" target="_blank" rel="noopener"><app-icon name="x" /> {{ p.links.xHandle }}</a></li>
        </ul>
      </div>
      <div class="container site-footer__base">
        <p>© {{ year }} {{ p.name }}</p>
        <p class="mono">
          Built with Angular 22 · <span class="accent">zoneless</span> · signals · prerendered SSR
        </p>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly p = PROFILE;
  protected readonly cv = SITE.cvPath;
  protected readonly year = new Date().getFullYear();
}
