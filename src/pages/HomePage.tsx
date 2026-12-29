import { useState } from 'react';
import {
  ArrowRight,
  Baby,
  BriefcaseMedical,
  ClipboardCheck,
  Clock,
  FileText,
  FlaskConical,
  Headset,
  HeartPulse,
  Pill,
  ShieldPlus,
  Snowflake,
} from 'lucide-react';
import { WestAfricanAccentStrip } from '../components/BrandMark';
import { ImageWithFallback } from '../components/ImageWithFallback';
import type {
  PageId,
  ProductCategory,
  ProductFilter,
  SiteContent,
} from '../i18n/content';

interface HomePageProps {
  content: SiteContent['home'];
  onNavigate: (page: PageId, sectionId?: string, prefillMessage?: string) => void;
}

const HERO_IMAGE = '/src/assets/images/hero_abidjan_pharmacy_1798567548805.jpg';
const FAMILY_PHARMACY_IMAGE = '/src/assets/images/family_pharmacy_care_1798567548616.jpg';
const FAMILY_WELLNESS_IMAGE = '/src/assets/images/family_wellness_home_1798567550178.jpg';

function ProductIcon({ icon }: { icon: ProductCategory['icon'] }) {
  const cls = 'h-6 w-6';
  switch (icon) {
    case 'pill':
      return <Pill className={cls} aria-hidden="true" />;
    case 'heart':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldPlus className={cls} aria-hidden="true" />;
    case 'flask':
      return <FlaskConical className={cls} aria-hidden="true" />;
    case 'baby':
      return <Baby className={cls} aria-hidden="true" />;
    case 'medical':
      return <BriefcaseMedical className={cls} aria-hidden="true" />;
  }
}

function CommitmentIcon({
  icon,
}: {
  icon: 'check' | 'snowflake' | 'clock' | 'headset';
}) {
  const cls = 'h-5 w-5 shrink-0 text-deep-teal';
  switch (icon) {
    case 'check':
      return <ClipboardCheck className={cls} aria-hidden="true" />;
    case 'snowflake':
      return <Snowflake className={cls} aria-hidden="true" />;
    case 'clock':
      return <Clock className={cls} aria-hidden="true" />;
    case 'headset':
      return <Headset className={cls} aria-hidden="true" />;
  }
}

export function HomePage({ content, onNavigate }: HomePageProps) {
  const [activeFilter, setActiveFilter] = useState<ProductFilter>('all');

  const visibleProducts =
    activeFilter === 'all'
      ? content.products.items
      : content.products.items.filter((item) => item.filter === activeFilter);

  return (
    <main className="flex-1">
      {/* 1. Editorial Hero Showcase */}
      <section
        id="top"
        className="bg-navy pb-10 pt-14 text-light-inverse-on-surface sm:pt-16 lg:pb-12"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:gap-12">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col gap-4 lg:col-span-7">
              <p className="font-label text-label-md font-semibold tracking-wider text-dark-secondary">
                {content.hero.eyebrow}
              </p>
              <h1 className="text-balance font-display text-display-lg-mobile font-normal text-white sm:text-5xl lg:text-display-lg">
                {content.hero.title}
              </h1>
            </div>

            <div className="flex flex-col gap-5 lg:col-span-5">
              <p className="text-pretty font-body text-body-lg text-dark-on-surface-variant">
                {content.hero.description}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'form')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-deep-teal px-6 py-3 font-label text-label-lg font-semibold text-white transition-colors duration-150 hover:bg-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{content.hero.primaryCta}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-dark-outline-variant bg-dark-surface-bright px-6 py-3 font-label text-label-lg font-semibold text-white transition-colors duration-150 hover:border-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                >
                  {content.hero.secondaryCta}
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-dark-outline-variant bg-dark-surface-container">
            <ImageWithFallback
              src={HERO_IMAGE}
              alt={content.hero.imageAlt}
              className="h-72 w-full object-cover object-center sm:h-96 lg:h-[440px]"
            />
          </div>

          <WestAfricanAccentStrip />
        </div>
      </section>

      {/* 2. Trust Metrics Band */}
      <section className="border-b border-light-outline-variant bg-mist py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3">
          {content.metrics.map((metric) => (
            <div
              key={metric.title}
              className="flex items-center gap-5 rounded-xl border border-light-outline-variant bg-light-surface p-6"
            >
              <span
                className={`font-display text-display-md tabular-nums ${
                  metric.accent === 'teal' ? 'text-deep-teal' : 'text-navy'
                }`}
              >
                {metric.value}
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-title text-title-md font-semibold text-navy">
                  {metric.title}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {metric.subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Interactive Product Spotlight */}
      <section
        id="range"
        className="border-b border-light-outline-variant bg-light-surface py-16 lg:py-20"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="flex max-w-2xl flex-col gap-3">
              <p className="font-label text-label-md font-semibold tracking-wider text-deep-teal">
                {content.products.eyebrow}
              </p>
              <h2 className="text-balance font-display text-display-md-mobile text-light-on-surface sm:text-display-md">
                {content.products.title}
              </h2>
              <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                {content.products.subtitle}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={content.products.eyebrow}
              className="flex flex-wrap items-center gap-1 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-1"
            >
              {content.products.filters.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-lg px-4 py-1.5 font-label text-label-md font-semibold transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                      isActive
                        ? 'bg-navy text-white shadow-sm'
                        : 'text-light-on-surface-variant hover:text-navy'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="flex h-full flex-col justify-between gap-6 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-6 transition-colors duration-150 hover:border-deep-teal"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-mist text-deep-teal">
                    <ProductIcon icon={product.icon} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-title text-title-md font-semibold text-navy">
                      {product.title}
                    </h3>
                    <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-light-outline-variant pt-4">
                  <p className="font-body text-body-sm text-slate">
                    {product.examples}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contact', 'form', `${product.title}: `)
                    }
                    className="inline-flex w-fit cursor-pointer items-center gap-1.5 font-label text-label-md font-semibold text-deep-teal transition-colors hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
                  >
                    <span>{content.products.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. African Family & Quality Story */}
      <section id="commitments" className="bg-light-background py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-light-outline-variant">
              <ImageWithFallback
                src={FAMILY_PHARMACY_IMAGE}
                alt={content.story.photo1Alt}
                className="h-72 w-full object-cover object-top sm:h-80"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-light-outline-variant">
              <ImageWithFallback
                src={FAMILY_WELLNESS_IMAGE}
                alt={content.story.photo2Alt}
                className="h-72 w-full object-cover object-center sm:h-80"
              />
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-6">
            <p className="font-label text-label-md font-semibold tracking-wider text-deep-teal">
              {content.story.eyebrow}
            </p>
            <h2 className="text-balance font-display text-display-md-mobile text-light-on-surface sm:text-display-md">
              {content.story.title}
            </h2>
            <p className="text-pretty font-body text-body-lg text-light-on-surface-variant">
              {content.story.description}
            </p>

            <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {content.story.commitments.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl border border-light-outline-variant bg-light-surface p-4"
                >
                  <CommitmentIcon icon={item.icon} />
                  <span className="font-label text-label-lg font-semibold text-navy">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Three-Step Ordering & Direct CTA */}
      <section id="order" className="bg-mist py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="flex max-w-xl flex-col gap-2">
              <p className="font-label text-label-md font-semibold tracking-wider text-light-on-secondary-container">
                {content.ordering.eyebrow}
              </p>
              <h2 className="text-balance font-display text-display-md-mobile text-navy sm:text-display-md">
                {content.ordering.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('contact', 'form')}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-light-primary px-6 py-3 font-label text-label-lg font-semibold text-light-on-primary transition-colors duration-150 hover:bg-deep-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              {content.ordering.cta}
            </button>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {content.ordering.steps.map((step) => (
              <article
                key={step.number}
                className="flex h-full flex-col gap-3 rounded-xl border border-light-outline-variant bg-light-surface p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy font-label text-label-sm font-semibold tabular-nums text-white">
                  {step.number}
                </span>
                <h3 className="font-headline text-headline-sm font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="text-pretty font-body text-body-md text-light-on-surface-variant">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
