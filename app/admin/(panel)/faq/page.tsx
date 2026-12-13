import { getProvider } from "@/lib/cms";
import type { FaqRow } from "@/lib/cms/types";
import { deleteFaq, saveFaq } from "@/lib/admin/actions";
import { ActionForm, ConfirmButton } from "@/components/admin/ActionForm";
import { Badge, Card, Check, Field, Notice, PageTitle, TextArea } from "@/components/admin/ui";

function FaqFields({ f, sort }: { f?: FaqRow; sort: number }) {
  return (
    <div className="space-y-4">
      <input type="hidden" name="id" value={f?.id ?? ""} />
      <Field label="Question" name="question" defaultValue={f?.question} required maxLength={200} />
      <TextArea label="Answer" name="answer" defaultValue={f?.answer} rows={3} required hint="Write {phone} to show the shop's phone number." />
      <div className="flex flex-wrap items-end gap-6">
        <Field label="Order" name="sort" type="number" defaultValue={f?.sort ?? sort} className="w-28" />
        <Check label="Show on the site" name="visible" defaultChecked={f?.visible ?? true} />
      </div>
      <details>
        <summary className="cursor-pointer text-[0.8125rem] text-soft">Tamil (optional)</summary>
        <div className="mt-3 space-y-4">
          <Field label="Question in Tamil" name="question_ta" defaultValue={f?.question_ta} />
          <TextArea label="Answer in Tamil" name="answer_ta" defaultValue={f?.answer_ta} rows={3} />
        </div>
      </details>
    </div>
  );
}

export default async function FaqAdmin() {
  const rows = (await getProvider().list("faqs", "sort")) as FaqRow[];
  const next = rows.reduce((m, r) => Math.max(m, r.sort), 0) + 10;

  return (
    <>
      <PageTitle title="Questions" intro="The ‘Good to know’ section. Tap a question to edit it." />
      {rows.length === 0 && <Notice tone="warn">No questions yet, so the site shows its starter questions.</Notice>}
      <div className="space-y-3">
        {rows.map((f) => (
          <details key={f.id} className="group rounded-[20px] border border-line bg-paper">
            <summary className="flex cursor-pointer items-center justify-between gap-4 p-4 sm:p-5">
              <span className="font-semibold tracking-tight">{f.question}</span>
              {!f.visible && <Badge tone="warn">Hidden</Badge>}
            </summary>
            <div className="border-t border-line p-4 sm:p-5">
              <ActionForm action={saveFaq}>
                <FaqFields f={f} sort={f.sort} />
              </ActionForm>
              <form action={deleteFaq} className="mt-3">
                <input type="hidden" name="id" value={f.id} />
                <ConfirmButton label="Delete this question" question="Delete this question from the site?" className="text-[0.875rem] text-[#b00020] hover:underline" />
              </form>
            </div>
          </details>
        ))}
      </div>
      <Card title="Add a question" className="mt-6">
        <ActionForm action={saveFaq} submit="Add question">
          <FaqFields sort={next} />
        </ActionForm>
      </Card>
    </>
  );
}
