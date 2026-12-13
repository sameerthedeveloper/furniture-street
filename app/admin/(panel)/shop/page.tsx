import { getProvider } from "@/lib/cms";
import type { AskRow, SettingsRow } from "@/lib/cms/types";
import { shopToSettings } from "@/lib/cms/mapping";
import { staticContent } from "@/lib/shop";
import { saveAsks, saveSettings } from "@/lib/admin/actions";
import { ActionForm } from "@/components/admin/ActionForm";
import { Card, Field, Notice, PageTitle, TextArea } from "@/components/admin/ui";

export default async function ShopAdmin() {
  const p = getProvider();
  const saved = (await p.findBy("shop_settings", "id", 1)) as SettingsRow | null;
  const s = saved ?? shopToSettings(staticContent.shop);
  const asks = (await p.list("common_asks", "sort")) as AskRow[];
  const askText = (asks.length ? asks.map((a) => a.label) : staticContent.commonAsks.map((a) => a.en)).join("\n");

  return (
    <>
      <PageTitle title="Shop details" intro="Phone, address, hours and the Google rating used across the site." />
      {!saved && <Notice tone="warn">Not saved yet. These are the starter details; saving stores them in the database.</Notice>}
      <ActionForm action={saveSettings} submit="Save shop details">
        <div className="space-y-5">
          <Card title="Contact">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Shop name" name="name" defaultValue={s.name} required />
              <Field label="Shop name in Tamil" name="name_ta" defaultValue={s.name_ta} />
              <Field label="Phone as shown" name="phone_display" defaultValue={s.phone_display} required hint="e.g. 044 2594 2591" />
              <Field label="Phone for calling" name="phone_e164" defaultValue={s.phone_e164} required hint="With country code, e.g. +914425942591" />
              <TextArea label="Address, one line per row" name="address_lines" defaultValue={s.address_lines.join("\n")} rows={3} required />
              <TextArea label="Address in Tamil" name="address_lines_ta" defaultValue={(s.address_lines_ta ?? []).join("\n")} rows={3} />
            </div>
          </Card>
          <Card title="Opening hours">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Opens at" name="open_time" type="time" defaultValue={s.open_time} required />
              <Field label="Closes at" name="close_time" type="time" defaultValue={s.close_time} required />
              <Field label="Hours, in words" name="hours_label" defaultValue={s.hours_label} required />
              <Field label="Hours in Tamil" name="hours_label_ta" defaultValue={s.hours_label_ta} />
            </div>
            <p className="mt-3 text-[0.75rem] text-mute">The ‘Open now’ badge uses these times, in Chennai time.</p>
          </Card>
          <Card title="Google rating">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Rating out of 5" name="rating_score" type="number" step="0.1" defaultValue={s.rating_score} />
              <Field label="Number of reviews" name="rating_count" type="number" defaultValue={s.rating_count} />
              <Field label="Count, in words" name="rating_count_label" defaultValue={s.rating_count_label} hint="e.g. nearly 14,000" />
            </div>
            <p className="mt-3 text-[0.75rem] text-mute">Copy these from the shop's Google listing so the site matches it.</p>
          </Card>
          <Card title="Map and links">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Latitude" name="lat" type="number" step="any" defaultValue={s.lat} />
              <Field label="Longitude" name="lng" type="number" step="any" defaultValue={s.lng} />
              <Field label="Google listing link" name="maps_url" type="url" defaultValue={s.maps_url} className="sm:col-span-2" />
              <Field label="Directions link" name="directions_url" type="url" defaultValue={s.directions_url} className="sm:col-span-2" />
              <Field label="Map embed link" name="map_embed_url" type="url" defaultValue={s.map_embed_url} className="sm:col-span-2" />
            </div>
          </Card>
        </div>
      </ActionForm>

      <Card title="Worth asking about every piece" className="mt-8">
        <ActionForm action={saveAsks} submit="Save list">
          <TextArea label="One per line" name="asks" defaultValue={askText} rows={4} hint="Shown in every closer look, under the piece's own question." />
        </ActionForm>
      </Card>
    </>
  );
}
