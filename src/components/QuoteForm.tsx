"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

type Status = "idle" | "submitting" | "success";

type Errors = Partial<Record<"name" | "email" | "building", string>>;

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  function validate(formData: FormData): Errors {
    const nextErrors: Errors = {};
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const building = String(formData.get("building") ?? "").trim();

    if (!name) nextErrors.name = "Enter your name so we know who to ask for.";
    if (!email) {
      nextErrors.email = "Enter an email so we can send your quote.";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!building) nextErrors.building = "Enter the building name or address.";

    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nextErrors = validate(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstErrorField = event.currentTarget.querySelector<HTMLElement>(
        "[data-invalid='true']"
      );
      firstErrorField?.focus();
      return;
    }

    setStatus("submitting");
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-10 text-center"
      >
        <CheckCircle2
          className="h-10 w-10 text-primary"
          strokeWidth={2}
          aria-hidden="true"
        />
        <p className="text-lg font-semibold text-foreground">
          Request received
        </p>
        <p className="max-w-sm text-sm text-muted-foreground">
          We&apos;ll follow up within one business day to schedule a
          walkthrough for your building.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium text-foreground">
          Full name <span className="text-destructive">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          data-invalid={Boolean(errors.name)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className="h-11 rounded-md border border-border bg-white px-3 text-sm text-foreground outline-none transition-colors duration-150 focus:border-primary focus:ring-2 focus:ring-primary/20 aria-[invalid=true]:border-destructive"
        />
        {errors.name && (
          <p id="name-error" className="text-xs text-destructive">
            {errors.name}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-medium text-foreground">
          Work email <span className="text-destructive">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          data-invalid={Boolean(errors.email)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="h-11 rounded-md border border-border bg-white px-3 text-sm text-foreground outline-none transition-colors duration-150 focus:border-primary focus:ring-2 focus:ring-primary/20 aria-[invalid=true]:border-destructive"
        />
        {errors.email && (
          <p id="email-error" className="text-xs text-destructive">
            {errors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="building" className="text-sm font-medium text-foreground">
          Building name / address <span className="text-destructive">*</span>
        </label>
        <input
          id="building"
          name="building"
          type="text"
          data-invalid={Boolean(errors.building)}
          aria-invalid={Boolean(errors.building)}
          aria-describedby={errors.building ? "building-error" : undefined}
          className="h-11 rounded-md border border-border bg-white px-3 text-sm text-foreground outline-none transition-colors duration-150 focus:border-primary focus:ring-2 focus:ring-primary/20 aria-[invalid=true]:border-destructive"
        />
        {errors.building && (
          <p id="building-error" className="text-xs text-destructive">
            {errors.building}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="units" className="text-sm font-medium text-foreground">
          Approx. number of units
        </label>
        <input
          id="units"
          name="units"
          type="number"
          min={1}
          placeholder="e.g. 48"
          className="h-11 rounded-md border border-border bg-white px-3 text-sm text-foreground outline-none transition-colors duration-150 focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        <p className="text-xs text-muted-foreground">
          Helps us estimate crew size and timeline.
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="timeline" className="text-sm font-medium text-foreground">
          Target start date
        </label>
        <input
          id="timeline"
          name="timeline"
          type="date"
          className="h-11 rounded-md border border-border bg-white px-3 text-sm text-foreground outline-none transition-colors duration-150 focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="message" className="text-sm font-medium text-foreground">
          Project details
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Suite turnovers, common areas, full exterior — whatever you're planning."
          className="rounded-md border border-border bg-white px-3 py-2 text-sm text-foreground outline-none transition-colors duration-150 focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-md bg-accent px-6 text-sm font-semibold text-accent-foreground shadow-sm transition-colors duration-200 hover:bg-sky-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? "Sending request…" : "Send Quote Request"}
        </button>
      </div>
    </form>
  );
}
