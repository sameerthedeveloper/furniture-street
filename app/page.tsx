import { shop } from "@/lib/shop";
import { Signboard } from "@/components/Signboard";
import { Street } from "@/components/Street";
import { OpenNow } from "@/components/OpenNow";
import { categories } from "@/lib/shop";
import { SiteHeader } from "@/components/SiteHeader";
import { Services } from "@/components/Services";
import { Marquee } from "@/components/ui/Marquee";
import { NumberTicker } from "@/components/ui/NumberTicker";
import { RevealText } from "@/components/ui/RevealText";
import { GrainPaths } from "@/components/ui/GrainPaths";

const tickerItems = [
  "Beds & cots",
  "Sofa sets",
  "Sofa beds",
  "Beros",
  "Dressing tables",
  "Ghana teak",
  "Same-day delivery",
  "Assembly at home",
  "Open every day",
];

function CallButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={shop.phoneHref}
      className={`shine inline-flex items-center justify-center gap-2 rounded-full bg-marigold px-5 py-3 font-semibold text-ink transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[#ffc81f] active:translate-y-0 ${className}`}
    >
      <PhoneIcon />
      Call {shop.phoneDisplay}
    </a>
  );
}

function DirectionsButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={shop.directionsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full border-2 border-current px-5 py-[10px] font-semibold transition-colors hover:bg-ink/5 ${className}`}
    >
      Get directions
    </a>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="top" className="pb-24 pt-20 md:pb-0">
        <section className="mx-auto max-w-6xl px-3 sm:px-8" aria-label="Furniture Street showroom">
          <Signboard />
          <div className="mt-8 grid gap-6 px-2 md:grid-cols-[1.3fr_1fr] md:items-end">
            <p className="max-w-[40ch] text-[clamp(1.3rem,2.4vw,1.7rem)] leading-snug">
              A furniture showroom in Manali for beds, sofas, beros and dressing tables, in Ghana teak and coloured wood.
            </p>
            <div className="flex flex-col gap-4 md:items-end">
              <div className="flex flex-wrap gap-3">
                <CallButton />
                <DirectionsButton className="text-board" />
              </div>
              <OpenNow />
            </div>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-teak/20 md:grid-cols-4">
            <div className="bg-limewash p-5">
              <dt className="text-sm text-ink/70">Google rating</dt>
              <dd className="display mt-1 text-4xl text-board">
                <NumberTicker value={shop.rating.value} decimals={1} />
                <span className="text-marigold"> ★</span>
              </dd>
            </div>
            <div className="bg-limewash p-5">
              <dt className="text-sm text-ink/70">Reviews on Google</dt>
              <dd className="display mt-1 text-4xl text-board">
                <span className="text-xl text-ink/60">nearly </span>
                <NumberTicker value={shop.rating.reviews} />
              </dd>
            </div>
            <div className="bg-limewash p-5">
              <dt className="text-sm text-ink/70">Kinds of furniture</dt>
              <dd className="display mt-1 text-4xl text-board">
                <NumberTicker value={categories.length} />
              </dd>
            </div>
            <div className="bg-limewash p-5">
              <dt className="text-sm text-ink/70">Open</dt>
              <dd className="display mt-1 text-2xl leading-tight text-board">
                10 AM to 8:30 PM
                <span className="block text-base font-medium text-ink/70">every day</span>
              </dd>
            </div>
          </dl>
          <p className="mt-3 px-2 text-sm text-ink/75">
            <a href={shop.mapsUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-teak">
              Read the reviews on Google Maps
            </a>
          </p>
        </section>

        <div className="mt-12 overflow-hidden py-4">
          <div className="-mx-4 -rotate-1">
            <Marquee items={tickerItems} />
          </div>
        </div>

        <Street />

        <section id="delivery" aria-labelledby="delivery-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <div className="md:sticky md:top-28 md:self-start">
              <h2 id="delivery-title" className="display text-[clamp(2.4rem,6vw,4.5rem)] text-board">
                <RevealText text="From the floor to your home" />
              </h2>
              <p className="mt-4 max-w-[40ch] text-lg leading-relaxed">
                Pick what you like in the showroom. The rest is handled for you.
              </p>
            </div>
            <Services />
          </div>
        </section>

        <section id="visit" aria-labelledby="visit-title" className="relative overflow-hidden bg-board text-limewash">
          <GrainPaths className="text-marigold/30" />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.2fr] md:py-28">
            <div>
              <h2 id="visit-title" className="display text-[clamp(2.4rem,6vw,4.5rem)] text-marigold">
                <RevealText text="Visit the showroom" />
              </h2>
              <div className="mt-8 space-y-6 text-lg">
                <div>
                  <h3 className="font-semibold text-marigold">Address</h3>
                  <address className="mt-1 not-italic leading-relaxed">
                    {shop.addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </div>
                <div>
                  <h3 className="font-semibold text-marigold">Hours</h3>
                  <p className="mt-1">{shop.hours.label}</p>
                  <p className="mt-1 text-base text-limewash/75">Weekday mornings are quieter. Weekend evenings are busiest.</p>
                  <div className="mt-3">
                    <OpenNow tone="dark" />
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <CallButton />
                  <DirectionsButton className="text-limewash hover:bg-limewash/10" />
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-[10px] border-4 border-marigold bg-board-deep shadow-[0_0_0_8px_rgba(244,180,0,0.12),0_30px_60px_-30px_rgba(0,0,0,0.6)]">
              <iframe
                title="Map showing Furniture Street on Parthasarathy Street, Manali"
                src={shop.mapEmbed}
                className="h-[22rem] w-full md:h-full md:min-h-[28rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-board-deep text-limewash/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm sm:px-8 md:flex-row md:items-start md:justify-between">
          <p className="max-w-[60ch]">
            <strong className="font-semibold text-marigold">Concept design.</strong> This is a website concept made by{" "}
            <a href="https://mohamedsameer.tech" className="underline underline-offset-2 hover:text-marigold">
              Sameer
            </a>{" "}
            for Furniture Street. It is not the shop&apos;s official website. Details are from the shop&apos;s public Google listing.
            The furniture photos are free stock images from Unsplash, not the shop&apos;s own products, and stand in until real
            showroom photos are added.
            <span className="mt-2 block text-limewash/60">
              Photos:{" "}
              {categories.map((c, i) => (
                <span key={c.slug}>
                  <a href={c.photo.page} className="underline underline-offset-2 hover:text-marigold">
                    {c.photo.credit}
                  </a>
                  {i < categories.length - 1 ? ", " : "."}
                </span>
              ))}
            </span>
          </p>
          <p>
            {shop.name}, Manali, Chennai
            <br />
            <a href={shop.phoneHref} className="hover:text-marigold">
              {shop.phoneDisplay}
            </a>
          </p>
        </div>
      </footer>

      {/* thumb-reach actions on phones */}
      <div className="fixed inset-x-0 bottom-0 z-20 flex gap-3 border-t border-ink/10 bg-limewash/95 p-3 backdrop-blur md:hidden">
        <a href={shop.phoneHref} className="flex-1 rounded-full bg-marigold py-3 text-center font-semibold text-ink">
          Call
        </a>
        <a
          href={shop.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-full bg-board py-3 text-center font-semibold text-limewash"
        >
          Directions
        </a>
      </div>
    </>
  );
}
