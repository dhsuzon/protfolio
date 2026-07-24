import Link from "next/link";
import { projectsList } from "../data/projectsData";
import Image from "next/image";

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-20 bg-linear-to-b from-slate-950 to-slate-900/40 scroll-mt-24 border-y border-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 sm:mb-16 text-center sm:text-left">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 tracking-tighter">
            Projects
          </h2>
          <p className="text-gray-500 uppercase tracking-widest text-xs sm:text-sm">
            Architectural Case Studies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsList.map((proj) => (
            <article
              key={proj.id}
              className="group flex flex-col bg-black border border-gray-800 hover:border-blue-700/60 transition-all overflow-hidden rounded-2xl shadow-2xl"
            >
              <div className="relative h-48 w-full overflow-hidden border-b border-gray-800 bg-slate-900">
                <Image
                  src={proj.cardImage}
                  alt={`${proj.title} screenshot`}
                  width="600"
                  height="600"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <h3 className="text-2xl font-bold mb-2 tracking-tighter">
                  {proj.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed flex-1">
                  {proj.summary}
                </p>
                <div className="flex flex-wrap gap-2 mb-7">
                  {proj.techShort.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center px-2.5 py-1 rounded-full border border-gray-700 text-xs uppercase font-bold tracking-wider text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Link
                    href={`/project/${proj.id}`}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors"
                  >
                    View Details
                  </Link>
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-gray-700 hover:bg-white/5 text-white font-semibold text-sm transition-colors"
                  >
                    Live ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
