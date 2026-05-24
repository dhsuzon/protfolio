import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '../../Navbar';
import projectsData from '../../projectsData';

export function generateStaticParams() {
  return Object.keys(projectsData).map((id) => ({ id }));
}

export default async function ProjectDetails({ params }) {
  const { id } = await params;
  const project = projectsData[id];

  if (!project) return notFound();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-950 text-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-[100vw] overflow-x-hidden">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-10 border border-gray-800 hover:border-gray-700 rounded-full px-4 py-2 transition-colors"
          >
            <span aria-hidden>←</span> Back to Portfolio
          </Link>

          <header className="mb-10">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 tracking-tighter bg-clip-text text-transparent bg-linear-to-b from-white to-gray-500">
              {project.title}
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 leading-relaxed font-light max-w-3xl">
              {project.summary}
            </p>
          </header>

          <div className="w-full h-[260px] sm:h-[380px] lg:h-[500px] overflow-hidden rounded-3xl border border-gray-800 bg-slate-900 shadow-2xl mb-12">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="p-6 sm:p-8 bg-gray-900 border border-gray-800 rounded-3xl">
              <h3 className="text-blue-400 font-bold uppercase tracking-widest text-xs mb-4">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border border-gray-700 text-gray-200 bg-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-6 sm:p-8 bg-gray-900 border border-gray-800 rounded-3xl">
              <h3 className="text-red-400 font-bold uppercase tracking-widest text-xs mb-4">
                Core Challenge
              </h3>
              <p className="text-base sm:text-lg text-gray-200 leading-relaxed">
                {project.challenge}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 bg-linear-to-br from-blue-600/10 to-purple-600/10 border border-blue-500/20 rounded-3xl mb-12">
            <h3 className="text-purple-300 font-bold uppercase tracking-widest text-xs mb-4">
              Potential Improvements & Future Plans
            </h3>
            <ul className="space-y-3 text-gray-200">
              {project.improvements.map((point, i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden className="text-blue-400 mt-1">▸</span>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors"
            >
              Live Preview ↗
            </a>
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center px-6 py-3 rounded-xl border border-gray-700 hover:bg-white/5 text-white font-semibold transition-colors"
            >
              GitHub Repository ↗
            </a>
          </div>

          <footer className="pt-10 border-t border-gray-900 text-gray-500 text-sm">
            © 2026 Suzon. Built with Next.js & Tailwind CSS. All Rights Reserved.
          </footer>
        </div>
      </main>
    </>
  );
}
