"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

type FormState = { name: string; email: string; message: string };
const emptyForm: FormState = { name: "", email: "", message: "" };

export function ContactForm() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!form.name.trim() || !validEmail || !form.message.trim()) {
      setSubmitted(false);
      setError("Please add your name, a valid email address, and a message.");
      return;
    }
    setError("");
    setSubmitted(true);
    setForm(emptyForm);
  }

  const inputClass = "focus-ring w-full rounded-xl border border-white/[.1] bg-[#0b1220] px-4 py-3 text-sm text-white placeholder:text-[#718097] transition-colors hover:border-white/[.16]";
  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-3xl border border-white/[.1] bg-[#101725] p-5 shadow-soft sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-white">Name<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={`${inputClass} mt-2`} placeholder="Your name" autoComplete="name" /></label>
        <label className="block text-sm font-semibold text-white">Email<input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={`${inputClass} mt-2`} placeholder="you@example.com" autoComplete="email" inputMode="email" /></label>
      </div>
      <label className="mt-4 block text-sm font-semibold text-white">Message<textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className={`${inputClass} mt-2 min-h-32 resize-y`} placeholder="How can I help?" /></label>
      <div aria-live="polite" className="mt-4">{error && <p className="text-sm text-[#ff9c9c]">{error}</p>}{submitted && <p className="flex items-center gap-2 text-sm text-signal"><CheckCircle2 size={16} />Thanks — your message is ready to send. Please connect using the contact details above.</p>}</div>
      <button type="submit" className="focus-ring mt-5 inline-flex items-center gap-2 rounded-xl bg-signal px-4 py-3 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"><Send size={16} />Send message</button>
    </form>
  );
}
