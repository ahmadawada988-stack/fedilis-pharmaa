import {
  Award,
  Calendar,
  Flag,
  Globe,
  Handshake,
  HeartHandshake,
  MapPin,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { WestAfricanAccentStrip } from '../components/BrandMark';
import { ImageWithFallback } from '../components/ImageWithFallback';
import type { PageId, SiteContent } from '../i18n/content';

interface AboutPageProps {
  content: SiteContent['about'];
  onNavigate: (page: PageId, sectionId?: string) => void;
}

const ABOUT_HERO_IMAGE = '/src/assets/images/about_community_care_1798567548557.jpg';

function ValueIcon({
  icon,
}: {
  icon: 'scale' | 'award' | 'handshake' | 'care';
}) {
  const cls = 'h-5 w-5';
  switch (icon) {
    case 'scale':
      return <Scale className={cls} aria-hidden="true" />;
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className={cls} aria-hidden="true" />;
    case 'care':
      return <HeartHandshake className={cls} aria-hidden="true" />;
  }
}

export function AboutPage({ content, onNavigate }: AboutPageProps) {
  return (
    <main className="flex-1">
      {/* 1. Cultural Heritage Hero */}
      <section className="bg-navy py-16 text-light-inverse-on-surface lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <p className="font-label text-label-md font-semibold tracking-wider text-dark-secondary">
              {content.hero.eyebrow}
            </p>
            <h1 className="text-balance font-display text-display-lg-mobile font-normal text-white sm:text-5xl lg:text-display-lg">
              {content.hero.title}
            </h1>
            <p className="max-w-prose text-pretty font-body text-body-lg text-dark-on-surface-variant">
              {content.hero.description}
            </p>
            <div className="pt-2">
              <WestAfricanAccentStrip compact />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-dark-outline-variant bg-dark-surface-container">
              <ImageWithFallback
                src={ABOUT_HERO_IMAGE}
                alt={content.hero.imageAlt}
                className="h-72 w-full object-cover object-center sm:h-96"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Heritage & Culture of Trust */}
      <section
        id="heritage"
        className="border-b border-light-outline-variant bg-light-surface py-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-5 lg:col-span-6">
            <p className="font-label text-label-md font-semibold tracking-wider text-deep-teal">
              {content.heritage.eyebrow}
            </p>
            <h2 className="text-balance font-display text-display-md-mobile text-light-on-surface sm:text-display-md">
              {content.heritage.title}
            </h2>
            <p className="text-pretty font-body text-body-lg text-light-on-surface-variant">
              {content.heritage.paragraph1Before}
              <em className="italic text-navy">
                {content.heritage.paragraph1Italic}
              </em>
              {content.heritage.paragraph1After}
            </p>
            <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
              {content.heritage.paragraph2}
            </p>

            {/* Company Facts */}
            <div className="grid grid-cols-1 gap-4 pt-3 sm:grid-cols-2">
              <div className="flex items-center gap-4 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mist text-deep-teal">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm font-medium text-light-on-surface-variant">
                    {content.heritage.facts.hqLabel}
                  </span>
                  <span className="font-title text-title-md font-semibold text-navy">
                    {content.heritage.facts.hqValue}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mist text-deep-teal">
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm font-medium text-light-on-surface-variant">
                    {content.heritage.facts.foundedLabel}
                  </span>
                  <span className="font-title text-title-md font-semibold tabular-nums text-navy">
                    {content.heritage.facts.foundedValue}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-6">
            <article className="flex flex-col gap-3 rounded-xl border border-light-outline-variant bg-mist p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-light-surface text-deep-teal">
                  <Flag className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-headline-sm font-semibold text-navy">
                  {content.heritage.missionTitle}
                </h3>
              </div>
              <p className="text-pretty font-body text-body-md text-light-on-secondary-container">
                {content.heritage.missionText}
              </p>
            </article>

            <article className="flex flex-col gap-3 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mist text-deep-teal">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-headline-sm font-semibold text-navy">
                  {content.heritage.visionTitle}
                </h3>
              </div>
              <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                {content.heritage.visionText}
              </p>
            </article>

            <div className="flex items-center gap-4 rounded-xl bg-navy p-6 text-white">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-dark-surface-bright text-teal">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-sm font-semibold tracking-wider text-dark-secondary">
                  {content.heritage.reachLabel}
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant">
                  {content.heritage.reachCities}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four Values & Community Pillars */}
      <section className="bg-mist py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6">
          <div className="flex max-w-2xl flex-col gap-2">
            <p className="font-label text-label-md font-semibold tracking-wider text-light-on-secondary-container">
              {content.values.eyebrow}
            </p>
            <h2 className="text-balance font-display text-display-md-mobile text-navy sm:text-display-md">
              {content.values.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.values.items.map((item) => (
              <article
                key={item.title}
                className="flex h-full flex-col gap-3 rounded-xl border border-light-outline-variant bg-light-surface p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-mist text-deep-teal">
                  <ValueIcon icon={item.icon} />
                </div>
                <h3 className="font-title text-title-md font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-navy p-8 text-white md:flex-row md:items-center lg:p-10">
            <div className="flex max-w-2xl flex-col gap-2">
              <h3 className="font-headline text-headline-md font-semibold text-white">
                {content.banner.title}
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                {content.banner.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact', 'form')}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-deep-teal px-6 py-3 font-label text-label-lg font-semibold text-white transition-colors duration-150 hover:bg-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              {content.banner.cta}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
