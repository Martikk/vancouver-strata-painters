"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CircleAlert } from "lucide-react";
import Button from "@/components/ui/Button";
import FormField, { ChoiceGroup } from "@/components/ui/FormField";
import { quoteOptions, site } from "@/content/site";
import { track } from "@/lib/analytics";

const STEPS = [
  { key: "building", title: "Your building" },
  { key: "scope", title: "Scope of work" },
  { key: "timing", title: "Timing" },
  { key: "contact", title: "Your details" },
] as const;

const STEP_FIELDS = [
  ["building_type", "building"],
  ["scope"],
  ["timing"],
  ["name", "email"],
];

type Errors = Record<string, string>;
type Status = "idle" | "submitting" | "success" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns errors for one step only, keyed by field id. */
function validateStep(step: number, data: FormData): Errors {
  const text = (name: string) => String(data.get(name) ?? "").trim();
  const errors: Errors = {};
  if (step === 0) {
    if (!text("building_type")) errors.building_type = "Choose the type of building.";
    if (!text("building")) errors.building = "Enter the building name or address.";
  }
  if (step === 1 && data.getAll("scope").length === 0) {
    errors.scope = "Choose at least one area, or “Not sure yet”.";
  }
  if (step === 2 && !text("timing")) {
    errors.timing = "Choose roughly when you want the work done.";
  }
  if (step === 3) {
    if (!text("name")) errors.name = "Enter your name so we know who to ask for.";
    if (!text("email")) errors.email = "Enter an email so we can send your quote.";
    else if (!EMAIL.test(text("email")))
      errors.email = "That email doesn't look right. Check for a missing @ or domain.";
  }
  return errors;
}

export default function QuoteForm() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [leaving, setLeaving] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const openedAt = useRef(0);
  const moved = useRef(false);

  // With JavaScript running we validate ourselves; without it the browser's
  // own required-field checks still apply and the form posts normally.
  useEffect(() => {
    openedAt.current = Date.now();
    if (formRef.current) formRef.current.noValidate = true;
  }, []);

  // Move focus to the step heading after a step change so keyboard and
  // screen-reader users land at the start of the new step.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [step]);

  useEffect(() => {
    if (status === "success" || status === "error") resultRef.current?.focus();
  }, [status]);

  function focusFirstError(found: Errors) {
    const first = Object.keys(found)[0];
    if (first) document.getElementById(first)?.focus();
  }

  useEffect(() => () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
  }, []);

  function goTo(next: number) {
    if (leaving) return;
    moved.current = true;
    setErrors({});
    setDirection(next < step ? "back" : "forward");
    // The current step fades out briefly before the next one arrives.
    // With reduced motion the swap is immediate.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(next);
      return;
    }
    setLeaving(true);
    leaveTimer.current = setTimeout(() => {
      setStep(next);
      setLeaving(false);
    }, 120);
  }

  function handleNext() {
    if (!formRef.current) return;
    const found = validateStep(step, new FormData(formRef.current));
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstError(found);
      return;
    }
    track("quote_step_complete", { step: step + 1, name: STEPS[step].key });
    goTo(step + 1);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    // Enter in an earlier step advances instead of submitting.
    if (step < STEPS.length - 1) {
      handleNext();
      return;
    }
    const data = new FormData(event.currentTarget);
    const found = validateStep(step, data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstError(found);
      return;
    }

    const payload: Record<string, unknown> = Object.fromEntries(data.entries());
    payload.scope = data.getAll("scope");
    payload.elapsed_ms = Date.now() - openedAt.current;

    setStatus("submitting");
    track("quote_step_complete", { step: STEPS.length, name: STEPS[step].key });
    track("quote_submit");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (response.status === 422) {
        const body = (await response.json().catch(() => null)) as { errors?: Errors } | null;
        setErrors(body?.errors ?? {});
        setStatus("idle");
        track("quote_submit_error", { reason: "validation" });
        return;
      }
      if (!response.ok) throw new Error(`status_${response.status}`);
      setStatus("success");
      track("quote_submit_success");
    } catch (error) {
      setStatus("error");
      track("quote_submit_error", {
        reason: error instanceof Error ? error.name + ":" + error.message : "unknown",
      });
    } finally {
      clearTimeout(timeout);
    }
  }

  if (status === "success") {
    return (
      <div
        ref={resultRef}
        tabIndex={-1}
        role="status"
        className="quote-success flex flex-col items-start gap-3 rounded-md border border-success bg-success-tint p-6 outline-none sm:p-8"
      >
        {/* The tick draws once: a rare moment that earns a little emphasis. */}
        <svg className="success-mark h-9 w-9 text-success" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
          <path
            className="success-tick"
            d="M7.5 12.5l3 3 6-6.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
          />
        </svg>
        <h3 className="text-h3">Request received</h3>
        <p className="max-w-[48ch] text-muted">
          We&apos;ll follow up within one business day to schedule a walkthrough for your
          building.
        </p>
        <Button href="/summary" variant="secondary" track="council_summary" trackLocation="quote_success">
          Get the one-page council summary
        </Button>
      </div>
    );
  }

  const submitting = status === "submitting";
  // Errors returned by the server for fields that are not on the current step.
  const serverErrors = Object.entries(errors).filter(([key]) => !STEP_FIELDS[step].includes(key));

  return (
    <form ref={formRef} action="/api/quote" method="post" onSubmit={handleSubmit} data-dir={direction} data-leaving={leaving || undefined}>
      <noscript>
        <style>{`.quote-step.is-hidden{display:block!important;margin-top:2rem}[data-nojs="hide"]{display:none!important}[data-nojs="show"]{display:inline-flex!important}`}</style>
      </noscript>

      {/* Progress */}
      <div data-nojs="hide">
        <p className="text-small font-semibold text-muted" aria-live="polite">
          Step {step + 1} of {STEPS.length}
        </p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <div
            className="quote-progress-bar h-full w-full rounded-full bg-brand"
            style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }}
          />
        </div>
      </div>

      {status === "error" && (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="alert"
          className="mt-5 flex gap-3 rounded-md border border-error bg-error-tint p-4 outline-none"
        >
          <CircleAlert className="mt-0.5 h-5 w-5 flex-none text-error" aria-hidden="true" />
          <div className="text-small">
            <p className="font-semibold text-ink">
              Your request didn&apos;t send. Nothing you entered has been lost.
            </p>
            <p className="mt-1 text-muted">
              Check your connection and press “Send quote request” again. If it keeps failing,
              call{" "}
              <a className="link" href={site.phoneHref}>
                {site.phoneDisplay}
              </a>{" "}
              or email{" "}
              <a className="link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      {serverErrors.length > 0 && (
        <ul role="alert" className="field-error mt-4 flex-col">
          {serverErrors.map(([key, message]) => (
            <li key={key}>{message}</li>
          ))}
        </ul>
      )}

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_website">Leave this field empty</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Step 1 */}
      <fieldset className={`quote-step mt-6 ${step !== 0 ? "is-hidden" : ""}`} disabled={submitting}>
        <legend className="sr-only">Step 1 of 4: {STEPS[0].title}</legend>
        <StepHeading ref={step === 0 ? headingRef : undefined}>{STEPS[0].title}</StepHeading>
        <div className="mt-5 flex flex-col gap-5">
          <ChoiceGroup
            name="building_type"
            legend="What type of building is it?"
            type="radio"
            options={quoteOptions.buildingTypes}
            error={errors.building_type}
            required
          />
          <div className="grid gap-5 sm:grid-cols-[1fr_10rem]">
            <FormField id="building" label="Building name or address" error={errors.building} required>
              {(control) => <input type="text" autoComplete="street-address" required {...control} />}
            </FormField>
            <FormField id="units" label="Units" hint="A rough count is fine.">
              {(control) => <input type="number" inputMode="numeric" min={1} max={5000} {...control} />}
            </FormField>
          </div>
        </div>
      </fieldset>

      {/* Step 2 */}
      <fieldset className={`quote-step mt-6 ${step !== 1 ? "is-hidden" : ""}`} disabled={submitting}>
        <legend className="sr-only">Step 2 of 4: {STEPS[1].title}</legend>
        <StepHeading ref={step === 1 ? headingRef : undefined}>{STEPS[1].title}</StepHeading>
        <div className="mt-5 flex flex-col gap-5">
          <ChoiceGroup
            name="scope"
            legend="What needs painting? Choose all that apply."
            type="checkbox"
            options={quoteOptions.scopes}
            error={errors.scope}
            required
          />
          <FormField
            id="details"
            label="Anything else we should know?"
            hint="Access limits, bylaws, colour requirements, known problem areas."
          >
            {(control) => <textarea rows={3} maxLength={2000} {...control} />}
          </FormField>
        </div>
      </fieldset>

      {/* Step 3 */}
      <fieldset className={`quote-step mt-6 ${step !== 2 ? "is-hidden" : ""}`} disabled={submitting}>
        <legend className="sr-only">Step 3 of 4: {STEPS[2].title}</legend>
        <StepHeading ref={step === 2 ? headingRef : undefined}>{STEPS[2].title}</StepHeading>
        <div className="mt-5 flex flex-col gap-5">
          <ChoiceGroup
            name="timing"
            legend="When would you like the work done?"
            type="radio"
            options={quoteOptions.timings}
            error={errors.timing}
            required
          />
          <FormField
            id="meeting_date"
            label="Next council meeting"
            hint="If you need the quote in hand by a certain date."
          >
            {(control) => <input type="date" {...control} />}
          </FormField>
        </div>
      </fieldset>

      {/* Step 4 */}
      <fieldset className={`quote-step mt-6 ${step !== 3 ? "is-hidden" : ""}`} disabled={submitting}>
        <legend className="sr-only">Step 4 of 4: {STEPS[3].title}</legend>
        <StepHeading ref={step === 3 ? headingRef : undefined}>{STEPS[3].title}</StepHeading>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <FormField id="name" label="Full name" error={errors.name} required>
            {(control) => <input type="text" autoComplete="name" required {...control} />}
          </FormField>
          <FormField id="role" label="Your role">
            {(control) => (
              <select defaultValue="" {...control}>
                <option value="">Choose your role</option>
                {quoteOptions.roles.map((role) => (
                  <option key={role}>{role}</option>
                ))}
              </select>
            )}
          </FormField>
          <FormField id="email" label="Email" error={errors.email} required>
            {(control) => (
              <input type="email" autoComplete="email" inputMode="email" required {...control} />
            )}
          </FormField>
          <FormField id="phone" label="Phone">
            {(control) => <input type="tel" autoComplete="tel" inputMode="tel" {...control} />}
          </FormField>
        </div>
      </fieldset>

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          {step > 0 && (
            <Button variant="ghost" onClick={() => goTo(step - 1)} disabled={submitting} data-nojs="hide">
              Back
            </Button>
          )}
        </div>
        {step < STEPS.length - 1 && (
          <Button size="lg" onClick={handleNext} data-nojs="hide" className="w-full sm:w-auto">
            Continue
          </Button>
        )}
        <Button
          type="submit"
          size="lg"
          loading={submitting}
          data-nojs="show"
          className={`w-full sm:w-auto ${step < STEPS.length - 1 ? "is-hidden" : ""}`}
        >
          {submitting ? "Sending…" : "Send quote request"}
        </Button>
      </div>
      <p className="mt-4 text-caption text-muted">
        We only use these details to prepare and send your quote.
      </p>
    </form>
  );
}

function StepHeading({
  ref,
  children,
}: {
  ref?: React.Ref<HTMLHeadingElement>;
  children: React.ReactNode;
}) {
  return (
    <h3 ref={ref} tabIndex={-1} className="text-h3 outline-none">
      {children}
    </h3>
  );
}
