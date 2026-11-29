import { ChangeDetectionStrategy, Component, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Icon } from '../shared/icon';
import { SeoService } from '../core/seo.service';
import { PROFILE, SITE } from '../data/profile';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'mailto';

/**
 * Contact form.
 * - If SITE.contactFormEndpoint is set (src/app/data/site.config.json), the form POSTs JSON to it.
 *   Works out of the box with Formspree (https://formspree.io/f/xxxx), Getform, Basin and similar services.
 * - If it is empty, submitting opens the visitor's email app with a pre-filled draft (mailto fallback).
 */
@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, Icon],
  template: `
    <section class="container page-head contact">
      <div>
        <p class="eyebrow">Contact</p>
        <h1 class="page-title">Hiring for Angular? <span class="accent">Let’s talk.</span></h1>
        <p class="section__lead">
          Remote roles, contracts or a quick technical chat: all welcome.
        </p>

        <ul class="channels">
          <li class="card channel">
            <app-icon name="mail" [size]="20" />
            <div>
              <p class="channel__label">Email</p>
              <a [href]="'mailto:' + p.email" class="channel__value">{{ p.email }}</a>
            </div>
            <button type="button" class="btn btn--sm btn--ghost" (click)="copyEmail()">
              <app-icon [name]="copied() ? 'check' : 'copy'" [size]="16" /> {{ copied() ? 'Copied' : 'Copy' }}
            </button>
          </li>
          <li class="card channel">
            <app-icon name="linkedin" [size]="20" />
            <div>
              <p class="channel__label">LinkedIn</p>
              <a [href]="p.links.linkedin" target="_blank" rel="noopener" class="channel__value">in/mohamed-alaa</a>
            </div>
          </li>
          <li class="card channel">
            <app-icon name="github" [size]="20" />
            <div>
              <p class="channel__label">GitHub</p>
              <a [href]="p.links.github" target="_blank" rel="noopener" class="channel__value">M00Alaa</a>
            </div>
          </li>
          <li class="card channel">
            <app-icon name="x" [size]="20" />
            <div>
              <p class="channel__label">X</p>
              <a [href]="p.links.x" target="_blank" rel="noopener" class="channel__value">{{ p.links.xHandle }}</a>
            </div>
          </li>
        </ul>
        <p class="muted small"><app-icon name="globe" [size]="15" /> {{ p.location }} · {{ p.timezone }} · available immediately</p>
      </div>

      <form class="card contact-form" #f="ngForm" (ngSubmit)="submit(f)" novalidate>
        <h2 class="h3">Send a message</h2>
        <div class="field">
          <label for="name">Name</label>
          <input id="name" name="name" type="text" autocomplete="name" required [(ngModel)]="model.name" #name="ngModel"
            [attr.aria-invalid]="name.invalid && (name.touched || f.submitted)" aria-describedby="name-err" />
          @if (name.invalid && (name.touched || f.submitted)) { <p id="name-err" class="field__err">Please add your name.</p> }
        </div>
        <div class="field">
          <label for="email">Email</label>
          <input id="email" name="email" type="email" autocomplete="email" required email [(ngModel)]="model.email" #email="ngModel"
            [attr.aria-invalid]="email.invalid && (email.touched || f.submitted)" aria-describedby="email-err" />
          @if (email.invalid && (email.touched || f.submitted)) { <p id="email-err" class="field__err">Please enter a valid email.</p> }
        </div>
        <div class="field">
          <label for="company">Company <span class="muted">(optional)</span></label>
          <input id="company" name="company" type="text" autocomplete="organization" [(ngModel)]="model.company" />
        </div>
        <div class="field">
          <label for="message">Message</label>
          <textarea id="message" name="message" rows="5" required minlength="10" [(ngModel)]="model.message" #msg="ngModel"
            [attr.aria-invalid]="msg.invalid && (msg.touched || f.submitted)" aria-describedby="msg-err"></textarea>
          @if (msg.invalid && (msg.touched || f.submitted)) { <p id="msg-err" class="field__err">A short message (10+ characters), please.</p> }
        </div>
        <!-- Honeypot for spam bots (Formspree reads "_gotcha"). -->
        <div class="hp" aria-hidden="true">
          <label for="_gotcha">Leave this empty</label>
          <input id="_gotcha" name="_gotcha" type="text" tabindex="-1" autocomplete="off" [(ngModel)]="model._gotcha" />
        </div>

        <button type="submit" class="btn btn--primary btn--block" [disabled]="status() === 'sending'">
          {{ status() === 'sending' ? 'Sending…' : hasEndpoint ? 'Send message' : 'Send via email app' }} <app-icon name="arrow" />
        </button>

        <p class="form-status" role="status" aria-live="polite">
          @switch (status()) {
            @case ('sent') { <span class="ok">Thanks! Your message is on its way. I’ll reply soon.</span> }
            @case ('error') { <span class="err">Something went wrong. Please email me directly at {{ p.email }}.</span> }
            @case ('mailto') { <span>Your email app should open with the message ready. Press send there.</span> }
          }
        </p>
      </form>
    </section>
  `,
})
export class ContactPage {
  protected readonly p = PROFILE;
  protected readonly hasEndpoint = !!SITE.contactFormEndpoint;
  protected readonly status = signal<Status>('idle');
  protected readonly copied = signal(false);
  protected readonly model = { name: '', email: '', company: '', message: '', _gotcha: '' };
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  constructor() {
    inject(SeoService).set({
      title: 'Contact',
      description: 'Get in touch with Mohamed Alaa, Angular frontend developer available for remote roles.',
      path: '/contact',
    });
  }

  protected async copyEmail(): Promise<void> {
    if (!this.isBrowser) return;
    try {
      await navigator.clipboard.writeText(this.p.email);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      location.href = `mailto:${this.p.email}`;
    }
  }

  protected async submit(form: NgForm): Promise<void> {
    if (form.invalid || !this.isBrowser) return;
    if (this.model._gotcha) return; // bot

    const { name, email, company, message } = this.model;
    if (!this.hasEndpoint) {
      const subject = `Hello from ${name}${company ? ` (${company})` : ''}`;
      const body = `${message}\n\n— ${name}\n${email}${company ? `\n${company}` : ''}`;
      location.href = `mailto:${this.p.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      this.status.set('mailto');
      return;
    }

    this.status.set('sending');
    try {
      const res = await fetch(SITE.contactFormEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, company, message, _subject: `Portfolio message from ${name}` }),
      });
      if (!res.ok) throw new Error(String(res.status));
      this.status.set('sent');
      form.resetForm();
    } catch {
      this.status.set('error');
    }
  }
}
