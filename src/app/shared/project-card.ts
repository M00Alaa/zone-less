import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from './icon';
import { Tilt } from './tilt';
import { Project } from '../data/profile';

@Component({
  selector: 'app-project-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, Tilt],
  host: { class: 'project-card-host' },
  template: `
    @let p = project();
    <article class="card project-card" appTilt [attr.data-accent]="p.accent">
      <div class="project-card__screen" aria-hidden="true">
        <div class="project-card__chrome"><i></i><i></i><i></i><span>{{ p.urlLabel ?? p.slug }}</span></div>
        <div class="project-card__mono">{{ initials() }}</div>
        <!-- TODO(screenshot): replace this generated frame with a real product screenshot of {{ p.name }} -->
      </div>
      <div class="project-card__body">
        <p class="eyebrow">{{ p.type }}@if (p.year) { · {{ p.year }} }</p>
        <h3 class="project-card__title">{{ p.name }}</h3>
        <p class="project-card__text">{{ p.summary }}</p>
        <ul class="tags" aria-label="Tech stack">
          @for (t of p.stack; track t) {
            <li>{{ t }}</li>
          }
        </ul>
        <div class="project-card__actions">
          @if (p.caseStudy) {
            <a class="link-arrow" [routerLink]="p.caseStudy">Read case study <app-icon name="arrow" /></a>
          }
          @if (p.url) {
            <a class="link-arrow link-arrow--muted" [href]="p.url" target="_blank" rel="noopener">
              Live site<span class="sr-only"> for {{ p.name }} {{ p.type }} (opens in a new tab)</span> <app-icon name="external" [size]="16" />
            </a>
          }
        </div>
      </div>
      <span class="spotlight" aria-hidden="true"></span>
    </article>
  `,
})
export class ProjectCard {
  readonly project = input.required<Project>();
  protected initials(): string {
    return this.project()
      .name.split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }
}
