"use client";

import { useState } from "react";
import { config } from "@/config/client";

export function EstimateForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    // Replace with real formspree or other form endpoint logic
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate network
      // Example Formspree submission
      // await fetch(config.estimateForm.formspreeEndpoint, { method: "POST", body: new FormData(e.currentTarget), headers: { Accept: "application/json" } });
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="p-6 rounded-lg text-center" style={{ background: "var(--bg)", border: "1px solid var(--border)" }}>
        <h3 className="font-oswald text-xl text-white tracking-wide mb-2">Message Sent!</h3>
        <p className="font-sans text-sm text-white/70">Thank you for reaching out. We will get back to you shortly.</p>
        <button onClick={() => setStatus("idle")} className="mt-4 font-sans text-sm font-bold tracking-wide" style={{ color: "var(--accent)" }}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-4 font-sans text-sm" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-white/80 font-bold uppercase tracking-widest text-[10px]">Full Name</label>
        <input required type="text" id="name" name="name" className="px-4 py-3 rounded-md w-full focus:outline-none transition-colors" style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }} placeholder="John Doe" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-white/80 font-bold uppercase tracking-widest text-[10px]">Phone Number</label>
          <input required type="tel" id="phone" name="phone" className="px-4 py-3 rounded-md w-full focus:outline-none transition-colors" style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }} placeholder="(551) 222-5512" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-white/80 font-bold uppercase tracking-widest text-[10px]">Email Address</label>
          <input required type="email" id="email" name="email" className="px-4 py-3 rounded-md w-full focus:outline-none transition-colors" style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }} placeholder="john@example.com" />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="service" className="text-white/80 font-bold uppercase tracking-widest text-[10px]">Service Needed</label>
        <select id="service" name="service" className="px-4 py-3 rounded-md w-full focus:outline-none transition-colors" style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)", appearance: "auto" }}>
          <option value="">Select a service...</option>
          {config.services.map(s => <option key={s.slug} value={s.name}>{s.name}</option>)}
          <option value="Other">Other / Not Sure</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-white/80 font-bold uppercase tracking-widest text-[10px]">Project Details</label>
        <textarea required id="message" name="message" rows={4} className="px-4 py-3 rounded-md w-full focus:outline-none transition-colors resize-none" style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }} placeholder="Tell us about your project..."></textarea>
      </div>

      {status === "error" && <p className="text-red-400 text-xs">There was an error sending your message. Please try again or call us.</p>}

      <button disabled={status === "submitting"} type="submit" className="mt-2 w-full py-4 rounded-md font-sans font-bold text-white uppercase tracking-widest text-sm transition-opacity hover:opacity-90 disabled:opacity-50" style={{ background: "var(--accent)" }}>
        {status === "submitting" ? "Sending..." : config.estimateForm.submitLabel}
      </button>
    </form>
  );
}
