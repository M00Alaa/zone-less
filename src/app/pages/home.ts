import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../shared/icon';
import { Decrypt } from '../shared/decrypt';
import { CountUp } from '../shared/count-up';
import { Reveal } from '../shared/reveal';
import { ProjectCard } from '../shared/project-card';
import { SeoService } from '../core/seo.service';
import { PROFILE, PROJECTS, SITE, STATS } from '../data/profile';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, Decrypt, CountUp, Reveal, ProjectCard],
  template: `
    <section class="hero container" aria-labelledby="hero-title">
      <div class="hero__copy">
        <p class="status-pill">
          <span class="status-pill__dot" aria-hidden="true"></span>
          Available now · Remote · Cairo ({{ p.timezone }})
        </p>
        <h1 id="hero-title" class="hero__name"><span appDecrypt [decryptDelay]="120">{{ p.name }}</span></h1>
        <p class="hero__role">{{ p.role }}</p>
        <p class="hero__tagline">{{ p.tagline }}</p>
        <div class="hero__cta">
          <a routerLink="/work" class="btn btn--primary">View work <app-icon name="arrow" /></a>
          <a [href]="cv" class="btn btn--ghost" download><app-icon name="download" /> Download CV</a>
          <a routerLink="/contact" class="btn btn--ghost">Get in touch</a>
        </div>
        <p class="hero__joke mono">// {{ p.joke }}</p>
      </div>

      <figure class="hero__term card" aria-label="A config file describing how I work">
        <div class="term__bar" aria-hidden="true"><i></i><i></i><i></i><span>app.config.ts</span></div>
        <pre class="term__code"><code><span class="c">// No zone.js. No borders.</span>
<span class="k">export const</span> <span class="v">mohamedAlaa</span>: <span class="t">ApplicationConfig</span> = {{ '{' }}
  providers: [
    <span class="f">provideAngular</span>({{ '{' }} from: <span class="n">12</span>, to: <span class="s">'latest'</span> {{ '}' }}),
    <span class="f">provideSignals</span>(), <span class="f">provideNgRx</span>(), <span class="f">provideSSR</span>(),
    <span class="f">provideRtl</span>(<span class="s">'ar'</span>, <span class="s">'en'</span>),
  ],
  zone: <span class="k">null</span>,        <span class="c">// zoneless</span>
  borders: <span class="k">null</span>,     <span class="c">// remote, any country</span>
  timezone: <span class="s">'UTC+2'</span>,
  available: <span class="k">true</span>,
{{ '}' }};</code></pre>
      </figure>
    </section>

    <section class="container stats" aria-label="At a glance">
      @for (s of stats; track s.label) {
        <div class="stat" appReveal>
          <app-count-up class="stat__num" [value]="s.value" [suffix]="s.suffix" />
          <p class="stat__label">{{ s.label }}</p>
        </div>
      }
    </section>

    <section class="container section" aria-labelledby="featured-title">
      <header class="section__head" appReveal>
        <p class="eyebrow">Selected work</p>
        <h2 id="featured-title" class="section__title">Production Angular, built and rebuilt</h2>
        <p class="section__lead">
          Two flagship products I own end to end, plus the enterprise work behind them.
        </p>
      </header>
      <div class="grid-cards">
        @for (project of featured; track project.slug) {
          <app-project-card [project]="project" appReveal />
        }
        <a routerLink="/work/el-eshaam" class="card teaser" appReveal>
          <p class="eyebrow">Enterprise · Jun 2024 — Jan 2025</p>
          <h3 class="project-card__title">El-Eshaam</h3>
          <p class="project-card__text">
            Sole frontend developer on enterprise Angular apps for project and facility management: inspection
            workflows, reactive forms, hierarchical filters, dashboards and chat.
          </p>
          <ul class="teaser__modules" aria-label="Modules I built">
            <li>users-and-companies.module</li>
            <li>inspections.workflow</li>
            <li>stakeholder-filters.dashboard</li>
            <li>chat.feature</li>
          </ul>
          <span class="link-arrow">Read case study <app-icon name="arrow" /></span>
        </a>
      </div>
      <div class="section__more" appReveal>
        <a routerLink="/work" class="btn btn--ghost">All 9 projects <app-icon name="arrow" /></a>
      </div>
    </section>

    <section class="container section how" aria-labelledby="how-title">
      <header class="section__head" appReveal>
        <p class="eyebrow">How I can help</p>
        <h2 id="how-title" class="section__title">Three ways I usually join a team</h2>
      </header>
      <ol class="how__list">
        <li class="card" appReveal>
          <span class="how__idx mono">01</span>
          <h3>From scratch</h3>
          <p>Complete Angular frontends: structure, reusable components, REST API integration and business workflows.</p>
          <a routerLink="/work/mawhoob" class="link-arrow">Mawhoob <app-icon name="arrow" /></a>
        </li>
        <li class="card" appReveal>
          <span class="how__idx mono">02</span>
          <h3>Rebuilds</h3>
          <p>Rebuilding existing Angular applications while preserving and improving what the business relies on.</p>
          <a routerLink="/work/vult" class="link-arrow">Vult <app-icon name="arrow" /></a>
        </li>
        <li class="card" appReveal>
          <span class="how__idx mono">03</span>
          <h3>Enterprise workflows</h3>
          <p>Dashboards, reactive forms, role-based interfaces and API integrations inside established codebases.</p>
          <a routerLink="/work/el-eshaam" class="link-arrow">El-Eshaam <app-icon name="arrow" /></a>
        </li>
      </ol>
    </section>
  `,
})
export class HomePage {
  protected readonly p = PROFILE;
  protected readonly cv = SITE.cvPath;
  protected readonly stats = STATS;
  protected readonly featured = PROJECTS.filter((x) => x.slug === 'vult' || x.slug === 'mawhoob');

  constructor() {
    inject(SeoService).set({
      title: 'Mohamed Alaa — Angular Frontend Developer (Remote, UTC+2)',
      description:
        'Angular frontend developer with 3+ years in production (Angular 12 to the latest release). SaaS and enterprise frontends, built from scratch or rebuilt. Based in Cairo, available now for remote roles.',
      path: '/',
    });
  }
}
