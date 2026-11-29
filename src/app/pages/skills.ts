import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../shared/reveal';
import { Icon } from '../shared/icon';
import { Tilt } from '../shared/tilt';
import { SeoService } from '../core/seo.service';
import { SKILL_EVIDENCE, SKILL_GROUPS, SKILLS_SECONDARY } from '../data/profile';

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Reveal, Icon, Tilt],
  template: `
    <section class="container page-head">
      <p class="eyebrow">Skills</p>
      <h1 class="page-title">Angular first. <span class="accent">Everything around it, too.</span></h1>
      <p class="section__lead">Angular from version 12 through the latest release, backed by shipped projects.</p>
    </section>

    <section class="container section section--tight skills" aria-label="Skill groups">
      @for (g of groups; track g.title; let first = $first) {
        <div class="card skill-group" [class.skill-group--primary]="first" appReveal appTilt>
          <h2 class="h3">{{ g.title }}</h2>
          <ul class="tags tags--lg">
            @for (s of g.items; track s) { <li>{{ s }}</li> }
          </ul>
          <span class="spotlight" aria-hidden="true"></span>
        </div>
      }
      <div class="card skill-group skill-group--quiet" appReveal>
        <h2 class="h3">{{ secondary.title }}</h2>
        <ul class="tags tags--lg">
          @for (s of secondary.items; track s) { <li>{{ s }}</li> }
        </ul>
        <p class="muted small">{{ secondary.note }}</p>
      </div>
    </section>

    <section class="container section" aria-labelledby="evidence-title">
      <header class="section__head" appReveal>
        <p class="eyebrow">Evidence</p>
        <h2 id="evidence-title" class="section__title">Where these skills were used</h2>
      </header>
      <div class="edu">
        @for (e of evidence; track e.name) {
          <a class="card teaser" [routerLink]="e.href" appReveal>
            <h3 class="project-card__title">{{ e.name }}</h3>
            <p class="project-card__text">{{ e.text }}</p>
            <span class="link-arrow">Case study <app-icon name="arrow" /></span>
          </a>
        }
      </div>
    </section>
  `,
})
export class SkillsPage {
  protected readonly groups = SKILL_GROUPS;
  protected readonly secondary = SKILLS_SECONDARY;
  protected readonly evidence = SKILL_EVIDENCE;

  constructor() {
    inject(SeoService).set({
      title: 'Skills',
      description:
        'Angular (12 to latest), TypeScript, RxJS, Signals, NgRx, SSR, RTL/i18n, Reactive Forms, RBAC, REST APIs, Angular Material, NG-ZORRO, Tailwind CSS and more.',
      path: '/skills',
    });
  }
}
