"use client";

import Image from "next/image";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { site, type QuoteFormData, type SectionProps } from "@/data";
import Reveal from "../ui/Reveal";
import { emptyQuote, quoteFields, validateQuote, type QuoteErrors, type QuoteInput } from "../../lib/validation";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; reference: string } | { kind: "error"; message: string };


export default function QuoteForm({ data = site.quote }: SectionProps<QuoteFormData>) {
  const fields = quoteFields(data.fields);
  const [values, setValues] = useState<QuoteInput>(emptyQuote);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof QuoteInput, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (touched[e.target.name as keyof QuoteInput]) setErrors(validateQuote(next));
  };

  const onBlur = (name: keyof QuoteInput) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validateQuote(values));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validateQuote(values);
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])));
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`quote-${first}`)?.focus();
      return;
    }
    // Static site: no API call. The request is confirmed in the browser only.
    setStatus({ kind: "sent", reference: `${data.referencePrefix}-${Date.now().toString(36).toUpperCase()}` });
    setValues(emptyQuote);
    setTouched({});
  };

  const show = (n: keyof QuoteInput) => (touched[n] ? errors[n] : undefined);
  const inputCls = (n: keyof QuoteInput) =>
    `mt-1 w-full rounded-sm border bg-white px-3 py-2 text-sm leading-5 text-ink outline-none transition placeholder:text-ink/35 focus:ring-2 ${
      show(n) ? "border-red-500 focus:ring-red-200" : "border-ink/15 focus:border-brand focus:ring-brand/20"
    }`;

  return (
    <section id="quote" className="relative isolate overflow-hidden py-8 sm:py-12">
      <Image src={data.bgImage} alt="" fill sizes="100vw" className="animate-slow-zoom -z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/45 to-black/25" />
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
        <Reveal variant="left" className="text-white lg:col-span-4">
          <p className="text-xs font-medium tracking-[0.25em] text-white/70 uppercase">{data.badge}</p>
          <h2 className="mt-2 text-3xl tracking-tight sm:text-4xl lg:text-5xl">{data.title}</h2>
          <p className="mt-2.5 text-sm text-white/80 sm:text-base">{data.description}</p>
        </Reveal>

        <Reveal variant="right" delay={150} className="lg:col-span-8">
        <form noValidate onSubmit={onSubmit} className="rounded-sm bg-white p-4 shadow-2xl sm:p-5" aria-describedby="quote-status">
          {status.kind === "sent" ? (
            <div className="py-6 text-center" role="status">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl text-green-700">✓</div>
              <h3 className="mt-3 text-xl font-medium">{data.success.title}</h3>
              <p className="mt-1.5 text-sm text-ink/70">
                Reference <strong>{status.reference}</strong>. {data.success.text}
              </p>
              <button type="button" onClick={() => setStatus({ kind: "idle" })} className="mt-4 rounded-sm bg-brand px-5 py-2.5 text-sm font-medium text-white uppercase hover:bg-brand-light">
                {data.success.buttonLabel}
              </button>
            </div>
          ) : (
            <>
              <div className="grid gap-x-3 gap-y-2.5 sm:grid-cols-2 md:grid-cols-3">
                {fields.map((f) => (
                  <div key={f.name}>
                    <label htmlFor={`quote-${f.name}`} className="block text-xs font-medium text-ink/85">
                      {f.label} <span className="text-brand">*</span>
                    </label>
                    <input
                      id={`quote-${f.name}`}
                      name={f.name}
                      type={f.type}
                      inputMode={f.type === "number" ? "decimal" : undefined}
                      min={f.type === "number" ? 0 : undefined}
                      placeholder={f.placeholder}
                      autoComplete={f.autoComplete}
                      value={values[f.name]}
                      onChange={onChange}
                      onBlur={() => onBlur(f.name)}
                      aria-invalid={Boolean(show(f.name))}
                      aria-describedby={show(f.name) ? `quote-${f.name}-error` : undefined}
                      className={inputCls(f.name)}
                    />
                    {show(f.name) && (
                      <p id={`quote-${f.name}-error`} className="mt-0.5 text-xs text-red-600">
                        {show(f.name)}
                      </p>
                    )}
                  </div>
                ))}
                <div className="md:col-span-1">
                  <label htmlFor="quote-cargoType" className="block text-xs font-medium text-ink/85">
                    {data.cargo.label} <span className="text-brand">*</span>
                  </label>
                  <select
                    id="quote-cargoType"
                    name="cargoType"
                    value={values.cargoType}
                    onChange={onChange}
                    onBlur={() => onBlur("cargoType")}
                    aria-invalid={Boolean(show("cargoType"))}
                    aria-describedby={show("cargoType") ? "quote-cargoType-error" : undefined}
                    className={inputCls("cargoType")}
                  >
                    <option value="">{data.cargo.placeholder}</option>
                    {data.cargo.options.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {show("cargoType") && (
                    <p id="quote-cargoType-error" className="mt-0.5 text-xs text-red-600">
                      {show("cargoType")}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-2 md:col-span-2">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="quote-message" className="text-xs font-medium text-ink/85">
                      {data.message.label} <span className="text-ink/50">(optional)</span>
                    </label>
                    <span className="text-[11px] text-ink/50">{values.message.length}/{data.message.maxLength}</span>
                  </div>
                  <textarea
                    id="quote-message"
                    name="message"
                    rows={1}
                    maxLength={data.message.maxLength}
                    value={values.message}
                    onChange={onChange}
                    onBlur={() => onBlur("message")}
                    aria-invalid={Boolean(show("message"))}
                    className={`${inputCls("message")} min-h-[38px] resize-y`}
                    placeholder={data.message.placeholder}
                  />
                </div>
              </div>
              <p id="quote-status" role="alert" className={status.kind === "error" ? "mt-2 text-xs text-red-600" : "sr-only"}>
                {status.kind === "error" ? status.message : ""}
              </p>
              <button
                type="submit"
                disabled={status.kind === "sending"}
                className="mt-3 w-full rounded-sm bg-brand px-5 py-2.5 text-sm font-medium tracking-wide text-white uppercase transition hover:bg-brand-light disabled:opacity-60"
              >
                {status.kind === "sending" ? "Sending…" : data.submitLabel}
              </button>
            </>
          )}
        </form>
        </Reveal>
      </div>
    </section>
  );
}
