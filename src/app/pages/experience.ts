import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../shared/reveal';
import { Icon } from '../shared/icon';
import { SeoService } from '../core/seo.service';
import { EDUCATION, EXPERIENCE, SITE } from '../data/profile';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Reveal, Icon],
  template: `
    <section class="container page-head">
      <p class="eyebrow">Experience</p>
      <h1 class="page-title">Sole frontend developer, <span class="accent">twice over</span></h1>
      <p class="section__lead">
        3+ years building and owning Angular frontends: remotely for a Saudi company, on-site in Egypt, and freelance for
        clients abroad.
      </p>
      <a class="btn btn--ghost" [href]="cv" download><app-icon name="download" /> Download full CV (PDF)</a>
    </section>

    <section class="container section section--tight" aria-label="Work history">
      <ol class="timeline">
        @for (job of jobs; track job.company) {
          <li class="timeline__item" appReveal>
            <div class="timeline__meta">
              <p class="mono timeline__period">{{ job.period }}</p>
              <p class="timeline__where"><app-icon name="pin" [size]="15" /> {{ job.where }}</p>
            </div>
            <div class="card timeline__card">
              <h2 class="timeline__title">{{ job.role }} <span class="muted">·</span> <span class="accent">{{ job.company }}</span></h2>
              <p>{{ job.summary }}</p>
              @if (job.bullets.length) {
                <ul class="ticks">
                  @for (b of job.bullets; track b) { <li>{{ b }}</li> }
                </ul>
              }
              <ul class="tags" aria-label="Tech stack">
                @for (t of job.stack; track t) { <li>{{ t }}</li> }
              </ul>
              @if (job.links) {
                <div class="project-card__actions">
                  @for (l of job.links; track l.href) {
                    <a class="link-arrow" [routerLink]="l.href">{{ l.label }} <app-icon name="arrow" /></a>
                  }
                </div>
              }
            </div>
          </li>
        }
      </ol>
    </section>

    <section class="container section" aria-labelledby="edu-title">
      <h2 id="edu-title" class="section__title" appReveal>Education</h2>
      <div class="edu">
        @for (e of education; track e.title) {
          <div class="card edu__item" appReveal>
            <p class="mono timeline__period">{{ e.period }}</p>
            <h3>{{ e.title }}</h3>
            <p class="muted">{{ e.note }}</p>
          </div>
        }
      </div>
    </section>
  `,
})
export class ExperiencePage {
  protected readonly jobs = EXPERIENCE;
  protected readonly education = EDUCATION;
  protected readonly cv = SITE.cvPath;

  constructor() {
    inject(SeoService).set({
      title: 'Experience',
      description:
        'Frontend Developer at Amasi Tech (remote, since Jan 2025), El-Eshaam (2024–2025), freelance (2023–2024). Sole frontend developer on Angular SaaS and enterprise apps.',
      path: '/experience',
    });
  }
}
