import Image from "next/image";
import { projectsData, type Project } from "../../data/data";

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/40 overflow-hidden hover:border-[#6366f1]/50 transition-all duration-300 flex flex-col">
      {/* Image / Placeholder */}
      <div className="relative h-52 w-full overflow-hidden bg-zinc-800/80">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-70 group-hover:opacity-90"
          />
        ) : null}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent" />

        {/* Fallback pattern when no image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl font-black text-zinc-700/40 select-none">
            {project.title[0]}
          </div>
        </div>

        {project.featured && (
          <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#6366f1] text-white font-semibold">
            ★ Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-white font-bold text-lg mb-2 group-hover:text-[#818cf8] transition-colors leading-snug">
          {project.title}
        </h3>
        <p className="text-zinc-400 text-sm leading-relaxed mb-5 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] px-2.5 py-1 rounded-md bg-zinc-800 text-zinc-400 border border-zinc-700 font-mono"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4 border-t border-zinc-800 pt-4">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-zinc-400 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              Source Code
            </a>
          ) : (
            <span className="text-xs text-zinc-700 italic">Private repo</span>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-[#818cf8] hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="bg-[#0d0d14] py-28">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-[#6366f1] text-sm font-mono font-medium uppercase tracking-widest mb-3">
          03. Projects
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
          Things I've built
        </h2>
        <p className="text-zinc-500 mb-16 max-w-lg">
          Projects I've worked on — from academic work to personal experiments.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}

          {/* "More coming soon" placeholder card */}
          <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/20 flex flex-col items-center justify-center p-10 text-center min-h-[300px]">
            <div className="text-4xl mb-4">🚀</div>
            <p className="text-zinc-500 text-sm font-medium">More projects coming soon</p>
            <p className="text-zinc-700 text-xs mt-1">Currently building in public</p>
          </div>
        </div>
      </div>
    </section>
  );
}
