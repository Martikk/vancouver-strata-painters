import type { ReactNode } from "react";
import { CircleAlert } from "lucide-react";

export type ControlProps = {
  id: string;
  name: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
  "aria-required": boolean | undefined;
  className: string;
};

/**
 * Label, control, hint and error wired together. The control is passed
 * as a function so any input, select or textarea gets the right ids.
 */
export default function FormField({
  id,
  label,
  hint,
  error,
  required = false,
  className = "",
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: (control: ControlProps) => ReactNode;
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="field-label">
        {label}
        {!required && <span className="ml-1 font-normal text-muted">(optional)</span>}
      </label>
      {children({
        id,
        name: id,
        "aria-invalid": Boolean(error),
        "aria-describedby": [errorId, hintId].filter(Boolean).join(" ") || undefined,
        "aria-required": required || undefined,
        className: "field-input",
      })}
      {hint && (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      )}
      {error && <FieldError id={errorId!}>{error}</FieldError>}
    </div>
  );
}

export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="field-error">
      <CircleAlert className="mt-0.5 h-3.5 w-3.5 flex-none" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Radio or checkbox group rendered as large tap-friendly cards. */
export function ChoiceGroup({
  name,
  legend,
  type,
  options,
  error,
  required = false,
  columns = 2,
}: {
  name: string;
  legend: string;
  type: "radio" | "checkbox";
  options: readonly string[];
  error?: string;
  required?: boolean;
  columns?: 1 | 2;
}) {
  const errorId = error ? `${name}-error` : undefined;
  return (
    <fieldset aria-describedby={errorId}>
      <legend className="field-label mb-2">
        {legend}
        {!required && <span className="ml-1 font-normal text-muted">(optional)</span>}
      </legend>
      <div className={`grid gap-2.5 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
        {options.map((option, index) => (
          <label key={option} className="choice">
            <input
              type={type}
              name={name}
              value={option}
              id={index === 0 ? name : undefined}
              required={type === "radio" && required ? true : undefined}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
      {error && (
        <div className="mt-2">
          <FieldError id={errorId!}>{error}</FieldError>
        </div>
      )}
    </fieldset>
  );
}
