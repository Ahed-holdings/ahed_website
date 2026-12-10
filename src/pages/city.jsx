import { Link, useLocation } from "react-router";
import { Cpu, Factory, House, Plus, Rocket, TrendingUp } from "lucide-react";
import { Image } from "@/components/image";
import { PageMeta } from "@/components/layout/page-meta";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink, cardClass, cx, delay, Eyebrow, LinkArrow, muted, Section, SectionHead } from "@/components/ui";
import { cityByPath } from "@/lib/cities";
import { serviceHref, services } from "@/lib/site";
import NotFoundPage from "./not-found";

const icons = { growth: TrendingUp, family: House, industry: Factory, tech: Cpu, venture: Rocket };
const num = (i) => String(i + 1).padStart(2, "0");

/**
 * Photo card: the service photo fills the card under a navy shade (darkest at the bottom, behind the text),
 * like the Insights cards. 5 cards: 2 wide on the first row, 3 on the second (lg).
 */
function ServicePhotoCard({ service, wide }) {
  return (
    <Link
      to={serviceHref(service.slug)}
      data-inverse
      className={cx(
        cardClass,
        "relative isolate flex min-h-[260px] flex-col justify-end overflow-hidden text-inverse-foreground sm:min-h-[300px]",
        wide ? "lg:col-span-3" : "lg:col-span-2",
      )}
    >
      <Image
        src={service.image}
        sizes={wide ? "(min-width: 1080px) 50vw, (min-width: 640px) 50vw, 100vw" : "(min-width: 1080px) 33vw, (min-width: 640px) 50vw, 100vw"}
        alt={service.imageAlt ?? ""}
        fill
        className="-z-20 object-cover transition-transform duration-900 ease-out-expo group-hover:scale-105"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-inverse from-30% via-inverse/75 to-inverse/25"
      />
      <div className="grid gap-2 p-6 sm:p-7">
        <h3 className="text-h3 transition-colors duration-280 group-hover:text-inverse-accent">{service.title}</h3>
        <p className="text-inverse-foreground/80">{service.text}</p>
        <LinkArrow inCard className="pt-2">
          Explore service
        </LinkArrow>
      </div>
    </Link>
  );
}

/**
 * City landing page for local search (/business-consultant-kochi, …). One template; all text comes from
 * src/lib/cities.js. Hidden data (breadcrumbs, a ProfessionalService for the city, the FAQ as FAQPage) is added at
 * build time in scripts/prerender.mjs.
 */
export default function CityPage() {
  const city = cityByPath(useLocation().pathname);
  if (!city) return <NotFoundPage />;

  const cityServices = city.services.map((s) => ({ ...services.find((x) => x.slug === s.slug), text: s.text }));

  return (
    <>
      <PageMeta title={city.metaTitle} description={city.metaDescription} />
      <PageHero eyebrow={city.hero.eyebrow} title={city.hero.title} lead={city.hero.lead}>
        <ButtonLink href="/contact" variant="primary">
          Discuss Your Business
        </ButtonLink>
        <ButtonLink href="/services" variant="ghostLight" arrow={false}>
          Explore Our Services
        </ButtonLink>
      </PageHero>

      {/* Growing a business in the city: one statement */}
      <Section compact>
        <div className="container-page grid items-end gap-6 md:grid-cols-2 md:gap-20">
          <div data-reveal className="grid gap-[18px]">
            <Eyebrow>{city.context.eyebrow}</Eyebrow>
            <h2 className="text-h2 text-balance">{city.context.title}</h2>
          </div>
          <p data-reveal style={delay(100)} className={cx("max-w-[60ch] text-lead text-pretty", muted)}>
            {city.context.text}
          </p>
        </div>
      </Section>

      {/* Who we work with: navy bento (first card tall from lg) */}
      <Section tone="muted">
        <div className="container-page">
          <SectionHead eyebrow={city.audiences.eyebrow} title={city.audiences.title} />
          {/* data-inverse: cardClass turns raised navy (the brand's blue), gold border on hover */}
          <div data-stagger data-inverse className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {city.audiences.items.map((a, i) => {
              const Icon = icons[a.icon];
              const lead = i === 0;
              return (
                <article
                  key={a.title}
                  className={cx(
                    cardClass,
                    "flex flex-col gap-3 p-7 text-inverse-foreground",
                    lead && "sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:justify-end lg:p-9",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      aria-hidden
                      strokeWidth={1.5}
                      className={cx("text-inverse-accent", lead ? "size-9" : "size-7")}
                    />
                    <span className="text-eyebrow font-semibold text-inverse-muted">{num(i)}</span>
                  </div>
                  <h3 className={cx("mt-auto pt-4", lead ? "text-h2" : "text-h4")}>{a.title}</h3>
                  <p className="text-inverse-muted">{a.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </Section>

      {/* How we help: photo cards linking to the service pages */}
      <Section>
        <div className="container-page">
          <SectionHead eyebrow={city.servicesHead.eyebrow} title={city.servicesHead.title} />
          <div data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            {cityServices.map((s, i) => (
              <ServicePhotoCard key={s.slug} service={s} wide={i < 2} />
            ))}
          </div>
        </div>
      </Section>

      {/* Working with us in the city: four short points with a gold rule */}
      <Section tone="inverse" compact>
        <div className="container-page">
          <SectionHead eyebrow={city.approach.eyebrow} title={city.approach.title} />
          <ol data-stagger className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {city.approach.items.map((item, i) => (
              <li key={item.title} className="grid content-start gap-2 border-t-2 border-inverse-accent pt-5">
                <span className="text-eyebrow font-semibold text-inverse-accent">{num(i)}</span>
                <h3 className="text-h3">{item.title}</h3>
                <p className="text-inverse-muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* FAQ: open/close rows (answers stay in the HTML; also hidden data as FAQPage) */}
      <Section>
        <div className="container-page grid items-start gap-10 lg:grid-cols-[380px_1fr] lg:gap-20">
          <div data-reveal className="grid content-start gap-[18px] lg:sticky lg:top-[110px]">
            <Eyebrow>{city.faqHead.eyebrow}</Eyebrow>
            <h2 className="text-h2 text-balance">{city.faqHead.title}</h2>
          </div>
          <div data-reveal className="grid">
            {city.faq.map((item, i) => (
              <details key={item.q} open={i === 0} className="group/faq border-t border-border last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-btn py-5 text-h4 transition-colors duration-280 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-5 shrink-0 text-primary transition-transform duration-280 ease-out-expo group-open/faq:rotate-45"
                  />
                </summary>
                <p className={cx("max-w-[60ch] pb-6 text-pretty", muted)}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand title={city.cta.title} text={city.cta.text} />
    </>
  );
}
