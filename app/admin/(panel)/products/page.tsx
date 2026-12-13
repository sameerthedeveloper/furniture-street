import Link from "next/link";
import { getProvider } from "@/lib/cms";
import type { ProductRow } from "@/lib/cms/types";
import { deleteProduct, moveProduct } from "@/lib/admin/actions";
import { ConfirmButton } from "@/components/admin/ActionForm";
import { Badge, Notice, PageTitle, btnDark } from "@/components/admin/ui";

export default async function Products({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { saved } = await searchParams;
  const rows = (await getProvider().list("products", "sort")) as ProductRow[];

  return (
    <>
      <PageTitle title="Furniture" intro="Each piece is a tile in the collection. Order here is the order on the site.">
        <Link href="/admin/products/new" className={btnDark}>
          Add a piece
        </Link>
      </PageTitle>
      {saved && <Notice>Saved. The site shows the change now.</Notice>}
      {rows.length === 0 && <Notice tone="warn">Nothing here yet, so the site shows its starter furniture.</Notice>}
      <ul className="overflow-hidden rounded-[20px] border border-line bg-paper">
        {rows.map((r, i) => (
          <li key={r.id} className="flex items-center gap-4 border-b border-line p-3 last:border-0 sm:p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.image_url} alt="" className="size-16 shrink-0 rounded-xl bg-mist object-cover" />
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-2 font-semibold tracking-tight">
                {r.name}
                {!r.visible && <Badge tone="warn">Hidden</Badge>}
              </p>
              <p className="truncate text-[0.875rem] text-soft">{r.line}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <form action={moveProduct}>
                <input type="hidden" name="id" value={r.id} />
                <input type="hidden" name="dir" value="up" />
                <button type="submit" disabled={i === 0} aria-label={`Move ${r.name} up`} className="grid size-9 place-items-center rounded-full hover:bg-mist disabled:opacity-30">
                  ↑
                </button>
              </form>
              <form action={moveProduct}>
                <input type="hidden" name="id" value={r.id} />
                <input type="hidden" name="dir" value="down" />
                <button type="submit" disabled={i === rows.length - 1} aria-label={`Move ${r.name} down`} className="grid size-9 place-items-center rounded-full hover:bg-mist disabled:opacity-30">
                  ↓
                </button>
              </form>
              <Link href={`/admin/products/${r.id}`} className="rounded-full px-3 py-1.5 text-[0.875rem] hover:bg-mist">
                Edit
              </Link>
              <form action={deleteProduct}>
                <input type="hidden" name="id" value={r.id} />
                <ConfirmButton
                  label="Delete"
                  question={`Delete "${r.name}" from the site? This can't be undone.`}
                  className="rounded-full px-3 py-1.5 text-[0.875rem] text-[#b00020] hover:bg-mist"
                />
              </form>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
