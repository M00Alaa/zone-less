import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../shared/reveal';
import { Icon } from '../shared/icon';
import { SeoService } from '../core/seo.service';
import { PROFILE, SITE } from '../data/profile';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Reveal, Icon],
  template: `
    <section class="container page-head about">
      <div class="about__copy">
        <p class="eyebrow">About</p>
        <h1 class="page-title">I make complicated workflows <span class="accent">easy to use</span></h1>
        <p class="section__lead">
          Sometimes that means starting a frontend from scratch; other times it means rebuilding an existing application
          or adding new features without breaking what is already there.
        </p>
        <p>
          My main tools are Angular, TypeScript and RxJS, applied to SaaS platforms, enterprise applications, management
          dashboards and business workflows. I work closely with backend developers, designers and product people to turn
          requirements into clear, reusable interfaces, in English and Arabic (RTL).
        </p>
        <p>
          I’m currently a Frontend Developer at Amasi Tech, working remotely for a Saudi-based company, and I’m
          <strong>available for new remote roles</strong> with teams anywhere. I’m based in {{ p.location }}
          ({{ p.timezone }}).
        </p>
        <div class="hero__cta">
          <a routerLink="/experience" class="btn btn--primary">See my experience <app-icon name="arrow" /></a>
          <a [href]="cv" class="btn btn--ghost" download><app-icon name="download" /> Download CV</a>
        </div>
      </div>

      <figure class="photo-slot card" appReveal>
        <!-- TODO(photo): add a real, professional photo at public/images/mohamed-alaa.webp (600x750, WebP, < 80 KB)
             and replace this placeholder with:
             <img ngSrc="/images/mohamed-alaa.webp" width="600" height="750" alt="Mohamed Alaa" priority /> -->
        <div class="photo-slot__frame" aria-hidden="true">
          <span class="photo-slot__initials">MA</span>
          <span class="photo-slot__scan"></span>
        </div>
        <figcaption class="mono">{{ p.name }} · {{ p.role }}</figcaption>
      </figure>
    </section>

    <section class="container section" aria-labelledby="facts-title">
      <h2 id="facts-title" class="sr-only">Quick facts</h2>
      <dl class="facts facts--grid" appReveal>
        <div><dt>Focus</dt><dd>Angular frontends for SaaS & enterprise</dd></div>
        <div><dt>Experience</dt><dd>3+ years in production</dd></div>
        <div><dt>Working mode</dt><dd>Remote since 2023</dd></div>
        <div><dt>Time zone</dt><dd>Cairo, {{ p.timezone }}</dd></div>
        <div><dt>Languages</dt><dd>English (fluent), Arabic (native)</dd></div>
        <div><dt>Education</dt><dd>B.Sc. Computer Science, Menoufia University (2024)</dd></div>
      </dl>
    </section>

    <section class="container section" aria-labelledby="name-title">
      <div class="card zone-note" appReveal>
        <h2 id="name-title" class="h3 mono"><span class="accent">zone</span>-less?</h2>
        <p>
          This site runs on Angular 22 with no zone.js: change detection is driven entirely by signals. It’s also how I
          work: no zones, no borders. I’ve been working remotely with a Saudi-based team since January 2025, and I’m
          ready to do the same for yours.
        </p>
      </div>
    </section>
  `,
})
export class AboutPage {
  protected readonly p = PROFILE;
  protected readonly cv = SITE.cvPath;

  constructor() {
    inject(SeoService).set({
      title: 'About',
      description:
        'Mohamed Alaa is an Angular frontend developer in Cairo (UTC+2), working remotely with a Saudi-based company and available for new remote roles.',
      path: '/about',
    });
  }
}
