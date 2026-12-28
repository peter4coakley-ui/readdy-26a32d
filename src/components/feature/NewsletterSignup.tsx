import { useState, type FormEvent } from "react";

export default function NewsletterSignup() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [consentError, setConsentError] = useState("");
  const [consent, setConsent] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const honeypot = String(data.get("company_alt") ?? "").trim();
    if (honeypot) {
      setStatus("success");
      setFormError("");
      return;
    }
    data.delete("company_alt");

    const email = String(data.get("email") ?? "").trim();
    let hasError = false;

    if (!email) {
      setEmailError("Enter your email address");
      hasError = true;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("That email doesn't look right");
      hasError = true;
    } else {
      setEmailError("");
    }

    if (!data.get("newsletter_consent")) {
      setConsentError("Please tick the box so we know it's okay to email you");
      hasError = true;
    } else {
      setConsentError("");
    }

    if (hasError) return;

    setStatus("submitting");
    setFormError("");

    const payload = new URLSearchParams();
    data.forEach((value, key) => {
      if (typeof value === "string" && value.trim() !== "") payload.append(key, value);
    });

    try {
      const response = await fetch("https://readdy.ai/api/form/dbcif68oojagos9kblrg", {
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

      const serverMsg = parsed?.meta?.message || parsed?.message || parsed?.meta?.detail || responseText || "";
      const succeeded = response.ok && parsed?.code === "OK";

      if (!succeeded || serverMsg.toLowerCase().includes("spam")) {
        setStatus("error");
        setFormError(
          serverMsg && !serverMsg.toLowerCase().includes("spam")
            ? serverMsg
            : "We couldn't add you just now. Please try again in a moment."
        );
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setFormError("Something went wrong on the way to our inbox. Please try again.");
    }
  };

  return (
    <section className="relative overflow-hidden bg-ink text-white" aria-labelledby="newsletter-heading">
      <div className="absolute inset-0 blueprint-grid-dark opacity-70" aria-hidden="true"></div>
      <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full bg-brand/25 blur-3xl" aria-hidden="true"></div>

      <div className="relative w-full px-5 md:px-8 lg:px-12 py-14 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="text-[10px] uppercase tracking-[0.28em] text-accent font-bold">Keep in touch</div>
            <h2
              id="newsletter-heading"
              className="font-display font-extrabold text-2xl md:text-3xl leading-[1.1] mt-3 text-white"
            >
              Job notes, not noise.
            </h2>
            <p className="mt-4 text-sm md:text-[15px] leading-relaxed text-white/65 max-w-[46ch]">
              Occasional emails with what we're seeing out in the field around Anne Arundel County — seasonal
              reminders, signs your plumbing is asking for attention, and the work we've got on. No daily blasts, and
              you can leave whenever you want.
            </p>
          </div>

          <div className="lg:col-span-7">
            {status === "success" ? (
              <div className="border border-white/15 bg-white/5 px-6 py-7 animate-popin">
                <div className="font-display font-bold text-base text-white flex items-center gap-2">
                  <i className="ri-checkbox-circle-fill text-accent text-lg"></i>
                  You&rsquo;re on the list
                </div>
                <p className="mt-2 text-sm text-white/70 leading-relaxed">
                  Thanks for signing up. You&rsquo;ll hear from us when there&rsquo;s something worth reading — nothing
                  in between. You can unsubscribe from any email we send.
                </p>
              </div>
            ) : (
              <form id="jackowski-newsletter-form" data-readdy-form onSubmit={onSubmit} className="relative" noValidate>
                <input
                  type="text"
                  name="company_alt"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  readOnly
                  className="addr-suite-extra"
                />

                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1 min-w-0">
                    <label htmlFor="jpi-newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center text-white/40 pointer-events-none">
                        <i className="ri-mail-line text-base"></i>
                      </span>
                      <input
                        id="jpi-newsletter-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@email.com"
                        aria-invalid={Boolean(emailError)}
                        className={`w-full box-border min-w-0 bg-white/5 border ${
                          emailError ? "border-accent" : "border-white/20 focus:border-accent"
                        } text-white placeholder:text-white/35 pl-11 pr-4 py-3.5 text-[15px] focus:outline-none focus:ring-1 focus:ring-accent/40 transition-colors`}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="btn-shine group shrink-0 bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-[12px] font-bold uppercase tracking-[0.16em] px-7 py-3.5 inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap transition-all duration-300"
                  >
                    {status === "submitting" ? (
                      <>
                        <i className="ri-loader-4-line animate-spin"></i>
                        Signing up…
                      </>
                    ) : (
                      <>
                        Sign me up
                        <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="jpi-newsletter-consent"
                    className="flex items-start gap-3 cursor-pointer select-none group"
                  >
                    <input
                      id="jpi-newsletter-consent"
                      name="newsletter_consent"
                      type="checkbox"
                      value="Yes, I agree to receive occasional emails"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="peer sr-only"
                    />
                    <span
                      className={`mt-0.5 w-5 h-5 shrink-0 flex items-center justify-center border transition-colors ${
                        consent
                          ? "bg-brand border-brand"
                          : consentError
                          ? "border-accent bg-white/5"
                          : "border-white/30 bg-white/5 group-hover:border-accent"
                      }`}
                      aria-hidden="true"
                    >
                      {consent && <i className="ri-check-line text-white text-sm"></i>}
                    </span>
                    <span className="text-[12.5px] leading-relaxed text-white/65">
                      I agree to receive occasional email updates from Jackowski Plumbing Infrastructure, LLC. I
                      understand I can unsubscribe at any time.
                      <span className="text-accent"> *</span>
                    </span>
                  </label>
                  {consentError && (
                    <span className="block text-[12px] text-accent mt-2 flex items-center gap-1">
                      <i className="ri-error-warning-line"></i>
                      {consentError}
                    </span>
                  )}
                  {emailError && (
                    <span className="block text-[12px] text-accent mt-2 flex items-center gap-1">
                      <i className="ri-error-warning-line"></i>
                      {emailError}
                    </span>
                  )}
                </div>

                {status === "error" && formError && (
                  <div className="mt-5 border-l-4 border-accent bg-white/5 px-4 py-3">
                    <p className="text-[13px] text-white/80 leading-relaxed flex items-start gap-2">
                      <i className="ri-error-warning-line text-accent mt-0.5"></i>
                      {formError}
                    </p>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}