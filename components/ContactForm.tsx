"use client";

import { useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

import {
  contactSchema,
  platformOptions,
  productStages,
  serviceOptions,
  type ContactInput
} from "@/lib/validation";
import { cn } from "@/lib/utils";

type FormValues = Omit<ContactInput, "consent"> & {
  consent: boolean;
};

type FieldErrors = Partial<Record<keyof FormValues, string>>;

const emptyValues: FormValues = {
  fullName: "",
  email: "",
  company: "",
  productUrl: "",
  productStage: "Private beta",
  service: "UX & Product Audit",
  whatToTest: "",
  platforms: "Both",
  keyFlow: "",
  deadline: "",
  details: "",
  consent: false,
  turnstileToken: ""
};

const inputClass =
  "min-h-12 rounded-[1rem] border border-white/10 bg-black/30 px-4 text-sm text-white outline-none transition placeholder:text-slate-500 hover:border-white/20 focus:border-cyan/70 focus:bg-black/40 focus:shadow-[0_0_0_4px_rgba(125,211,252,0.1)]";

export function ContactForm({ defaultPlan }: { defaultPlan?: string }) {
  const initialValues = useMemo(() => {
    const matchingService = serviceOptions.find((service) => service === defaultPlan);
    return {
      ...emptyValues,
      service: matchingService || emptyValues.service
    };
  }, [defaultPlan]);

  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  function updateValue<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormValues;
        fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      setStatus("error");
      setMessage("Please fix the highlighted fields.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const formData = new URLSearchParams({
        "form-name": "audit-request",
        subject: "New audit request from shubhamdas.com",
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        company: parsed.data.company,
        productUrl: parsed.data.productUrl,
        productStage: parsed.data.productStage,
        service: parsed.data.service,
        whatToTest: parsed.data.whatToTest,
        platforms: parsed.data.platforms,
        keyFlow: parsed.data.keyFlow,
        deadline: parsed.data.deadline || "Not provided",
        details: parsed.data.details || "Not provided",
        consent: "Confirmed"
      });

      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString()
      });
      if (!response.ok) {
        throw new Error("The request could not be sent.");
      }
      setStatus("success");
      setMessage("Thanks. Your audit request has been sent. Shubham will reply by email.");
      setValues(initialValues);
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please email contact@shubhamdas.com directly."
      );
    }
  }

  return (
    <form
      name="audit-request"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      className="surface p-5 sm:p-7 lg:p-8"
      noValidate
    >
      <input type="hidden" name="form-name" value="audit-request" />
      <input type="hidden" name="subject" value="New audit request from shubhamdas.com" />
      <input type="text" name="bot-field" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-5 md:grid-cols-2">
        <TextField
          name="fullName"
          label="Full name"
          value={values.fullName}
          error={errors.fullName}
          autoComplete="name"
          onChange={(value) => updateValue("fullName", value)}
        />
        <TextField
          name="email"
          label="Work email"
          type="email"
          value={values.email}
          error={errors.email}
          autoComplete="email"
          onChange={(value) => updateValue("email", value)}
        />
        <TextField
          name="company"
          label="Company / product name"
          value={values.company}
          error={errors.company}
          autoComplete="organization"
          onChange={(value) => updateValue("company", value)}
        />
        <TextField
          name="productUrl"
          label="Product URL"
          type="url"
          value={values.productUrl}
          error={errors.productUrl}
          placeholder="https://example.com"
          onChange={(value) => updateValue("productUrl", value)}
        />
        <SelectField
          name="productStage"
          label="Product stage"
          value={values.productStage}
          options={productStages}
          error={errors.productStage}
          onChange={(value) => updateValue("productStage", value)}
        />
        <SelectField
          name="service"
          label="Service required"
          value={values.service}
          options={serviceOptions}
          error={errors.service}
          onChange={(value) => updateValue("service", value)}
        />
        <SelectField
          name="platforms"
          label="Preferred platforms"
          value={values.platforms}
          options={platformOptions}
          error={errors.platforms}
          onChange={(value) => updateValue("platforms", value)}
        />
        <TextField
          name="deadline"
          label="Deadline"
          value={values.deadline || ""}
          error={errors.deadline}
          placeholder="Optional"
          onChange={(value) => updateValue("deadline", value)}
        />
        <TextArea
          name="whatToTest"
          label="What should be tested?"
          value={values.whatToTest}
          error={errors.whatToTest}
          onChange={(value) => updateValue("whatToTest", value)}
        />
        <TextArea
          name="keyFlow"
          label="Key user flow"
          value={values.keyFlow}
          error={errors.keyFlow}
          onChange={(value) => updateValue("keyFlow", value)}
        />
        <TextArea
          name="details"
          label="Additional details"
          value={values.details || ""}
          error={errors.details}
          placeholder="Optional context, test account notes, or launch timing."
          onChange={(value) => updateValue("details", value)}
          className="md:col-span-2"
        />
      </div>

      <div className="mt-6 rounded-[1.25rem] border border-amber/25 bg-[linear-gradient(135deg,rgba(255,176,46,0.14),rgba(255,255,255,0.035))] p-4 text-sm leading-6 text-amber-50">
        Please do not submit passwords, secret keys, payment details, or sensitive
        credentials through this form. Secure access can be arranged after scope
        confirmation.
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-[1.1rem] border border-white/10 bg-white/[0.035] p-4 text-sm leading-6 text-slate-300 transition hover:border-white/20">
        <input
          name="consent"
          type="checkbox"
          checked={values.consent}
          onChange={(event) => updateValue("consent", event.target.checked)}
          className="mt-1 h-4 w-4 rounded border-white/20 bg-white/10 text-accent focus:ring-cyan"
        />
        <span>
          I agree that this information can be used to reply to my inquiry and
          prepare a scope. I have read the privacy policy.
          {errors.consent ? <span className="block text-rose-200">{errors.consent}</span> : null}
        </span>
      </label>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full border border-accent/70 bg-[linear-gradient(135deg,#7DD3FC_0%,#FF8A5B_52%,#FFD166_100%)] px-6 py-3 text-sm font-bold text-[#170B08] shadow-[0_18px_48px_rgba(255,138,91,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_62px_rgba(125,211,252,0.2)] disabled:cursor-not-allowed disabled:opacity-60 focus-ring"
        >
          <span
            className="absolute inset-y-0 -left-12 w-10 rotate-12 bg-white/40 blur-md transition duration-700 group-hover:left-[120%]"
            aria-hidden="true"
          />
          {status === "submitting" ? (
            <Loader2 className="relative z-10 animate-spin" size={17} aria-hidden="true" />
          ) : (
            <Send className="relative z-10" size={17} aria-hidden="true" />
          )}
          <span className="relative z-10">Send audit request</span>
        </button>
        <a
          href="mailto:contact@shubhamdas.com"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.07] focus-ring"
        >
          Email directly
        </a>
      </div>

      <div aria-live="polite" className="mt-5">
        {message ? (
          <div
            className={
              status === "success"
                ? "flex items-start gap-3 rounded-2xl border border-mint/25 bg-mint/10 p-4 text-sm leading-6 text-emerald-50"
                : "flex items-start gap-3 rounded-2xl border border-rose/25 bg-rose/10 p-4 text-sm leading-6 text-rose-50"
            }
          >
            {status === "success" ? (
              <CheckCircle2 className="mt-0.5 shrink-0" size={18} aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 shrink-0" size={18} aria-hidden="true" />
            )}
            <span>{message}</span>
          </div>
        ) : null}
      </div>
    </form>
  );
}

function TextField({
  name,
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  autoComplete
}: {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: "text" | "email" | "url";
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-200">
      {label}
      <input
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        className={cn(inputClass, error ? "border-rose/45" : "")}
      />
      {error ? <span className="text-xs text-rose-200">{error}</span> : null}
    </label>
  );
}

function SelectField<T extends readonly string[]>({
  name,
  label,
  value,
  options,
  onChange,
  error
}: {
  name: string;
  label: string;
  value: T[number];
  options: T;
  onChange: (value: T[number]) => void;
  error?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-200">
      {label}
      <select
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value as T[number])}
        aria-invalid={Boolean(error)}
        className={cn(inputClass, "appearance-none", error ? "border-rose/45" : "")}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? <span className="text-xs text-rose-200">{error}</span> : null}
    </label>
  );
}

function TextArea({
  name,
  label,
  value,
  onChange,
  error,
  placeholder,
  className
}: {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label className={cn("grid gap-2 text-sm font-semibold text-slate-200", className)}>
      {label}
      <textarea
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={5}
        aria-invalid={Boolean(error)}
        className={cn(
          "min-h-36 resize-y rounded-[1rem] border border-white/10 bg-black/30 px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-500 hover:border-white/20 focus:border-cyan/70 focus:bg-black/40 focus:shadow-[0_0_0_4px_rgba(125,211,252,0.1)]",
          error ? "border-rose/45" : ""
        )}
      />
      {error ? <span className="text-xs text-rose-200">{error}</span> : null}
    </label>
  );
}
