"use client";

import { useRef, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { emailOk, Field, FileDrop, phoneOk } from "./form-fields";
import { ArrowRight, Check, Mail } from "./icons";

type Values = { name: string; email: string; phone: string; location: string; role: string; experience: string };
const empty: Values = { name: "", email: "", phone: "", location: "", role: "", experience: "" };
type Errors = Partial<Record<keyof Values, string>>;

export function CareerForm({ roles }: { roles: string[] }) {
  const [v, setV] = useState<Values>(empty);
  const [cv, setCv] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (k: keyof Values, val: string) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Errors = {};
    if (v.name.trim().length < 2) errs.name = "Enter your name.";
    if (!emailOk(v.email)) errs.email = "Enter a valid email address.";
    if (!phoneOk(v.phone)) errs.phone = "Enter your phone number.";
    if (!v.role) errs.role = "Select the role you are applying for.";
    if (v.experience.trim().length < 10) errs.experience = "Give a brief outline of your experience.";
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"] input, [data-field="${first}"] textarea, [data-field="${first}"] select`)?.focus();
      return;
    }
    setDone(true);
  };

  const body = [
    "JOB APPLICATION",
    "",
    `Role: ${v.role}`,
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    `Phone: ${v.phone}`,
    v.location ? `Town / region: ${v.location}` : null,
    "",
    `Experience:\n${v.experience}`,
    cv.length ? `\nCV to attach: ${cv[0].name}` : null,
  ]
    .filter((l) => l !== null)
    .join("\n");
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Application: ${v.role} - ${v.name}`)}&body=${encodeURIComponent(body)}`;

  if (done) {
    return (
      <div className="border border-navy-900 bg-white p-7 lg:p-9">
        <span className="inline-flex size-12 items-center justify-center bg-navy-900 text-amber">
          <Check className="size-6" />
        </span>
        <h3 className="display-3 mt-6 text-navy-900">Your application is ready to send.</h3>
        <p className="mt-3 text-[17px] leading-relaxed text-graphite-600">
          Open the prepared email and {cv.length ? "attach your CV" : "attach your current CV"} before sending it to us.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <a href={mailto} className="group inline-flex h-14 items-center gap-2.5 rounded-[2px] bg-amber px-7 font-display text-[15px] font-semibold text-navy-950 hover:bg-amber-600">
            <Mail className="size-4" /> Send application by email
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <button type="button" onClick={() => setDone(false)} className="text-sm font-medium text-navy-900 underline underline-offset-4">
            Edit application
          </button>
        </div>
        <p className="mt-6 border-l-2 border-amber bg-amber/10 px-4 py-3 text-sm text-navy-900">Preview build: direct online submission is not connected yet, so the application is handed to your email app.</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" required error={errors.name}>
          {(p) => <input {...p} type="text" autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} className={`${p.className} h-12`} />}
        </Field>
        <Field label="Email address" name="email" required error={errors.email}>
          {(p) => <input {...p} type="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} className={`${p.className} h-12`} />}
        </Field>
        <Field label="Phone number" name="phone" required error={errors.phone}>
          {(p) => <input {...p} type="tel" autoComplete="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} className={`${p.className} h-12`} />}
        </Field>
        <Field label="Town / region" name="location">
          {(p) => <input {...p} type="text" autoComplete="address-level2" value={v.location} onChange={(e) => set("location", e.target.value)} className={`${p.className} h-12`} />}
        </Field>
        <div className="sm:col-span-2">
          <Field label="Role applied for" name="role" required error={errors.role}>
            {(p) => (
              <select {...p} value={v.role} onChange={(e) => set("role", e.target.value)} className={`${p.className} h-12`}>
                <option value="">Select a vacancy</option>
                {roles.map((r) => (
                  <option key={r}>{r}</option>
                ))}
                <option>Other / general application</option>
              </select>
            )}
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Outline of your experience" name="experience" required error={errors.experience} hint="Machines you have set or operated, years of experience, current employer.">
            {(p) => <textarea {...p} rows={5} value={v.experience} onChange={(e) => set("experience", e.target.value)} className={`${p.className} py-3`} />}
          </Field>
        </div>
        <div className="sm:col-span-2">
          <FileDrop label="Attach CV" hint="PDF or Word document, up to 20 MB." accept=".pdf,.doc,.docx" files={cv} onChange={setCv} multiple={false} />
        </div>
      </div>
      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-[2px] bg-navy-900 px-8 font-display text-[15px] font-semibold text-white hover:bg-navy-700">
          Submit application
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </button>
        <p className="text-sm text-graphite-500">Fields marked * are required.</p>
      </div>
    </form>
  );
}
