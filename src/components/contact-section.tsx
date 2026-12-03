"use client";

import React, { useCallback, useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";
import { useLocale } from "./locale-provider";
import { TurnstileField } from "./turnstile-field";

type FormState = {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
};

export function ContactSection() {
  const { t, locale } = useLocale();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
  const handleVerification = useCallback((token: string) => setTurnstileToken(token), []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!turnstileToken) {
      toast.error(t.contact.protection.required);
      return;
    }
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website, turnstileToken }),
      });
      if (response.status === 429) throw new Error("rate_limit");
      if (!response.ok) throw new Error("delivery_failed");
      toast.success(t.contact.toast.success, {
        description: t.contact.toast.successDesc,
      });
      setForm({ name: "", email: "", company: "", phone: "", message: "" });
      setWebsite("");
    } catch (err) {
      toast.error(err instanceof Error && err.message === "rate_limit"
        ? t.contact.protection.rateLimit
        : t.contact.toast.fail);
    } finally {
      setTurnstileToken("");
      setTurnstileReset((value) => value + 1);
      setSending(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="contact-page">
      <div className="wrap">
        <div className="contact-heading">
          <h1 id="contact-title">
            {t.contact.title_a}{locale === "en" ? " " : ""}<span>{t.contact.title_b}</span>
          </h1>
          <p>{t.contact.description}</p>
        </div>
        <div className="contact-grid">
          <form onSubmit={handleSubmit} className="contact-form">
            <h2>{t.contact.formTitle}</h2>
            <p>{t.contact.formSubtitle}</p>
            <div className="contact-fields">
              <LabeledInput id="name" name="name" autoComplete="name" label={t.contact.fields.name}
                placeholder={t.contact.fields.namePh} value={form.name} onChange={handleChange} required />
              <LabeledInput id="email" name="email" type="email" autoComplete="email" label={t.contact.fields.email}
                placeholder={t.contact.fields.emailPh} value={form.email} onChange={handleChange} required />
            </div>
            <LabeledInput id="company" name="company" autoComplete="organization" label={t.contact.fields.company}
              placeholder={t.contact.fields.companyPh} value={form.company} onChange={handleChange} />
            <LabeledInput id="phone" name="phone" autoComplete="tel" label={t.contact.fields.phone}
              placeholder={t.contact.fields.phonePh} value={form.phone} onChange={handleChange} />
            <div className="contact-field">
              <label htmlFor="message">{t.contact.fields.message}</label>
              <textarea id="message" name="message" placeholder={t.contact.fields.messagePh}
                rows={5} required value={form.message} onChange={handleChange} />
            </div>
            <div className="contact-honeypot" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off"
                value={website} onChange={(event) => setWebsite(event.target.value)} />
            </div>
            {turnstileSiteKey ? (
              <TurnstileField
                siteKey={turnstileSiteKey}
                resetKey={turnstileReset}
                label={t.contact.protection.prompt}
                onVerify={handleVerification}
              />
            ) : (
              <p className="contact-security-note" role="alert">
                {t.contact.protection.unavailable}
              </p>
            )}
            <button type="submit" disabled={sending || !turnstileToken} className="btn btn-night">
              {sending ? t.contact.sending : t.contact.send}
            </button>
          </form>
          <div className="contact-info">
            <h2>{t.contact.info}</h2>
            <InfoRow icon={<Mail width={18} height={18} aria-hidden="true" />} label={t.contact.labels.email} value={t.contact.values.email} />
            <InfoRow icon={<Phone width={18} height={18} aria-hidden="true" />} label={t.contact.labels.phone} value={t.contact.values.phone} />
            <InfoRow icon={<MapPin width={18} height={18} aria-hidden="true" />} label={t.contact.labels.office} value={t.contact.values.office} />
            <div className="contact-booking">
              <h3>{t.contact.urgentTitle}</h3>
              <p>{t.contact.urgentText}</p>
              <a href="https://calendly.com/ceo-alamops" target="_blank" rel="noopener noreferrer" className="btn btn-night">
                {t.contact.urgentCta}<span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LabeledInput({
  id, name, label, type = "text", placeholder, value, onChange, required, autoComplete,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  autoComplete: string;
}) {
  return (
    <div className="contact-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={name} type={type} placeholder={placeholder} value={value}
        onChange={onChange} required={required} autoComplete={autoComplete} />
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="contact-info-row">
      <div className="contact-info-icon">{icon}</div>
      <div>
        <div className="contact-info-label">{label}</div>
        <div>{value}</div>
      </div>
    </div>
  );
}
