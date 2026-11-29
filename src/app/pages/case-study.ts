import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Icon } from '../shared/icon';
import { Reveal } from '../shared/reveal';
import { Decrypt } from '../shared/decrypt';
import { SeoService } from '../core/seo.service';
import { CASE_STUDIES } from '../data/profile';

@Component({
  selector: 'app-case-study',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, Reveal, Decrypt],
  template: `
    @if (study(); as s) {
      <article>
        <header class="container page-head case-head">
          <a routerLink="/work" class="back-link"><app-icon name="back" [size]="16" /> All work</a>
          <p class="eyebrow">{{ s.kicker }}</p>
          <h1 class="page-title page-title--xl"><span appDecrypt [appDecrypt]="500">{{ s.name }}</span></h1>
          <p class="section__lead case-head__intro">{{ s.intro }}</p>
          <dl class="facts">
            @for (f of s.facts; track f.label) {
              <div><dt>{{ f.label }}</dt><dd>{{ f.value }}</dd></div>
            }
          </dl>
          <div class="hero__cta">
            @if (s.live) {
              <a class="btn btn--primary" [href]="s.live.href" target="_blank" rel="noopener">
                Visit {{ s.live.label }} <app-icon name="external" [size]="16" />
              </a>
            }
            @if (s.privacyNote) {
              <p class="note"><app-icon name="lock" [size]="16" /> {{ s.privacyNote }}</p>
            }
          </div>
        </header>

        <section class="container section section--tight case-body">
          <div class="case-body__col" appReveal>
            <h2 class="h3">The context</h2>
            <p>{{ s.context }}</p>
          </div>
          <div class="case-body__col" appReveal>
            <h2 class="h3">What I built</h2>
            <ul class="ticks">
              @for (b of s.built; track b) { <li>{{ b }}</li> }
            </ul>
          </div>
          <div class="case-body__col" appReveal>
            <h2 class="h3">How I built it</h2>
            <ul class="ticks">
              @for (b of s.engineering; track b) { <li>{{ b }}</li> }
            </ul>
          </div>
          <div class="case-body__col" appReveal>
            <h2 class="h3">Stack</h2>
            <ul class="tags tags--lg">
              @for (t of s.stack; track t) { <li>{{ t }}</li> }
            </ul>
            @for (l of s.extraLinks ?? []; track l.href) {
              <p><a class="link-arrow" [href]="l.href" target="_blank" rel="noopener">{{ l.label }} <app-icon name="external" [size]="16" /></a></p>
            }
          </div>
        </section>

        <section class="container section shots" aria-label="Screenshots">
          @for (label of s.screens; track label; let i = $index) {
            <figure class="shot" [class.shot--wide]="i === 0" appReveal>
              <!-- TODO(screenshot): replace with a real {{ s.name }} screenshot: "{{ label }}" (WebP, ~1600px wide) -->
              <div class="shot__frame">
                <div class="term__bar" aria-hidden="true"><i></i><i></i><i></i><span>{{ s.slug }} · {{ label }}</span></div>
                <div class="shot__placeholder"><app-icon name="image" [size]="28" /><span>Screenshot coming soon</span></div>
              </div>
              <figcaption>{{ label }}</figcaption>
            </figure>
          }
        </section>

        @if (next(); as n) {
          <nav class="container section section--tight next-case" aria-label="Next case study">
            <a [routerLink]="['/work', n.slug]" class="card next-case__link" appReveal>
              <span class="eyebrow">Next case study</span>
              <span class="next-case__name">{{ n.name }}</span>
              <app-icon name="arrow" [size]="28" />
            </a>
          </nav>
        }
      </article>
    }
  `,
})
export class CaseStudyPage {
  readonly slug = input.required<string>();
  protected readonly study = computed(() => CASE_STUDIES.find((c) => c.slug === this.slug()));
  protected readonly next = computed(() => {
    const s = this.study();
    return s ? CASE_STUDIES.find((c) => c.slug === s.next) : undefined;
  });

  constructor() {
    const seo = inject(SeoService);
    const router = inject(Router);
    effect(() => {
      const s = this.study();
      if (!s) {
        void router.navigateByUrl('/404', { skipLocationChange: true });
        return;
      }
      seo.set({ title: `${s.name} case study`, description: s.intro, path: `/work/${s.slug}` });
    });
  }
}
