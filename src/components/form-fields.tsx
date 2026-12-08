"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { Close, FileDoc, Upload } from "./icons";

const inputBase =
  "w-full rounded-[2px] border bg-white px-3.5 text-[15px] text-navy-900 placeholder:text-graphite-400 transition-colors focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-signal/40";

export function Field({
  label,
  name,
  error,
  hint,
  required,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby": string | undefined; className: string }) => ReactNode;
}) {
  const id = useId();
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div data-field={name}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-sm font-medium text-navy-900">
        <span>
          {label}
          {required && (
            <span className="ml-1 text-amber-800" aria-hidden="true">
              *
            </span>
          )}
        </span>
        {!required && <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-graphite-400">Optional</span>}
      </label>
      <div className="mt-1.5">
        {children({
          id,
          "aria-invalid": Boolean(error),
          "aria-describedby": describedBy,
          className: `${inputBase} ${error ? "border-red-600" : "border-steel-300"}`,
        })}
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-[13px] text-graphite-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[13px] font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

const MAX_MB = 20;

export function FileDrop({
  label,
  hint,
  accept,
  files,
  onChange,
  multiple = true,
}: {
  label: string;
  hint: string;
  accept: string;
  files: File[];
  onChange: (files: File[]) => void;
  multiple?: boolean;
}) {
  const id = useId();
  const ref = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [error, setError] = useState("");

  const add = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list);
    const tooBig = incoming.find((f) => f.size > MAX_MB * 1024 * 1024);
    if (tooBig) {
      setError(`${tooBig.name} is larger than ${MAX_MB} MB.`);
      return;
    }
    setError("");
    const merged = multiple ? [...files, ...incoming.filter((f) => !files.some((x) => x.name === f.name && x.size === f.size))] : incoming.slice(0, 1);
    onChange(merged);
  };

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-sm font-medium text-navy-900">
        <label htmlFor={id}>{label}</label>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-graphite-400">Optional</span>
      </div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          add(e.dataTransfer.files);
        }}
        className={`mt-1.5 flex flex-col items-center justify-center gap-2 rounded-[2px] border border-dashed px-4 py-7 text-center transition-colors ${over ? "border-navy-900 bg-amber/10" : "border-steel-300 bg-paper"}`}
      >
        <Upload className="size-6 text-navy-900" />
        <p className="text-[15px] text-navy-900">
          Drag files here or{" "}
          <button type="button" onClick={() => ref.current?.click()} className="font-semibold underline decoration-amber decoration-2 underline-offset-4">
            browse
          </button>
        </p>
        <p className="text-[13px] text-graphite-500">{hint}</p>
        <input
          ref={ref}
          id={id}
          type="file"
          accept={accept}
          multiple={multiple}
          className="sr-only"
          onChange={(e) => {
            add(e.target.files);
            e.target.value = "";
          }}
        />
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-[13px] font-medium text-red-700">
          {error}
        </p>
      )}
      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((f) => (
            <li key={`${f.name}-${f.size}`} className="flex items-center justify-between gap-3 border border-steel-200 bg-white px-3 py-2 text-sm">
              <span className="flex min-w-0 items-center gap-2.5">
                <FileDoc className="size-4 shrink-0 text-graphite-500" />
                <span className="truncate text-navy-900">{f.name}</span>
                <span className="shrink-0 font-mono text-[12px] text-graphite-400">{(f.size / 1024 / 1024).toFixed(2)} MB</span>
              </span>
              <button type="button" aria-label={`Remove ${f.name}`} onClick={() => onChange(files.filter((x) => x !== f))} className="inline-flex size-7 items-center justify-center text-graphite-500 hover:text-red-700">
                <Close className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const phoneOk = (v: string) => v.replace(/[^\d]/g, "").length >= 7;
