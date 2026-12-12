import { shop, categories } from "@/lib/shop";
import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { Collection } from "@/components/Collection";
import { ScrollStatement } from "@/components/ScrollStatement";
import { OpenNow } from "@/components/OpenNow";
import { NumberTicker } from "@/components/ui/NumberTicker";
import { RevealText } from "@/components/ui/RevealText";
import { FadeIn } from "@/components/ui/FadeIn";

const services = [
  {
    name: "Delivery",
    text: "To your home, with same-day delivery available.",
    icon: "M3 6h11v9H3zM14 9h4l3 3v3h-7zM5 18a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M16 18a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0",
  },
  {
    name: "Assembly",
    text: "Cots, beros and sofa beds put together where they will stand.",
    icon: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z",
  },
  {
    name: "Pickup",
    text: "Collect from the showroom, or have it brought out to your vehicle.",
    icon: "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8",
  },
  {
    name: "Payment",
    text: "Credit card, debit card or tap-to-pay on your phone.",
    icon: "M3 6h18v12H3zM3 10h18M7 15h4",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="top" className="pb-24 md:pb-0">
        <Hero />

        {/* quiet facts */}
        <section aria-label="At a glance" className="mx-auto max-w-[64rem] px-5 pt-20 sm:pt-28">
          <dl className="grid grid-cols-2 gap-y-10 border-t border-line pt-10 md:grid-cols-4">
            {[
              {
                label: "Google rating",
                value: (
                  <>
                    <NumberTicker value={shop.rating.value} decimals={1} />
                    <span className="text-mute"> / 5</span>
                  </>
                ),
              },
              {
                label: "Reviews on Google",
                value: (
                  <>
                    <span className="text-[0.5em] text-mute">nearly </span>
                    <NumberTicker value={shop.rating.reviews} />
                  </>
                ),
              },
              { label: "Kinds of furniture", value: <NumberTicker value={categories.length} /> },
              { label: "Open every day", value: <span className="text-[0.62em]">10 AM – 8:30 PM</span> },
            ].map((s) => (
              <div key={s.label} className="flex flex-col-reverse px-1">
                <dt className="mt-1 text-[0.9375rem] text-soft">{s.label}</dt>
                <dd className="headline text-[clamp(2rem,4.4vw,3rem)]">{s.value}</dd>
              </div>
            ))}
          </dl>
          <a href={shop.mapsUrl} target="_blank" rel="noopener noreferrer" className="chev mt-8 text-[0.9375rem] text-soft hover:text-ink">
            Read the reviews on Google Maps
          </a>
        </section>

        <Collection />

        <section aria-label="How it works" className="mx-auto max-w-[56rem] px-5 py-32 sm:py-48">
          <ScrollStatement text="Choose it on the showroom floor. It's delivered to your home, and put together where it will stand." />
        </section>

        <section id="service" aria-labelledby="service-title" className="bg-mist py-28 sm:py-36">
          <div className="mx-auto max-w-[64rem] px-5">
            <p className="eyebrow">Service</p>
            <h2 id="service-title" className="headline mt-3 max-w-[16ch] text-[clamp(2.4rem,5.5vw,4rem)]">
              <RevealText text="From the floor to your home." />
            </h2>
            <ul className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s, i) => (
                <FadeIn as="li" key={s.name} delay={i * 0.08} className="border-t border-line pt-6">
                  <svg viewBox="0 0 24 24" className="size-7 text-ink" aria-hidden="true">
                    <path d={s.icon} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <h3 className="mt-5 text-[1.3125rem] font-semibold tracking-tight">{s.name}</h3>
                  <p className="mt-2 text-[1.0625rem] leading-relaxed text-soft">{s.text}</p>
                </FadeIn>
              ))}
            </ul>
          </div>
        </section>

        <section id="visit" aria-labelledby="visit-title" className="bg-night text-paper">
          <div className="mx-auto grid max-w-[64rem] gap-14 px-5 py-28 sm:py-36 md:grid-cols-[1fr_1.15fr] md:items-center">
            <div>
              <p className="eyebrow !text-mute">Visit</p>
              <h2 id="visit-title" className="headline mt-3 text-[clamp(2.4rem,5.5vw,4rem)]">
                <RevealText text="Come see the showroom." />
              </h2>
              <dl className="mt-10 space-y-7 text-[1.1875rem]">
                <div>
                  <dt className="text-[0.9375rem] text-mute">Address</dt>
                  <dd className="mt-1 leading-snug">
                    <address className="not-italic">
                      {shop.addressLines.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </address>
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.9375rem] text-mute">Hours</dt>
                  <dd className="mt-1">
                    {shop.hours.label}
                    <span className="mt-1 block text-[0.9375rem] text-mute">
                      Weekday mornings are quieter. Weekend evenings are busiest.
                    </span>
                    <span className="mt-3 block">
                      <OpenNow tone="dark" />
                    </span>
                  </dd>
                </div>
              </dl>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a href={shop.phoneHref} className="btn btn-light">
                  Call {shop.phoneDisplay}
                </a>
                <a href={shop.directionsUrl} target="_blank" rel="noopener noreferrer" className="chev text-paper">
                  Get directions
                </a>
              </div>
            </div>
            <FadeIn className="overflow-hidden rounded-[28px] bg-[#1c1c1e]">
              <iframe
                title="Map showing Furniture Street on Parthasarathy Street, Manali"
                src={shop.mapEmbed}
                className="h-[24rem] w-full grayscale-[1] invert-[0.92] hue-rotate-180 contrast-[0.9] md:h-[30rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </FadeIn>
          </div>
        </section>
      </main>

      <footer className="bg-mist text-[0.75rem] leading-relaxed text-soft">
        <div className="mx-auto max-w-[64rem] px-5 py-8">
          <p className="max-w-[80ch]">
            <span className="font-semibold text-ink">Concept design.</span> This is a website concept made by{" "}
            <a href="https://mohamedsameer.tech" className="underline underline-offset-2 hover:text-ink">
              Sameer
            </a>{" "}
            for Furniture Street. It is not the shop&apos;s official website. Details are from the shop&apos;s public Google listing.
            The furniture photos are free stock images from Unsplash, not the shop&apos;s own products, and stand in until real
            showroom photos are added.
          </p>
          <p className="mt-2">
            Photos:{" "}
            {categories.map((c, i) => (
              <span key={c.slug}>
                <a href={c.photo.page} className="underline underline-offset-2 hover:text-ink">
                  {c.photo.credit}
                </a>
                {i < categories.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
          <div className="mt-5 flex flex-col gap-2 border-t border-line pt-5 sm:flex-row sm:justify-between">
            <p>
              {shop.name} ·{" "}
              <span lang="ta" className="font-[family-name:var(--font-tamil)]">
                {shop.tamilName}
              </span>{" "}
              · Manali, Chennai
            </p>
            <a href={shop.phoneHref} className="hover:text-ink">
              {shop.phoneDisplay}
            </a>
          </div>
        </div>
      </footer>

      {/* thumb-reach actions on phones */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line/70 bg-paper/80 p-3 backdrop-blur-xl md:hidden">
        <a href={shop.phoneHref} className="btn btn-dark flex-1">
          Call
        </a>
        <a href={shop.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn flex-1 bg-mist text-ink">
          Directions
        </a>
      </div>
    </>
  );
}
