// Plain building blocks for the admin panel. Same monochrome palette as the site, quieter.

export function PageTitle({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-[2rem] font-semibold tracking-tight">{title}</h1>
        {intro && <p className="mt-1 max-w-[60ch] text-[0.9375rem] text-soft">{intro}</p>}
      </div>
      {children}
    </div>
  );
}

export function Card({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-[20px] border border-line bg-paper p-5 sm:p-6 ${className}`}>
      {title && <h2 className="mb-4 text-[1.0625rem] font-semibold tracking-tight">{title}</h2>}
      {children}
    </section>
  );
}

const inputCls =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[0.9375rem] text-ink outline-none transition focus:border-ink focus:ring-2 focus:ring-ink/10";

type FieldProps = {
  label: string;
  name: string;
  hint?: string;
  defaultValue?: string | number | null;
  type?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
  autoComplete?: string;
  step?: string;
  maxLength?: number;
};

export function Field({ label, name, hint, defaultValue, type = "text", className = "", ...rest }: FieldProps) {
  return (
    <label className={`block ${className}`}>
      <span className="text-[0.8125rem] font-medium text-ink">{label}</span>
      <input name={name} type={type} defaultValue={defaultValue ?? ""} className={inputCls} {...rest} />
      {hint && <span className="mt-1 block text-[0.75rem] text-mute">{hint}</span>}
    </label>
  );
}

export function TextArea({
  label,
  name,
  hint,
  defaultValue,
  rows = 3,
  required,
  className = "",
}: {
  label: string;
  name: string;
  hint?: string;
  defaultValue?: string | null;
  rows?: number;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="text-[0.8125rem] font-medium text-ink">{label}</span>
      <textarea name={name} rows={rows} required={required} defaultValue={defaultValue ?? ""} className={inputCls} />
      {hint && <span className="mt-1 block text-[0.75rem] text-mute">{hint}</span>}
    </label>
  );
}

export function Check({ label, name, defaultChecked }: { label: string; name: string; defaultChecked?: boolean }) {
  return (
    <label className="inline-flex items-center gap-2.5 text-[0.9375rem]">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="size-4 accent-[#1d1d1f]" />
      {label}
    </label>
  );
}

export function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "dark" | "warn" }) {
  const cls =
    tone === "dark" ? "bg-ink text-paper" : tone === "warn" ? "bg-[#fff4e5] text-[#8a4b00]" : "bg-mist text-soft";
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[0.75rem] font-medium ${cls}`}>{children}</span>;
}

export function Notice({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "warn" }) {
  return (
    <div
      className={`mb-6 rounded-2xl px-4 py-3 text-[0.9375rem] leading-snug ${
        tone === "warn" ? "bg-[#fff4e5] text-[#5c3300]" : "bg-mist text-ink"
      }`}
    >
      {children}
    </div>
  );
}

export const btnDark =
  "inline-flex items-center justify-center rounded-full bg-ink px-5 py-2.5 text-[0.9375rem] font-medium text-paper transition hover:bg-black disabled:opacity-50";
export const btnLight =
  "inline-flex items-center justify-center rounded-full bg-mist px-5 py-2.5 text-[0.9375rem] font-medium text-ink transition hover:bg-line disabled:opacity-50";
