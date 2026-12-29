/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  SITE_CONTENT,
  type Language,
  type PageId,
} from './i18n/content';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';

const LANG_STORAGE_KEY = 'fidelis_pharma_lang';

function getInitialLang(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'fr' ? 'fr' : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [page, setPage] = useState<PageId>('home');
  const [prefillMessage, setPrefillMessage] = useState('');

  const content = SITE_CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = content.meta.htmlLang;
    document.title = content.meta.titles[page];
  }, [content.meta.htmlLang, content.meta.titles, page]);

  const handleToggleLanguage = () => {
    setLang((prev) => {
      const next: Language = prev === 'en' ? 'fr' : 'en';
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors gracefully
      }
      return next;
    });
  };

  const handleNavigate = (
    targetPage: PageId,
    sectionId?: string,
    nextPrefill?: string
  ) => {
    if (nextPrefill !== undefined) {
      setPrefillMessage(nextPrefill);
    }

    const switchingPage = targetPage !== page;
    setPage(targetPage);

    const scrollToTarget = () => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (switchingPage) {
      window.requestAnimationFrame(() => {
        window.setTimeout(scrollToTarget, 40);
      });
    } else {
      scrollToTarget();
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-light-background text-light-on-background">
      <Header
        page={page}
        lang={lang}
        content={content.nav}
        onNavigate={handleNavigate}
        onToggleLanguage={handleToggleLanguage}
      />

      {page === 'home' && (
        <HomePage content={content.home} onNavigate={handleNavigate} />
      )}
      {page === 'about' && (
        <AboutPage content={content.about} onNavigate={handleNavigate} />
      )}
      {page === 'contact' && (
        <ContactPage
          content={content.contact}
          prefillMessage={prefillMessage}
        />
      )}

      <Footer
        footer={content.footer}
        nav={content.nav}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
