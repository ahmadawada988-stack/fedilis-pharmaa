import { BrandMark } from './BrandMark';
import type { PageId, SiteContent } from '../i18n/content';

interface FooterProps {
  footer: SiteContent['footer'];
  nav: SiteContent['nav'];
  onNavigate: (page: PageId, sectionId?: string) => void;
}

export function Footer({ footer, nav, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-dark-outline-variant bg-navy text-light-inverse-on-surface">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <button
            type="button"
            onClick={() => onNavigate('home', 'top')}
            aria-label={nav.homeAria}
            className="cursor-pointer rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
          >
            <BrandMark variant="dark" tagline={footer.tagline} />
          </button>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-body-sm text-dark-on-surface-variant"
            >
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="cursor-pointer whitespace-nowrap transition-colors hover:text-white"
              >
                {nav.about}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home', 'range')}
                className="cursor-pointer whitespace-nowrap transition-colors hover:text-white"
              >
                {nav.products}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home', 'order')}
                className="cursor-pointer whitespace-nowrap transition-colors hover:text-white"
              >
                {nav.howToOrder}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="cursor-pointer whitespace-nowrap transition-colors hover:text-white"
              >
                {nav.contact}
              </button>
            </nav>

            <p className="font-body text-body-sm text-dark-on-surface-variant">
              {footer.infoLine}
            </p>
            <p className="font-body text-label-sm text-dark-on-surface-variant/75">
              {footer.copyright}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
