import Link from "next/link";
import { getProvider, readAll } from "@/lib/cms";
import { Card, Notice, PageTitle } from "@/components/admin/ui";

export default async function Overview() {
  const p = getProvider();
  const { settings, products, faqs } = await readAll(p);
  const shown = products.filter((x) => x.visible).length;

  const tiles = [
    { label: "Furniture on the site", value: `${shown}`, sub: `${products.length} in total`, href: "/admin/products" },
    { label: "Questions", value: `${faqs.filter((f) => f.visible).length}`, sub: `${faqs.length} in total`, href: "/admin/faq" },
    { label: "Google rating", value: settings?.rating_score?.toFixed(1) ?? "–", sub: settings?.rating_count_label ?? "", href: "/admin/shop" },
  ];

  return (
    <>
      <PageTitle title="Overview" intro="Edit what the website shows. Changes appear on the site as soon as you save." />
      {!settings && (
        <Notice tone="warn">The database has no shop details yet, so the site is showing its built-in starter content.</Notice>
      )}
      <div className="grid gap-4 sm:grid-cols-3">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className="rounded-[20px] border border-line bg-paper p-5 transition hover:border-ink">
            <p className="text-[0.8125rem] text-soft">{t.label}</p>
            <p className="mt-2 text-[2.25rem] font-semibold tracking-tight">{t.value}</p>
            <p className="text-[0.8125rem] text-mute">{t.sub}</p>
          </Link>
        ))}
      </div>
      <Card title="Shop" className="mt-6">
        <dl className="grid gap-4 text-[0.9375rem] sm:grid-cols-3">
          <div>
            <dt className="text-[0.8125rem] text-soft">Phone</dt>
            <dd>{settings?.phone_display ?? "–"}</dd>
          </div>
          <div>
            <dt className="text-[0.8125rem] text-soft">Hours</dt>
            <dd>{settings ? `${settings.open_time} to ${settings.close_time}` : "–"}</dd>
          </div>
          <div>
            <dt className="text-[0.8125rem] text-soft">Storage</dt>
            <dd>{p.kind === "supabase" ? "Supabase" : p.kind === "postgres" ? "AWS (Postgres + S3)" : "Not connected"}</dd>
          </div>
        </dl>
      </Card>
    </>
  );
}
