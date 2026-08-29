import { DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';

type Lang = 'fr' | 'en';

interface Content {
  overline: string;
  word1: string;
  word2: string;
  subtitle: string;
  footer: string;
}

interface Spark {
  left: number;
  delay: number;
  duration: number;
  size: number;
}

const STORAGE_KEY = 'site-lang';

const CONTENT: Record<Lang, Content> = {
  fr: {
    overline: 'Conception Électrique Navale',
    word1: 'BIENTÔT',
    word2: 'DISPONIBLE',
    subtitle:
      "Un savoir-faire d'exception au service des systèmes électriques maritimes. Notre nouveau site est actuellement en cours de conception.",
    footer: 'Tous droits réservés',
  },
  en: {
    overline: 'Naval Electrical Engineering',
    word1: 'COMING',
    word2: 'SOON',
    subtitle:
      'Uncompromising expertise in maritime electrical systems. Our new website is currently under construction.',
    footer: 'All rights reserved',
  },
};

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  lang: Lang = 'fr';
  switching = false;
  readonly year = new Date().getFullYear();

  /** Particules lumineuses générées une seule fois au chargement */
  readonly sparks: Spark[] = Array.from({ length: 20 }, () => ({
    left: Math.random() * 100,
    delay: Math.random() * 14,
    duration: 9 + Math.random() * 9,
    size: 1 + Math.random() * 2.4,
  }));

  constructor(@Inject(DOCUMENT) private readonly document: Document) {
    this.lang = this.loadLang();
    this.document.documentElement.lang = this.lang;
  }

  get content(): Content {
    return CONTENT[this.lang];
  }

  setLang(next: Lang): void {
    if (next === this.lang) {
      return;
    }
    this.switching = true;
    window.setTimeout(() => {
      this.lang = next;
      this.document.documentElement.lang = next;
      this.switching = false;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* stockage indisponible : on ignore silencieusement */
      }
    }, 200);
  }

  private loadLang(): Lang {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'fr' || saved === 'en') {
        return saved;
      }
    } catch {
      /* stockage indisponible : on garde la langue par défaut */
    }
    return 'fr';
  }
}
