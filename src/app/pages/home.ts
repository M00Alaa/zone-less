import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../shared/icon';
import { Decrypt } from '../shared/decrypt';
import { CountUp } from '../shared/count-up';
import { Reveal } from '../shared/reveal';
import { ProjectCard } from '../shared/project-card';
import { SeoService } from '../core/seo.service';
import { I18n } from '../core/i18n.service';
import { PROFILE, PROJECTS, SITE, STATS } from '../data/profile';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, Decrypt, CountUp, Reveal, ProjectCard],
  template: `
    @let ui = i.ui().home;
    @let c = i.ui().common;
    <section class="hero container" aria-labelledby="hero-title">
      <div class="hero__copy">
        <p class="status-pill">
          <span class="status-pill__dot" aria-hidden="true"></span>
          {{ ui.status }} <span dir="ltr">({{ p.timezone }})</span>
        </p>
        <h1 id="hero-title" class="hero__name"><span appDecrypt [decryptDelay]="120">{{ i.t(p.name) }}</span></h1>
        <p class="hero__role">{{ i.t(p.role) }}</p>
        <p class="hero__tagline">{{ i.t(p.tagline) }}</p>
        <div class="hero__cta">
          <a [routerLink]="i.link('/work')" class="btn btn--primary">{{ c.viewWork }} <app-icon name="arrow" /></a>
          <a [href]="cv" class="btn btn--ghost" download><app-icon name="download" /> {{ c.downloadCv }}</a>
          <a [routerLink]="i.link('/contact')" class="btn btn--ghost">{{ c.getInTouch }}</a>
        </div>
        <p class="hero__joke mono">// {{ i.t(p.joke) }}</p>
      </div>

      <figure class="hero__term card" [attr.aria-label]="ui.termAria" dir="ltr">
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

    <section class="container stats" [attr.aria-label]="ui.statsAria">
      @for (s of stats; track s.value) {
        <div class="stat" appReveal>
          <app-count-up class="stat__num" [value]="s.value" [suffix]="s.suffix" />
          <p class="stat__label">{{ i.t(s.label) }}</p>
        </div>
      }
    </section>

    <section class="container section" aria-labelledby="featured-title">
      <header class="section__head" appReveal>
        <p class="eyebrow">{{ ui.featuredEyebrow }}</p>
        <h2 id="featured-title" class="section__title">{{ ui.featuredTitle }}</h2>
        <p class="section__lead">{{ ui.featuredLead }}</p>
      </header>
      <div class="grid-cards">
        @for (project of featured; track project.slug) {
          <app-project-card [project]="project" appReveal />
        }
        <a [routerLink]="i.link('/work/el-eshaam')" class="card teaser" appReveal>
          <p class="eyebrow">{{ ui.teaserEyebrow }}</p>
          <h3 class="project-card__title">El-Eshaam</h3>
          <p class="project-card__text">{{ ui.teaserText }}</p>
          <ul class="teaser__modules" [attr.aria-label]="ui.teaserModulesAria" dir="ltr">
            <li>users-and-companies.module</li>
            <li>inspections.workflow</li>
            <li>stakeholder-filters.dashboard</li>
            <li>chat.feature</li>
          </ul>
          <span class="link-arrow">{{ c.readCaseStudy }} <app-icon name="arrow" /></span>
        </a>
      </div>
      <div class="section__more" appReveal>
        <a [routerLink]="i.link('/work')" class="btn btn--ghost">{{ ui.allProjects }} <app-icon name="arrow" /></a>
      </div>
    </section>

    <section class="container section how" aria-labelledby="how-title">
      <header class="section__head" appReveal>
        <p class="eyebrow">{{ ui.howEyebrow }}</p>
        <h2 id="how-title" class="section__title">{{ ui.howTitle }}</h2>
      </header>
      <ol class="how__list">
        @for (h of ui.how; track h.slug; let idx = $index) {
          <li class="card" appReveal>
            <span class="how__idx mono">0{{ idx + 1 }}</span>
            <h3>{{ h.title }}</h3>
            <p>{{ h.text }}</p>
            <a [routerLink]="i.link('/work/' + h.slug)" class="link-arrow">{{ h.link }} <app-icon name="arrow" /></a>
          </li>
        }
      </ol>
    </section>
  `,
})
export class HomePage {
  protected readonly i = inject(I18n);
  protected readonly p = PROFILE;
  protected readonly cv = SITE.cvPath;
  protected readonly stats = STATS;
  protected readonly featured = PROJECTS.filter((x) => x.slug === 'vult' || x.slug === 'mawhoob');

  constructor() {
    const seo = this.i.ui().seo.home;
    inject(SeoService).set({ title: seo.title, description: seo.description, path: '/' });
  }
}
