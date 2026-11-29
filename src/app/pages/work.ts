import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ProjectCard } from '../shared/project-card';
import { Reveal } from '../shared/reveal';
import { Icon } from '../shared/icon';
import { SeoService } from '../core/seo.service';
import { ARCHIVE, PROJECTS, ProjectKind } from '../data/profile';

type Filter = 'all' | ProjectKind;

@Component({
  selector: 'app-work',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ProjectCard, Reveal, Icon],
  template: `
    <section class="container page-head">
      <p class="eyebrow">Work</p>
      <h1 class="page-title">Nine projects, <span class="accent">all real, all shipped</span></h1>
      <p class="section__lead">
        SaaS platforms and dashboards first, then the public websites. Case studies for the products I owned end to end.
      </p>
      <div class="filters" role="group" aria-label="Filter projects">
        @for (f of filters; track f.id) {
          <button type="button" class="chip" [class.is-active]="filter() === f.id" [attr.aria-pressed]="filter() === f.id" (click)="filter.set(f.id)">
            {{ f.label }} <span class="chip__count">{{ count(f.id) }}</span>
          </button>
        }
      </div>
    </section>

    <section class="container section section--tight" aria-label="Projects">
      <div class="grid-cards">
        @for (project of visible(); track project.slug) {
          <app-project-card [project]="project" />
        }
      </div>
    </section>

    <section class="container section" aria-labelledby="archive-title">
      <header class="section__head" appReveal>
        <p class="eyebrow">Archive</p>
        <h2 id="archive-title" class="section__title">Also shipped</h2>
        <p class="section__lead">Earlier freelance builds, mostly marketing and brochure sites.</p>
      </header>
      <ul class="archive" appReveal>
        @for (a of archive; track a.name) {
          <li class="archive__row">
            <span class="archive__name">{{ a.name }}</span>
            <span class="archive__note">{{ a.note }}</span>
            <span class="archive__stack mono">{{ a.stack }}</span>
            @if (a.url) {
              <a class="archive__link" [href]="a.url" target="_blank" rel="noopener">
                Visit<span class="sr-only"> {{ a.name }} (opens in a new tab)</span> <app-icon name="external" [size]="15" />
              </a>
            } @else {
              <span class="archive__link archive__link--off">{{ a.linkStatus }}</span>
            }
          </li>
        }
      </ul>
    </section>
  `,
})
export class WorkPage {
  protected readonly filter = signal<Filter>('all');
  protected readonly filters: readonly { id: Filter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'saas', label: 'SaaS & dashboards' },
    { id: 'website', label: 'Websites' },
  ];
  protected readonly visible = computed(() =>
    this.filter() === 'all' ? PROJECTS : PROJECTS.filter((p) => p.kind === this.filter()),
  );
  protected readonly archive = ARCHIVE;

  protected count(id: Filter): number {
    return id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.kind === id).length;
  }

  constructor() {
    inject(SeoService).set({
      title: 'Work',
      description:
        'Nine Angular projects by Mohamed Alaa: Vult, Mawhoob, Pure Consulting, Zamalek Sports Academy, TCSO, Be-Cake, Discovery and more, with case studies.',
      path: '/work',
    });
  }
}
