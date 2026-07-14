"use client";

import { ArrowUpRight, CheckCircle2, ImagePlus } from "lucide-react";
import Link from "next/link";
import { FormEvent, useState } from "react";

import { siteConfig } from "@/content/site";

type FormState = "idle" | "submitting" | "success" | "error";

const fieldClass =
  "min-h-13 w-full rounded-[0.4rem] border border-[rgba(201,168,102,.22)] bg-[rgba(201,168,102,.035)] px-4 text-sm text-white placeholder:text-white/65 transition-colors focus:border-[var(--gold-bright)] focus:bg-[rgba(201,168,102,.06)] focus:outline-none";

export function QuoteForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(
      Array.from(data.entries())
        .filter(([key]) => key !== "vehiclePhotos")
        .map(([key, value]) => [key, String(value)]),
    );

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { message?: string };
      setMessage(result.message || "Thank you — your enquiry has been received.");
      if (!response.ok) {
        setState("error");
        return;
      }
      setState("success");
      form.reset();
    } catch {
      setState("error");
      setMessage("The form could not connect. Please contact DR Detailing on Instagram.");
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="name">
          <input id="name" name="name" required autoComplete="name" className={fieldClass} />
        </Field>
        <Field label="Phone" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            required
            autoComplete="tel"
            inputMode="tel"
            className={fieldClass}
          />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" htmlFor="email">
          <input
            id="email"
            name="email"
            required
            type="email"
            autoComplete="email"
            className={fieldClass}
          />
        </Field>
        <Field label="Postcode / area" htmlFor="area">
          <input id="area" name="area" required autoComplete="postal-code" className={fieldClass} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Vehicle make and model" htmlFor="vehicle">
          <input id="vehicle" name="vehicle" required className={fieldClass} />
        </Field>
        <Field label="Service" htmlFor="service">
          <select id="service" name="service" required defaultValue="" className={fieldClass}>
            <option value="" disabled className="bg-[#100f0c]">
              Select a service
            </option>
            <option className="bg-[#100f0c]">Mobile detailing</option>
            <option className="bg-[#100f0c]">Paint correction</option>
            <option className="bg-[#100f0c]">Ceramic coating</option>
            <option className="bg-[#100f0c]">Maintenance detail</option>
            <option className="bg-[#100f0c]">Interior deep clean</option>
            <option className="bg-[#100f0c]">Not sure yet</option>
          </select>
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Preferred date" htmlFor="preferredDate">
          <input id="preferredDate" name="preferredDate" type="date" className={fieldClass} />
        </Field>
        <Field label="Vehicle photos">
          <Link
            href={siteConfig.instagram}
            target="_blank"
            rel="noreferrer"
            className={`${fieldClass} flex items-center gap-3 text-white/72 hover:border-[var(--gold-bright)]`}
          >
            <ImagePlus className="size-4 text-[var(--gold-bright)]" />
            <span>Share reference photos through Instagram</span>
          </Link>
        </Field>
      </div>
      <Field label="What would you like to achieve?" htmlFor="message">
        <textarea id="message" name="message" required rows={6} className={`${fieldClass} py-4`} />
      </Field>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px]"
      />

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-md text-xs leading-5 text-white/65">
          <p>
            After sending your enquiry, you can share reference photos through
            Instagram if they help show the vehicle’s condition.
          </p>
          <p className="mt-2">
            By sending an enquiry, you provide these details so DR Detailing can respond to
            your request. Read the{" "}
            <Link className="text-white underline underline-offset-4" href="/privacy">
              privacy information
            </Link>
            .
          </p>
        </div>
        <button
          type="submit"
          disabled={state === "submitting"}
          className="gold-button group inline-flex min-h-13 w-full shrink-0 items-center justify-center gap-2 rounded-full px-6 text-[0.68rem] font-bold tracking-[0.12em] uppercase transition-opacity disabled:cursor-wait disabled:opacity-55 sm:w-auto"
        >
          {state === "submitting" ? "Sending…" : "Send enquiry"}
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>

      {message && (
        <div
          role={state === "error" ? "alert" : "status"}
          className={`flex items-start gap-3 border p-4 text-sm leading-6 ${
            state === "success"
              ? "border-emerald-300/25 bg-emerald-300/5 text-emerald-100"
              : "border-amber-200/20 bg-amber-200/5 text-amber-50"
          }`}
        >
          <CheckCircle2 className="mt-1 size-4 shrink-0" />
          <p>
            {message}{" "}
            {state === "error" && (
              <Link className="underline underline-offset-4" href={siteConfig.instagram} target="_blank">
                Open Instagram
              </Link>
            )}
          </p>
        </div>
      )}
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      {htmlFor ? (
        <label htmlFor={htmlFor} className="text-[0.64rem] font-bold tracking-[0.13em] text-[var(--gold-bright)] uppercase">
          {label}
        </label>
      ) : (
        <p className="text-[0.64rem] font-bold tracking-[0.13em] text-[var(--gold-bright)] uppercase">
          {label}
        </p>
      )}
      {children}
    </div>
  );
}
