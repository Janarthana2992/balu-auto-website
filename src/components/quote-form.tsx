"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { materials, site } from "@/content/site";
import { useEnquiry } from "./enquiry";
import { emailOk, Field, FileDrop, phoneOk } from "./form-fields";
import { ArrowRight, Check, Mail, Trash, WhatsApp } from "./icons";

type Values = {
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  requirement: string;
  material: string;
  quantity: string;
  message: string;
  consent: boolean;
};

const empty: Values = { name: "", company: "", email: "", phone: "", country: "", requirement: "", material: "", quantity: "", message: "", consent: false };

type Errors = Partial<Record<keyof Values, string>>;

function validate(v: Values, hasList: boolean): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (v.company.trim().length < 2) e.company = "Enter your company name.";
  if (!emailOk(v.email)) e.email = "Enter a valid business email address.";
  if (!phoneOk(v.phone)) e.phone = "Enter a phone number including country code.";
  if (!hasList && v.requirement.trim().length < 5) e.requirement = "Describe the component or add catalogue items to your enquiry list.";
  if (!v.consent) e.consent = "Please confirm so we can reply to your enquiry.";
  return e;
}

export function QuoteForm() {
  const params = useSearchParams();
  const { items, remove, clear, ready } = useEnquiry();
  // Prefill from links elsewhere on the site (?product=, ?process=, ?type=)
  const [v, setV] = useState<Values>(() => {
    const lines: string[] = [];
    const product = params.get("product");
    const process = params.get("process");
    const type = params.get("type");
    if (product) lines.push(product);
    if (process) lines.push(`Process of interest: ${process}`);
    if (type === "custom") lines.push("Custom component to drawing");
    if (type === "documents") lines.push("Request for quality documents / certificates");
    return { ...empty, requirement: lines.join("\n") };
  });
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  // Bring the confirmation panel into view and move focus to it for screen readers.
  useEffect(() => {
    if (!submitted) return;
    doneRef.current?.scrollIntoView({ block: "start" });
    doneRef.current?.focus({ preventScroll: true });
  }, [submitted]);

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV((prev) => ({ ...prev, [k]: val }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const body = useMemo(() => {
    const lines = [
      "REQUEST FOR QUOTATION",
      "",
      `Name: ${v.name}`,
      `Company: ${v.company}`,
      `Email: ${v.email}`,
      `Phone: ${v.phone}`,
      v.country ? `Country: ${v.country}` : null,
      "",
      items.length ? "Catalogue items:" : null,
      ...items.map((i) => `  - ${i.label}`),
      items.length ? "" : null,
      v.requirement ? `Product requirement:\n${v.requirement}` : null,
      v.material ? `Material: ${v.material}` : null,
      v.quantity ? `Quantity: ${v.quantity}` : null,
      files.length ? `Drawings to attach: ${files.map((f) => f.name).join(", ")}` : null,
      v.message ? `\nMessage:\n${v.message}` : null,
    ];
    return lines.filter((l) => l !== null).join("\n");
  }, [v, items, files]);

  const subject = `RFQ from ${v.company || "website"}${items.length ? ` (${items.length} catalogue items)` : ""}`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const whatsapp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(body)}`;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(v, items.length > 0);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"] input, [data-field="${first}"] textarea, [data-field="${first}"] select`);
      el?.focus();
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div ref={doneRef} tabIndex={-1} className="border border-navy-900 bg-white p-7 outline-none lg:p-10">
        <span className="inline-flex size-12 items-center justify-center bg-navy-900 text-amber">
          <Check className="size-6" />
        </span>
        <h2 className="display-3 mt-6 text-navy-900">Your enquiry is ready to send.</h2>
        <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-graphite-600">
          Choose how you would like to send it to our sales team. Your details are filled in for you.
          {files.length > 0 && " Please attach your drawing files to the email before sending."}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={mailto} className="group inline-flex h-14 items-center gap-2.5 rounded-[2px] bg-amber px-7 font-display text-[15px] font-semibold text-navy-950 hover:bg-amber-600">
            <Mail className="size-4" /> Send by email
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center gap-2.5 rounded-[2px] border border-navy-900/25 px-7 font-display text-[15px] font-semibold text-navy-900 hover:bg-navy-900 hover:text-white">
            <WhatsApp className="size-5" /> Send on WhatsApp
          </a>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(body);
                setCopied(true);
                setTimeout(() => setCopied(false), 2500);
              } catch {
                /* clipboard blocked */
              }
            }}
            className="inline-flex h-14 items-center gap-2.5 rounded-[2px] px-4 font-display text-[15px] font-semibold text-navy-900 underline decoration-amber decoration-2 underline-offset-[6px]"
          >
            {copied ? "Copied" : "Copy enquiry text"}
          </button>
        </div>
        <pre className="mt-8 max-h-72 overflow-auto whitespace-pre-wrap border border-steel-200 bg-paper p-5 font-mono text-[13px] leading-relaxed text-graphite-700">{body}</pre>
        <p className="mt-5 border-l-2 border-amber bg-amber/10 px-4 py-3 text-sm text-navy-900">
          Preview build: direct online submission is not connected yet, so the enquiry is handed to your email app or WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap gap-6 text-sm">
          <button type="button" onClick={() => setSubmitted(false)} className="font-medium text-navy-900 underline underline-offset-4">
            Edit enquiry
          </button>
          <button
            type="button"
            onClick={() => {
              setV(empty);
              setFiles([]);
              clear();
              setSubmitted(false);
            }}
            className="font-medium text-graphite-600 underline underline-offset-4"
          >
            Start a new enquiry
          </button>
        </div>
      </div>
    );
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="bg-white">
      {errorCount > 0 && (
        <div role="alert" className="mb-6 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-800">
          Please correct {errorCount} {errorCount === 1 ? "field" : "fields"} below.
        </div>
      )}

      <fieldset>
        <legend className="label flex items-center gap-3 text-graphite-500">
          <span className="text-amber-800">01</span> Your details
        </legend>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field label="Full name" name="name" required error={errors.name}>
            {(p) => <input {...p} type="text" autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} className={`${p.className} h-12`} />}
          </Field>
          <Field label="Company" name="company" required error={errors.company}>
            {(p) => <input {...p} type="text" autoComplete="organization" value={v.company} onChange={(e) => set("company", e.target.value)} className={`${p.className} h-12`} />}
          </Field>
          <Field label="Business email" name="email" required error={errors.email}>
            {(p) => <input {...p} type="email" inputMode="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} className={`${p.className} h-12`} />}
          </Field>
          <Field label="Phone" name="phone" required error={errors.phone} hint="Include country code, e.g. +49 or +91.">
            {(p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} className={`${p.className} h-12`} />}
          </Field>
          <Field label="Country" name="country">
            {(p) => <input {...p} type="text" autoComplete="country-name" value={v.country} onChange={(e) => set("country", e.target.value)} className={`${p.className} h-12`} />}
          </Field>
        </div>
      </fieldset>

      <fieldset className="mt-10 border-t border-steel-200 pt-8">
        <legend className="label flex items-center gap-3 pr-4 text-graphite-500">
          <span className="text-amber-800">02</span> Requirement
        </legend>

        <div id="enquiry-list" className="mt-5 scroll-mt-32 border border-steel-200 bg-paper p-5">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-medium text-navy-900">
              Enquiry list <span className="ml-1 font-mono text-[12px] text-graphite-500">{ready ? items.length : 0} items</span>
            </p>
            {items.length > 0 && (
              <button type="button" onClick={clear} className="text-[13px] font-medium text-graphite-600 underline underline-offset-4 hover:text-red-700">
                Clear all
              </button>
            )}
          </div>
          {items.length === 0 ? (
            <p className="mt-2 text-sm text-graphite-600">
              No catalogue items selected.{" "}
              <Link href="/products" className="font-medium text-navy-900 underline decoration-amber decoration-2 underline-offset-4">
                Browse the catalogue
              </Link>{" "}
              to add part numbers, or describe your requirement below.
            </p>
          ) : (
            <ul className="mt-3 max-h-56 divide-y divide-steel-200 overflow-auto border-y border-steel-200 bg-white">
              {items.map((i) => (
                <li key={i.id} className="flex items-center justify-between gap-3 px-3 py-2">
                  <span className="font-mono text-[13px] text-navy-900">{i.label}</span>
                  <button type="button" aria-label={`Remove ${i.label}`} onClick={() => remove(i.id)} className="inline-flex size-7 shrink-0 items-center justify-center text-graphite-500 hover:text-red-700">
                    <Trash className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field label="Product requirement" name="requirement" required={items.length === 0} error={errors.requirement} hint="Component name, drawing number, key dimensions or thread sizes.">
              {(p) => <textarea {...p} rows={4} value={v.requirement} onChange={(e) => set("requirement", e.target.value)} className={`${p.className} py-3`} />}
            </Field>
          </div>
          <Field label="Material" name="material">
            {(p) => (
              <select {...p} value={v.material} onChange={(e) => set("material", e.target.value)} className={`${p.className} h-12`}>
                <option value="">Select material</option>
                {materials.map((m) => (
                  <option key={m}>{m}</option>
                ))}
                <option>Free-issue material</option>
                <option>Other / to be advised</option>
              </select>
            )}
          </Field>
          <Field label="Quantity" name="quantity" hint="Batch size or annual volume.">
            {(p) => <input {...p} type="text" inputMode="text" value={v.quantity} onChange={(e) => set("quantity", e.target.value)} placeholder="e.g. 5,000 pcs / 60,000 per year" className={`${p.className} h-12`} />}
          </Field>
          <div className="sm:col-span-2">
            <FileDrop label="Technical drawing" hint="PDF, DWG, DXF, STEP, IGES or image files, up to 20 MB each." accept=".pdf,.dwg,.dxf,.step,.stp,.iges,.igs,.png,.jpg,.jpeg,.tif,.tiff,.zip" files={files} onChange={setFiles} />
          </div>
          <div className="sm:col-span-2">
            <Field label="Message" name="message">
              {(p) => <textarea {...p} rows={3} value={v.message} onChange={(e) => set("message", e.target.value)} className={`${p.className} py-3`} />}
            </Field>
          </div>
        </div>
      </fieldset>

      <div className="mt-8 border-t border-steel-200 pt-6" data-field="consent">
        <label className="flex cursor-pointer items-start gap-3 text-[15px] text-graphite-700">
          <input
            type="checkbox"
            checked={v.consent}
            onChange={(e) => set("consent", e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            className="mt-1 size-4 shrink-0 accent-[#0a1a2f]"
          />
          <span>I agree that Balu Auto Components may use these details to respond to my enquiry.</span>
        </label>
        {errors.consent && (
          <p role="alert" className="mt-1.5 pl-7 text-[13px] font-medium text-red-700">
            {errors.consent}
          </p>
        )}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <button type="submit" className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-[2px] bg-amber px-8 font-display text-[15px] font-semibold text-navy-950 transition-colors hover:bg-amber-600">
            Submit enquiry
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
          <p className="text-sm text-graphite-500">Fields marked * are required.</p>
        </div>
      </div>
    </form>
  );
}
