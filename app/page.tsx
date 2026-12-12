import { shop } from "@/lib/shop";
import { Signboard } from "@/components/Signboard";
import { Street } from "@/components/Street";
import { OpenNow } from "@/components/OpenNow";
import { categories } from "@/lib/shop";

const services = [
  { name: "Delivery", text: "Delivery to your home, with same-day delivery available." },
  { name: "Assembly", text: "Cots, beros and sofa beds put together where they will stand." },
  { name: "Pickup", text: "Collect from the showroom, or have it brought out to your vehicle." },
  { name: "Payment", text: "Credit card, debit card or tap-to-pay on your phone." },
];

function CallButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={shop.phoneHref}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-marigold px-5 py-3 font-semibold text-ink transition-colors hover:bg-[#ffc81f] ${className}`}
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
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <a href="#top" className="display text-xl text-board">
          Furniture Street
        </a>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-5">
          <a href="#street" className="hidden px-2 py-1 font-medium hover:text-teak sm:inline">
            Furniture
          </a>
          <a href="#delivery" className="hidden px-2 py-1 font-medium hover:text-teak sm:inline">
            Delivery
          </a>
          <a href="#visit" className="px-2 py-1 font-medium hover:text-teak">
            Visit
          </a>
          <a
            href={shop.phoneHref}
            className="hidden rounded-full bg-board px-4 py-2 font-semibold text-limewash hover:bg-board-deep md:inline-flex"
          >
            Call the showroom
          </a>
        </nav>
      </header>

      <main id="top" className="pb-24 md:pb-0">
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
          <p className="mt-6 px-2 text-sm text-ink/75">
            Rated {shop.rating.score} on Google from {shop.rating.count} reviews.{" "}
            <a href={shop.mapsUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-teak">
              Read them on Google Maps
            </a>
          </p>
        </section>

        <Street />

        <section id="delivery" aria-labelledby="delivery-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 id="delivery-title" className="display text-[clamp(2.4rem,6vw,4.5rem)] text-board">
                From the floor to your home
              </h2>
              <p className="mt-4 max-w-[40ch] text-lg leading-relaxed">
                Pick what you like in the showroom. The rest is handled for you.
              </p>
            </div>
            <dl className="divide-y-2 divide-teak/25 border-y-2 border-teak/25">
              {services.map((s) => (
                <div key={s.name} className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="display text-2xl text-teak">{s.name}</dt>
                  <dd className="text-lg leading-relaxed">{s.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="visit" aria-labelledby="visit-title" className="bg-board text-limewash">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.2fr] md:py-28">
            <div>
              <h2 id="visit-title" className="display text-[clamp(2.4rem,6vw,4.5rem)] text-marigold">
                Visit the showroom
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
            <div className="overflow-hidden rounded-[10px] border-4 border-marigold bg-board-deep">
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
