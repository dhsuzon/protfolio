import Image from "next/image";
import { skillsData } from "@/data/skillData";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-20 max-w-7xl mx-auto scroll-mt-24"
    >
      <div className="mb-12 sm:mb-16 text-center sm:text-left">
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 tracking-tighter">
          Skills
        </h2>
        <p className="text-gray-500 uppercase tracking-widest text-xs sm:text-sm">
          Design · Develop · Deploy
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillsData.map((cat, idx) => (
          <div key={idx} className="space-y-5">
            <h3
              className={`${cat.accent} font-bold text-xs uppercase tracking-widest text-center sm:text-left`}
            >
              {cat.category}
            </h3>
            <div className="flex flex-col gap-3">
              {cat.skills.map((skill) => (
                <a
                  key={skill.name}
                  href={skill.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-gray-900 border border-gray-800 hover:border-blue-600/60 transition-all p-4 rounded-2xl flex justify-between items-center"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="shrink-0 w-10 h-10 flex items-center justify-center bg-black/40 rounded-xl p-2 group-hover:bg-blue-600/10 transition-colors">
                      <Image
                        src={skill.logo}
                        alt={skill.name}
                        width={30}
                        height={30}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold truncate group-hover:text-blue-300 transition-colors">
                        {skill.name}
                      </p>
                      <p className="text-xs text-gray-500">{skill.level}</p>
                    </div>
                  </div>
                  <svg
                    className="w-4 h-4 text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
