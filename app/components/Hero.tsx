"use client";

import React from "react";
import { heroData, siteConfig, interests } from "@/data/data";

const iconMap: Record<string, React.ReactElement> = {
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

export default function Hero() {
  const { greeting, name, role, description, cta, socials } = heroData;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0d0d14]"
    >
      {/* Dot grid background */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Gradient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-[#6366f1]/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full bg-[#06b6d4]/5 blur-[100px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-20">
        {/* Available badge */}
        {siteConfig.availableForWork && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/5 text-emerald-400 text-xs font-medium mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Open to opportunities
          </div>
        )}

        <p className="text-zinc-500 text-base font-mono mb-2">{greeting}</p>

        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-none mb-4">
          Pragadeesh
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#06b6d4]">
            KG
          </span>
        </h1>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-0.5 bg-[#6366f1]" />
          <h2 className="text-lg md:text-xl text-zinc-400 font-medium">{role}</h2>
        </div>

        <p className="text-zinc-500 max-w-xl leading-relaxed mb-8 text-base">
          {description}
        </p>

        {/* Interest tags */}
        <div className="flex flex-wrap gap-2 mb-10">
          {interests.map((interest) => (
            <span
              key={interest.label}
              className="text-xs px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400"
            >
              {interest.icon} {interest.label}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-4 mb-12">
          <a
            href={cta.primary.href}
            className="px-6 py-3 rounded-lg bg-[#6366f1] hover:bg-[#4f46e5] text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-[#6366f1]/25 hover:shadow-[#6366f1]/40"
          >
            {cta.primary.label} →
          </a>
          <a
            href={cta.secondary.href}
            download
            className="px-6 py-3 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-semibold text-sm transition-all duration-200"
          >
            {cta.secondary.label} ↓
          </a>
        </div>

        {/* Socials */}
        <div className="flex items-center gap-5">
          {socials.map((s) => (
            <a
              key={s.platform}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.platform}
              className="text-zinc-600 hover:text-[#818cf8] transition-colors duration-200"
            >
              {iconMap[s.icon]}
            </a>
          ))}
          <div className="ml-2 text-xs text-zinc-700 font-mono">{siteConfig.email}</div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-700">
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-zinc-700 to-transparent" />
      </div>
    </section>
  );
}
