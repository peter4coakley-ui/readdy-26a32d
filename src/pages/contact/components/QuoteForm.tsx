import { useState, type FormEvent, type ReactNode } from "react";
import { business } from "@/mocks/business";

const serviceOptions = [
  "Residential plumbing",
  "Commercial plumbing",
  "Repipe or system rebuild",
  "Drain or sewer line",
  "Maintenance / service call",
  "Not sure yet",
];

export default function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [message, setMessage] = useState("");

  const validate = (data: FormData) => {
    const err: Record<string, string> = {};
    if (!String(data.get("name") ?? "").trim()) err.name = "Please enter your name";
    if (!String(data.get("phone") ?? "").trim()) err.phone = "Please enter a phone number";
    const email = String(data.get("email") ?? "").trim();
    if (!email) err.email = "Please enter your email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err.email = "That email doesn't look right";
    if (!String(data.get("service") ?? "")) err.service = "Please choose a service";
    if (message.length > 500) err.message = "Please keep it under 500 characters";
    return err;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const err = validate(data);
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    const honeypot = String(data.get("website_alt") ?? "").trim();
    if (honeypot) {
      setStatus("success");
      setFormError("");
      return;
    }
    data.delete("website_alt");

    setStatus("submitting");
    setFormError("");

    const payload = new URLSearchParams();
    data.forEach((value, key) => {
      if (typeof value === "string") payload.append(key, value);
    });

    try {
      const response = await fetch("https://readdy.ai/api/form/dbcda6lkptvhpsfmche0", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload.toString(),
      });
      const responseText = await response.text();
      let parsed: { code?: string; message?: string; meta?: { message?: string; detail?: string } } | null = null;
      try {
        parsed = JSON.parse(responseText);
      } catch {
        parsed = null;
      }

      const serverMsg =
        parsed?.meta?.message || parsed?.message || parsed?.meta?.detail || responseText || "";
      const succeeded = response.ok && parsed?.code === "OK";

      if (!succeeded || serverMsg.toLowerCase().includes("spam")) {
        setStatus("error");
        setFormError(
          serverMsg && !serverMsg.toLowerCase().includes("spam")
            ? serverMsg
            : "We couldn't send that. Please call us at " + business.phoneDisplay + "."
        );
        return;
      }

      setStatus("success");
      setMessage("");
      form.reset();
    } catch {
      setStatus("error");
      setFormError("Something went wrong sending the form. Please call us at " + business.phoneDisplay + ".");
    }
  };

  const inputBase =
    "w-full bg-white border border-line focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand/30 px-4 py-3 text-[15px] text-ink placeholder:text-muted/60 transition-colors box-border min-w-0";

  const charCount = message.length;

  return (
    <form id="jackowski-estimate-form" data-readdy-form onSubmit={onSubmit} className="relative" noValidate>
      <input
        type="text"
        name="website_alt"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        readOnly
        className="addr-suite-extra"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Your name" htmlFor="jpi-name" error={errors.name}>
          <input id="jpi-name" name="name" type="text" placeholder="First and last name" className={inputBase} />
        </Field>

        <Field label="Phone" htmlFor="jpi-phone" error={errors.phone}>
          <input id="jpi-phone" name="phone" type="tel" placeholder="(410) 000-0000" className={inputBase} />
        </Field>

        <Field label="Email" htmlFor="jpi-email" error={errors.email}>
          <input id="jpi-email" name="email" type="email" placeholder="you@email.com" className={inputBase} />
        </Field>

        <Field label="Service needed" htmlFor="jpi-service" error={errors.service}>
          <div className="relative">
            <select id="jpi-service" name="service" defaultValue="" className={`${inputBase} appearance-none pr-10 cursor-pointer`}>
              <option value="" disabled>
                Select a service
              </option>
              {serviceOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <i className="ri-arrow-down-s-line absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"></i>
          </div>
        </Field>
      </div>

      <div className="mt-5">
        <Field label="What's going on?" htmlFor="jpi-message" error={errors.message}>
          <textarea
            id="jpi-message"
            name="message"
            rows={5}
            maxLength={500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what's happening, where the property is, and anything you've already tried."
            className={`${inputBase} resize-none`}
          />
          <div className="mt-2 flex items-center justify-end text-[11px] uppercase tracking-[0.14em] text-muted">
            <span className={charCount > 450 ? "text-brand" : ""}>{charCount} / 500</span>
          </div>
        </Field>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-shine group mt-6 w-full md:w-auto bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-[12px] font-bold uppercase tracking-[0.16em] px-8 py-4 inline-flex items-center justify-center gap-3 cursor-pointer whitespace-nowrap transition-all duration-300 hover:gap-5"
      >
        {status === "submitting" ? (
          <>
            <i className="ri-loader-4-line animate-spin"></i>
            Sending…
          </>
        ) : (
          <>
            Send my request
            <i className="ri-arrow-right-line text-base group-hover:translate-x-1 transition-transform"></i>
          </>
        )}
      </button>

      <p className="mt-4 text-[12px] text-muted leading-relaxed max-w-[52ch]">
        Prefer to talk? Call{" "}
        <a href={business.phoneHref} className="text-brand font-semibold cursor-pointer">
          {business.phoneDisplay}
        </a>
        . No obligation, no pressure.
      </p>

      {status === "success" && (
        <div className="mt-6 border-l-4 border-brand bg-mist px-5 py-4 animate-popin">
          <div className="font-display font-bold text-sm text-ink flex items-center gap-2">
            <i className="ri-checkbox-circle-fill text-brand text-base"></i>
            Request received
          </div>
          <p className="mt-1.5 text-sm text-body leading-relaxed">
            Thanks — we've got your details and will be in touch. If it's urgent, call {business.phoneDisplay}.
          </p>
        </div>
      )}

      {status === "error" && formError && (
        <div className="mt-6 border-l-4 border-brand bg-white border-y border-r border-line px-5 py-4 animate-popin">
          <div className="font-display font-bold text-sm text-ink flex items-center gap-2">
            <i className="ri-error-warning-line text-brand text-base"></i>
            That didn't go through
          </div>
          <p className="mt-1.5 text-sm text-body leading-relaxed">{formError}</p>
        </div>
      )}
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={htmlFor}
        className="block text-[10px] uppercase tracking-[0.2em] text-muted font-bold mb-2"
      >
        {label}
      </label>
      {children}
      {error && (
        <span className="block text-[12px] text-brand mt-1.5 flex items-center gap-1">
          <i className="ri-error-warning-line"></i>
          {error}
        </span>
      )}
    </div>
  );
}