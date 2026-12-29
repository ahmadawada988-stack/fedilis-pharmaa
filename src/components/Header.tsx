import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import type { Language, PageId, SiteContent } from '../i18n/content';

interface HeaderProps {
  page: PageId;
  lang: Language;
  content: SiteContent['nav'];
  onNavigate: (page: PageId, sectionId?: string) => void;
  onToggleLanguage: () => void;
}

export function Header({
  page,
  content,
  onNavigate,
  onToggleLanguage,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLink = (targetPage: PageId, sectionId?: string) => {
    setMenuOpen(false);
    onNavigate(targetPage, sectionId);
  };

  const navLinkClass = (isActive: boolean) =>
    `whitespace-nowrap shrink-0 font-label text-label-lg font-medium transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal ${
      isActive
        ? 'text-deep-teal border-b-2 border-deep-teal pb-0.5'
        : 'text-light-on-surface-variant hover:text-navy pb-0.5 border-b-2 border-transparent hover:border-light-outline-variant'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:gap-8">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => handleLink('home', 'top')}
          aria-label={content.homeAria}
          className="cursor-pointer rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
        >
          <BrandMark variant="light" />
        </button>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary navigation"
        >
          <button
            type="button"
            onClick={() => handleLink('about')}
            className={`cursor-pointer ${navLinkClass(page === 'about')}`}
          >
            {content.about}
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', 'range')}
            className={`cursor-pointer ${navLinkClass(false)}`}
          >
            {content.products}
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', 'commitments')}
            className={`cursor-pointer ${navLinkClass(false)}`}
          >
            {content.commitments}
          </button>
          <button
            type="button"
            onClick={() => handleLink('home', 'order')}
            className={`cursor-pointer ${navLinkClass(false)}`}
          >
            {content.howToOrder}
          </button>
          <button
            type="button"
            onClick={() => handleLink('contact')}
            className={`cursor-pointer ${navLinkClass(page === 'contact')}`}
          >
            {content.contact}
          </button>
        </nav>

        {/* Header Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={content.switchLangAria}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-label text-label-md font-semibold text-navy transition-colors duration-150 hover:border-deep-teal hover:text-deep-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
          >
            <Globe className="h-3.5 w-3.5 text-deep-teal" aria-hidden="true" />
            <span>{content.switchLangLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => handleLink('contact', 'form')}
            className="inline-flex min-h-[40px] cursor-pointer items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-light-primary px-4 py-2 font-label text-label-lg font-semibold text-light-on-primary transition-colors duration-150 hover:bg-deep-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:px-5"
          >
            {content.quote}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? content.menuCloseAria : content.menuOpenAria}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-light-outline-variant text-navy transition-colors hover:border-deep-teal hover:text-deep-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-light-outline-variant bg-light-surface px-4 pb-5 pt-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleLink('about')}
              className={`min-h-[44px] w-full rounded-lg px-3 py-2.5 text-left font-label text-label-lg font-medium transition-colors ${
                page === 'about'
                  ? 'bg-mist text-deep-teal'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-navy'
              }`}
            >
              {content.about}
            </button>
            <button
              type="button"
              onClick={() => handleLink('home', 'range')}
              className="min-h-[44px] w-full rounded-lg px-3 py-2.5 text-left font-label text-label-lg font-medium text-light-on-surface-variant transition-colors hover:bg-light-surface-container-low hover:text-navy"
            >
              {content.products}
            </button>
            <button
              type="button"
              onClick={() => handleLink('home', 'commitments')}
              className="min-h-[44px] w-full rounded-lg px-3 py-2.5 text-left font-label text-label-lg font-medium text-light-on-surface-variant transition-colors hover:bg-light-surface-container-low hover:text-navy"
            >
              {content.commitments}
            </button>
            <button
              type="button"
              onClick={() => handleLink('home', 'order')}
              className="min-h-[44px] w-full rounded-lg px-3 py-2.5 text-left font-label text-label-lg font-medium text-light-on-surface-variant transition-colors hover:bg-light-surface-container-low hover:text-navy"
            >
              {content.howToOrder}
            </button>
            <button
              type="button"
              onClick={() => handleLink('contact')}
              className={`min-h-[44px] w-full rounded-lg px-3 py-2.5 text-left font-label text-label-lg font-medium transition-colors ${
                page === 'contact'
                  ? 'bg-mist text-deep-teal'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-navy'
              }`}
            >
              {content.contact}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
