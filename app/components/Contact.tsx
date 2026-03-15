"use client";

import { JSX, useState } from "react";
import { contactData, siteConfig } from "../../data/data";

const iconMap: Record<string, JSX.Element> = {
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
};

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    // TODO: Wire up to Formspree / Resend / EmailJS
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="bg-[#0a0a12] py-28">
      <div className="max-w-4xl mx-auto px-6">
        <p className="text-[#6366f1] text-sm font-mono font-medium uppercase tracking-widest mb-3">
          04. Contact
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
          {contactData.heading}
        </h2>
        <p className="text-zinc-400 mb-12 max-w-lg leading-relaxed">
          {contactData.subheading}
        </p>

        <div className="grid md:grid-cols-5 gap-12">
          {/* Form — 3 cols */}
          <div className="md:col-span-3 space-y-4">
            {[
              { id: "name", label: "Your Name", type: "text", placeholder: "Pragadeesh..." },
              { id: "email", label: "Email Address", type: "email", placeholder: "you@example.com" },
            ].map((field) => (
              <div key={field.id}>
                <label className="text-xs text-zinc-500 uppercase tracking-widest mb-1.5 block">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  name={field.id}
                  value={form[field.id as keyof typeof form]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-[#6366f1] text-sm transition-colors"
                />
              </div>
            ))}

            <div>
              <label className="text-xs text-zinc-500 uppercase tracking-widest mb-1.5 block">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-[#6366f1] text-sm transition-colors resize-none"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={status === "sending" || status === "sent"}
              className="w-full py-3 rounded-xl bg-[#6366f1] hover:bg-[#4f46e5] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-[#6366f1]/20"
            >
              {status === "idle" && "Send Message →"}
              {status === "sending" && "Sending..."}
              {status === "sent" && "✓ Message Sent! I'll be in touch."}
              {status === "error" && "Something went wrong. Try again."}
            </button>
          </div>

          {/* Info — 2 cols */}
          <div className="md:col-span-2 flex flex-col gap-8">
            {/* Direct email */}
            <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/40">
              <p className="text-xs text-zinc-600 uppercase tracking-widest mb-2">Email me directly</p>
              <a
                href={`mailto:${contactData.email}`}
                className="text-[#818cf8] font-semibold hover:text-white transition-colors break-all"
              >
                {contactData.email}
              </a>
            </div>

            {/* Phone */}
            <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/40">
              <p className="text-xs text-zinc-600 uppercase tracking-widest mb-2">Phone</p>
              <a
                href={`tel:${contactData.phone}`}
                className="text-zinc-300 font-semibold hover:text-white transition-colors"
              >
                {contactData.phone}
              </a>
            </div>

            {/* Socials */}
            <div>
              <p className="text-xs text-zinc-600 uppercase tracking-widest mb-4">Find me online</p>
              <div className="space-y-4">
                {contactData.socials.map((s) => (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-zinc-400 hover:text-white group transition-colors"
                  >
                    <span className="text-[#6366f1] group-hover:text-[#818cf8] transition-colors">
                      {iconMap[s.icon]}
                    </span>
                    <div>
                      <p className="text-sm font-medium">{s.platform}</p>
                      <p className="text-xs text-zinc-600">{s.handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-900/40">
              <p className="text-xs text-zinc-600 uppercase tracking-widest mb-2">Location</p>
              <p className="text-zinc-300 text-sm font-medium">{siteConfig.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
