import Link from "next/link";
import { notFound } from "next/navigation";
import { getProvider } from "@/lib/cms";
import type { ProductRow } from "@/lib/cms/types";
import { saveProduct } from "@/lib/admin/actions";
import { ActionForm } from "@/components/admin/ActionForm";
import { Card, Check, Field, PageTitle, TextArea } from "@/components/admin/ui";

export default async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = getProvider();
  const isNew = id === "new";
  let row: ProductRow | null = null;
  if (!isNew) {
    if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
    row = (await p.findBy("products", "id", id)) as ProductRow | null;
    if (!row) notFound();
  }
  const nextSort = isNew ? ((await p.list("products", "sort")) as ProductRow[]).reduce((m, r) => Math.max(m, r.sort), 0) + 10 : row!.sort;

  return (
    <>
      <PageTitle title={isNew ? "Add a piece" : `Edit ${row!.name}`}>
        <Link href="/admin/products" className="text-[0.9375rem] text-soft hover:text-ink">
          ← All furniture
        </Link>
      </PageTitle>
      <ActionForm action={saveProduct} submit={isNew ? "Add to the site" : "Save changes"}>
        <input type="hidden" name="id" value={row?.id ?? ""} />
        <div className="grid gap-5 lg:grid-cols-[1fr_20rem]">
          <div className="space-y-5">
            <Card title="Words">
              <div className="space-y-4">
                <Field label="Name" name="name" defaultValue={row?.name} required maxLength={80} placeholder="Sofa sets" />
                <TextArea label="One line about it" name="line" defaultValue={row?.line} rows={2} />
                <Field
                  label="Worth asking about"
                  name="ask"
                  defaultValue={row?.ask}
                  hint="Shown in the closer look, e.g. ‘Number of seats and the cushion fabric’."
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Web name" name="slug" defaultValue={row?.slug} hint="Lowercase with dashes. Made from the name if empty." />
                  <Field label="Order" name="sort" type="number" defaultValue={nextSort} hint="Lower numbers come first." />
                </div>
                <Check label="Show on the site" name="visible" defaultChecked={row?.visible ?? true} />
              </div>
            </Card>
            <details className="rounded-[20px] border border-line bg-paper p-5 sm:p-6">
              <summary className="cursor-pointer text-[1.0625rem] font-semibold tracking-tight">Tamil (optional)</summary>
              <p className="mt-1 text-[0.8125rem] text-mute">Kept ready for when the site gets a Tamil switch.</p>
              <div className="mt-4 space-y-4">
                <Field label="Name in Tamil" name="name_ta" defaultValue={row?.name_ta} />
                <TextArea label="Line in Tamil" name="line_ta" defaultValue={row?.line_ta} rows={2} />
                <Field label="Worth asking, in Tamil" name="ask_ta" defaultValue={row?.ask_ta} />
              </div>
            </details>
          </div>
          <Card title="Photo">
            {row?.image_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={row.image_url} alt="" className="mb-4 aspect-[4/3] w-full rounded-xl bg-mist object-cover" />
            )}
            <div className="space-y-4">
              <label className="block">
                <span className="text-[0.8125rem] font-medium">Upload a photo</span>
                <input
                  type="file"
                  name="image_file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  className="mt-1.5 block w-full text-[0.8125rem] file:mr-3 file:rounded-full file:border-0 file:bg-mist file:px-4 file:py-2 file:text-ink"
                />
                <span className="mt-1 block text-[0.75rem] text-mute">JPEG, PNG, WebP or AVIF, up to 4 MB. Replaces the link below.</span>
              </label>
              <Field label="Or a photo link" name="image_url" type="url" defaultValue={row?.image_url} placeholder="https://" />
              <TextArea label="What the photo shows" name="image_alt" defaultValue={row?.image_alt} rows={2} required hint="Read out to people using screen readers." />
              <Field label="Photo credit" name="image_credit" defaultValue={row?.image_credit} hint="Leave empty for the shop's own photos." />
              <Field label="Credit link" name="image_credit_url" type="url" defaultValue={row?.image_credit_url} />
            </div>
          </Card>
        </div>
      </ActionForm>
    </>
  );
}
