import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { Icon } from '../shared/icon';
import { SITE } from '../data/profile';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, Icon],
  template: `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header" [class.is-open]="open()">
      <div class="container site-header__bar">
        <a routerLink="/" class="logo" aria-label="Mohamed Alaa — home">
          <span class="logo__prompt" aria-hidden="true">~/</span><span class="logo__name">mohamed-alaa</span><span class="logo__caret" aria-hidden="true"></span>
        </a>

        <button
          type="button"
          class="menu-btn"
          [attr.aria-expanded]="open()"
          aria-controls="site-nav"
          (click)="open.set(!open())"
        >
          <app-icon [name]="open() ? 'close' : 'menu'" [size]="22" />
          <span class="sr-only">{{ open() ? 'Close menu' : 'Open menu' }}</span>
        </button>

        <nav id="site-nav" class="site-nav" aria-label="Main">
          <ul>
            @for (item of nav; track item.path; let i = $index) {
              <li>
                <a [routerLink]="item.path" routerLinkActive="is-active" ariaCurrentWhenActive="page">
                  <span class="site-nav__idx" aria-hidden="true">0{{ i + 1 }}</span>{{ item.label }}
                </a>
              </li>
            }
          </ul>
          <a class="btn btn--sm btn--ghost site-nav__cv" [href]="cv" download>
            <app-icon name="download" [size]="16" /> CV
          </a>
        </nav>
      </div>
    </header>
  `,
})
export class Header {
  protected readonly open = signal(false);
  protected readonly cv = SITE.cvPath;
  protected readonly nav = [
    { path: '/work', label: 'Work' },
    { path: '/experience', label: 'Experience' },
    { path: '/skills', label: 'Skills' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ] as const;

  constructor() {
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.open.set(false));
  }
}
