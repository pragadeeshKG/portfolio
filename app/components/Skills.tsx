import { skillsData, interests } from "../../data/data";

export default function Skills() {
  return (
    <section id="skills" className="bg-[#0a0a12] py-28">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-[#6366f1] text-sm font-mono font-medium uppercase tracking-widest mb-3">
          02. Skills
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
          What I work with
        </h2>
        <p className="text-zinc-500 mb-16 max-w-lg">
          A mix of technical skills and soft skills I've developed through academics, projects, and self-learning.
        </p>

        {/* Skill cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skillsData.map((category) => (
            <div
              key={category.category}
              className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-[#6366f1]/50 transition-all duration-300 group"
            >
              <div className="text-3xl mb-3">{category.icon}</div>
              <h3 className="text-white font-bold text-base mb-5 group-hover:text-[#818cf8] transition-colors">
                {category.category}
              </h3>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-zinc-300 text-sm">{skill.name}</span>
                      <span className="text-[10px] text-zinc-600 font-mono">
                        {["", "Beginner", "Basic", "Intermediate", "Advanced", "Expert"][skill.level]}
                      </span>
                    </div>
                    <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#6366f1] to-[#06b6d4] transition-all duration-700"
                        style={{ width: `${(skill.level / 5) * 100}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Areas of Interest */}
        <div>
          <p className="text-xs text-zinc-600 uppercase tracking-widest mb-5">
            Areas of Interest
          </p>
          <div className="flex flex-wrap gap-3">
            {interests.map((interest) => (
              <div
                key={interest.label}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60 hover:border-[#6366f1]/50 hover:bg-[#6366f1]/5 transition-all duration-200 group"
              >
                <span className="text-xl">{interest.icon}</span>
                <span className="text-sm text-zinc-300 group-hover:text-white font-medium">
                  {interest.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
