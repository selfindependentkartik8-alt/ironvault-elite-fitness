"use client";

import { useState, type FormEvent } from "react";

const GOALS = [
  "Weight Loss",
  "Muscle Gain",
  "Strength Building",
  "General Fitness",
  "Body Transformation",
  "Athletic Performance",
];

const PLANS = [
  "Starter – Monthly (₹1,999)",
  "Pro – Quarterly (₹4,999)",
  "Elite – Half Yearly (₹8,999)",
  "Black – Annual (₹14,999)",
  "Not sure yet",
];

const TIMES = [
  "Early Morning (5 AM – 8 AM)",
  "Morning (8 AM – 11 AM)",
  "Afternoon (11 AM – 3 PM)",
  "Evening (4 PM – 7 PM)",
  "Night (7 PM – 10 PM)",
];

const EXPERIENCE = ["Beginner", "Intermediate", "Advanced"];

/**
 * n8n webhook (n8n -> Google Sheets -> Gmail):
 * project root mein .env.local banao aur ye line likho:
 *   NEXT_PUBLIC_ENQUIRY_WEBHOOK=https://your-n8n-domain/webhook/ironvault
 * Webhook khali hoga to form seedha WhatsApp kholega.
 */
const WEBHOOK = process.env.NEXT_PUBLIC_ENQUIRY_WEBHOOK ?? "";

const field =
  "w-full rounded-xl border border-white/15 bg-[#161616] px-4 py-3.5 text-sm text-white outline-none transition duration-300 placeholder:text-white/35 focus:border-[#F04438] focus:bg-[#1a1a1a] focus:shadow-[0_0_0_4px_rgba(240,68,56,0.18)]";
const label = "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.2em] text-white/60";

type Status = "idle" | "loading" | "success" | "error" | "whatsapp";

export default function JoinForm({ whatsappNumber }: { whatsappNumber: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k) ?? "").trim();

    const data = {
      name: get("name"),
      phone: get("phone"),
      email: get("email"),
      goal: get("goal"),
      plan: get("plan"),
      time: get("time"),
      gender: get("gender"),
      experience: get("experience"),
      message: get("message"),
    };

    if (!WEBHOOK) {
      const lines = [
        "Hello IronVault Elite Fitness, I would like to join.",
        "",
        `Name: ${data.name}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email || "-"}`,
        `Goal: ${data.goal}`,
        `Plan: ${data.plan}`,
        `Preferred time: ${data.time}`,
        `Gender: ${data.gender}`,
        `Experience: ${data.experience}`,
        `Message: ${data.message || "-"}`,
      ];
      window.open(
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`,
        "_blank",
        "noopener,noreferrer"
      );
      setStatus("whatsapp");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "ironvault-website", submittedAt: new Date().toISOString() }),
      });
      if (!res.ok) throw new Error("bad response");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const waLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello IronVault Elite Fitness, I would like to join."
  )}`;

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Full name
          </label>
          <input id="name" name="name" required placeholder="Rahul Sharma" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            inputMode="tel"
            pattern="[0-9+ ]{10,15}"
            title="Enter a 10 digit phone number"
            placeholder="9876543210"
            className={field}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className={label}>
            Email
          </label>
          <input id="email" name="email" type="email" placeholder="rahul@gmail.com" className={field} />
        </div>
        <div>
          <label htmlFor="goal" className={label}>
            Fitness goal
          </label>
          <select id="goal" name="goal" defaultValue="Muscle Gain" className={field}>
            {GOALS.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="plan" className={label}>
            Membership plan
          </label>
          <select id="plan" name="plan" defaultValue={PLANS[1]} className={field}>
            {PLANS.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="time" className={label}>
            Preferred time
          </label>
          <select id="time" name="time" defaultValue={TIMES[1]} className={field}>
            {TIMES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="gender" className={label}>
            Gender
          </label>
          <select id="gender" name="gender" defaultValue="Male" className={field}>
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="experience" className={label}>
            Previous gym experience
          </label>
          <select id="experience" name="experience" defaultValue="Beginner" className={field}>
            {EXPERIENCE.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={label}>
          Message
        </label>
        <textarea id="message" name="message" rows={3} placeholder="I want to join next week" className={field} />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="group flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#F04438] to-[#FF6B35] px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white transition duration-300 hover:shadow-[0_10px_40px_-8px_rgba(240,68,56,0.8)] disabled:opacity-80"
      >
        {status === "loading" ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
            Sending
          </>
        ) : (
          <>
            Send enquiry
            <span className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true">
              &rarr;
            </span>
          </>
        )}
      </button>

      <div role="status" aria-live="polite" className="text-sm">
        {status === "success" && (
          <p className="rounded-2xl border border-[#F04438]/50 bg-[#F04438]/10 p-4 leading-relaxed text-white">
            Thank you for choosing IronVault Elite Fitness! Your membership enquiry has been received. Our fitness
            consultant will contact you shortly to help you get started.{" "}
            <a href={waLink} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">
              Chat on WhatsApp
            </a>
          </p>
        )}
        {status === "whatsapp" && (
          <p className="rounded-2xl border border-white/15 bg-white/5 p-4 leading-relaxed text-white/80">
            WhatsApp opened with your details filled in. Press send there and our fitness consultant will contact you
            shortly.
          </p>
        )}
        {status === "error" && (
          <p className="rounded-2xl border border-white/20 bg-white/5 p-4 leading-relaxed text-white/80">
            Sorry, we could not send your enquiry right now. Please{" "}
            <a href={waLink} target="_blank" rel="noreferrer" className="font-semibold text-[#FF6B35] underline underline-offset-4">
              message us on WhatsApp
            </a>{" "}
            or call us.
          </p>
        )}
        {status === "idle" && (
          <p className="text-center text-xs text-white/45">
            1-day free trial for new visitors. We reply the same day.
          </p>
        )}
      </div>
    </form>
  );
}