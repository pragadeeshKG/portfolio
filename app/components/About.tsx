import Image from "next/image";
import { aboutData, siteConfig } from "../../data/data";

export default function About() {
  const { bio, image, education, facts, languages, hobbies } = aboutData;

  return (
    <section id="about" className="bg-[#0d0d14] py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <p className="text-[#6366f1] text-sm font-mono font-medium uppercase tracking-widest mb-3">
          01. About Me
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-16">
          Who I am
        </h2>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — Bio + Facts */}
          <div>
            {bio.map((paragraph, i) => (
              <p key={i} className="text-zinc-400 leading-relaxed mb-4 text-base">
                {paragraph}
              </p>
            ))}

            {/* Stat cards */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:border-[#6366f1]/40 transition-colors"
                >
                  <p className="text-2xl font-black text-[#818cf8] mb-1">{fact.value}</p>
                  <p className="text-xs text-zinc-500 uppercase tracking-wide">{fact.label}</p>
                </div>
              ))}
            </div>

            {/* Languages */}
            <div className="mt-8">
              <p className="text-xs text-zinc-600 uppercase tracking-widest mb-3">Languages Known</p>
              <div className="flex gap-2 flex-wrap">
                {languages.map((lang) => (
                  <span
                    key={lang}
                    className="text-sm px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Hobbies */}
            <div className="mt-6">
              <p className="text-xs text-zinc-600 uppercase tracking-widest mb-3">Hobbies & Interests</p>
              <div className="flex gap-2 flex-wrap">
                {hobbies.map((h) => (
                  <span
                    key={h}
                    className="text-sm px-3 py-1 rounded-full bg-[#6366f1]/10 border border-[#6366f1]/20 text-[#818cf8]"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Photo + Education */}
          <div>
            {/* Profile Image */}
            <div className="relative w-48 h-48 mx-auto mb-10 md:mx-0">
              <div className="w-full h-full rounded-2xl overflow-hidden border border-zinc-800">
                <Image
                  src={image}
                  alt={siteConfig.name}
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border border-[#6366f1]/30 -z-10" />
            </div>

            {/* Education Timeline */}
            <div>
              <p className="text-xs text-zinc-600 uppercase tracking-widest mb-6">Education</p>
              <div className="space-y-6 relative before:absolute before:left-2 before:top-2 before:bottom-0 before:w-px before:bg-zinc-800">
                {education.map((edu, i) => (
                  <div key={i} className="pl-8 relative">
                    <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-[#6366f1] bg-[#0d0d14]" />
                    <p className="text-white font-bold text-sm">{edu.degree}</p>
                    <p className="text-zinc-400 text-xs mt-0.5">{edu.institution}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[10px] text-zinc-600 font-mono">{edu.year}</span>
                      <span className="text-[10px] text-[#818cf8] font-mono bg-[#6366f1]/10 px-2 py-0.5 rounded">
                        {edu.score}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
