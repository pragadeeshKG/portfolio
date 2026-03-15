import Link from "next/link";
import { footerData, siteConfig } from "../../data/data";

export default function Footer() {
  const { name, builtWith, year, navLinks } = footerData;

  return (
    <footer className="bg-[#0d0d14] border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-md bg-[#6366f1] flex items-center justify-center text-white text-xs font-black">
              PK
            </span>
            <span className="text-white font-bold font-mono">
              {name.split(" ")[0]}
              <span className="text-[#6366f1]">.</span>
            </span>
          </div>

          {/* Nav */}
          <ul className="flex flex-wrap items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs text-zinc-600 hover:text-zinc-300 transition-colors uppercase tracking-widest"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Credit */}
          <div className="text-center">
            <p className="text-xs text-zinc-700">{builtWith}</p>
            <p className="text-xs text-zinc-800 mt-0.5">
              © {year} {name}
            </p>
          </div>
        </div>

        {/* Career objective quote */}
        <div className="mt-8 pt-8 border-t border-zinc-900 text-center">
          <p className="text-xs text-zinc-700 italic max-w-lg mx-auto">
            "Seeking a challenging role in a reputed organisation where I can learn new techniques, enhance my knowledge and take the company to the next level."
          </p>
        </div>
      </div>
    </footer>
  );
}
