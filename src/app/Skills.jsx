const skillsData = [
  {
    category: 'Frontend Ecosystem',
    accent: 'text-blue-400',
    skills: [
      { name: 'Next.js', level: 'Expert', link: 'https://nextjs.org/docs', logo: 'https://cdn.simpleicons.org/nextdotjs/white' },
      { name: 'React.js', level: 'Expert', link: 'https://react.dev', logo: 'https://cdn.simpleicons.org/react/61DAFB' },
      { name: 'JavaScript (ES6+)', level: 'Advanced', link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', logo: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
      { name: 'Tailwind CSS', level: 'Advanced', link: 'https://tailwindcss.com/docs', logo: 'https://cdn.simpleicons.org/tailwindcss/06B6D4' },
      { name: 'HTML5', level: 'Advanced', link: 'https://developer.mozilla.org/en-US/docs/Web/HTML', logo: 'https://cdn.simpleicons.org/html5/E34F26' },
    ],
  },
  {
    category: 'Backend & Databases',
    accent: 'text-green-400',
    skills: [
      { name: 'Node.js', level: 'Advanced', link: 'https://nodejs.org/en/docs', logo: 'https://cdn.simpleicons.org/nodedotjs/339933' },
      { name: 'Express.js', level: 'Advanced', link: 'https://expressjs.com/', logo: 'https://cdn.simpleicons.org/express/white' },
      { name: 'MongoDB', level: 'Advanced', link: 'https://www.mongodb.com/docs', logo: 'https://cdn.simpleicons.org/mongodb/47A048' },
      { name: 'PostgreSQL', level: 'Advanced', link: 'https://www.postgresql.org/docs', logo: 'https://cdn.simpleicons.org/postgresql/4169E1' },
      { name: 'MySQL', level: 'Advanced', link: 'https://dev.mysql.com/doc', logo: 'https://cdn.simpleicons.org/mysql/4479A1' },
      { name: 'Django', level: 'Intermediate', link: 'https://docs.djangoproject.com/', logo: 'https://cdn.simpleicons.org/django/092E20' },
    ],
  },
  {
    category: 'Core Foundations & Languages',
    accent: 'text-orange-400',
    skills: [
      { name: 'JavaScript (ES6+)', level: 'Advanced', link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', logo: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
      { name: 'C / C++', level: 'Intermediate', link: 'https://en.cppreference.com/w/', logo: 'https://cdn.simpleicons.org/cplusplus/00599C' },
      { name: 'Python', level: 'Advanced', link: 'https://docs.python.org/', logo: 'https://cdn.simpleicons.org/python/3776AB' },
      { name: 'Java', level: 'Advanced', link: 'https://docs.oracle.com/en/java/', logo: 'https://cdn.simpleicons.org/openjdk/white' },
      { name: 'Data Structures & Algo', level: 'Intermediate', link: 'https://www.geeksforgeeks.org/data-structures/', logo: 'https://cdn.simpleicons.org/leetcode/FFA116' },
    ],
  },
  {
    category: 'Familiar & Cloud Tools',
    accent: 'text-purple-400',
    skills: [
      { name: 'PHP', level: 'Familiar', link: 'https://www.php.net/docs.php', logo: 'https://cdn.simpleicons.org/php/777BB4' },
      { name: 'Kotlin', level: 'Familiar', link: 'https://kotlinlang.org/', logo: 'https://cdn.simpleicons.org/kotlin/7F52FF' },
      { name: 'AWS', level: 'Familiar', link: 'https://docs.aws.amazon.com/', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
      { name: 'Better Auth', level: 'Advanced', link: 'https://www.better-auth.com/docs', logo: 'https://cdn.simpleicons.org/auth0/EB5424' },
      { name: 'Git', level: 'Advanced', link: 'https://git-scm.com/doc', logo: 'https://cdn.simpleicons.org/git/F05032' },
      { name: 'GitHub', level: 'Advanced', link: 'https://docs.github.com', logo: 'https://cdn.simpleicons.org/github/white' },
      { name: 'Vercel', level: 'Advanced', link: 'https://vercel.com/docs', logo: 'https://cdn.simpleicons.org/vercel/white' },
      { name: 'Netlify', level: 'Advanced', link: 'https://docs.netlify.com', logo: 'https://cdn.simpleicons.org/netlify/00C7B7' },
      { name: 'VS Code', level: 'Advanced', link: 'https://code.visualstudio.com/docs', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
      { name: 'Postman', level: 'Advanced', link: 'https://learning.postman.com/docs/introduction/overview/', logo: 'https://cdn.simpleicons.org/postman/FF6C37' },
    ],
  },
];

const AcademicCard = () => (
  <div id="education" className="bg-blue-600/5 border border-blue-500/20 rounded-3xl p-6 sm:p-8 mt-16 scroll-mt-24">
    <h3 className="text-blue-400 font-bold text-xs uppercase tracking-widest mb-4">
      Academic Qualifications
    </h3>
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h4 className="text-2xl font-bold">4-Year Diploma in Engineering</h4>
        <p className="text-gray-400 mt-1">
          Computer Technology · CGPA{' '}
          <span className="text-blue-300 font-semibold">3.45</span>
        </p>
      </div>
      <div className="self-start md:self-auto px-4 py-2 rounded-2xl border border-blue-400/40 text-blue-300 text-xs sm:text-sm leading-snug max-w-full text-left md:text-right">
        Focus: Architecture · DBMS · OOP · SE Principles
      </div>
    </div>
  </div>
);

const Skills = () => {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-20 max-w-7xl mx-auto">
      <div
        id="about"
        className="mb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start scroll-mt-24"
      >
        <div>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6 tracking-tighter">
            My Journey
          </h2>
          <p className="text-gray-400 text-base lg:text-lg leading-relaxed">
            I began my path with structured problem-solving — deep diving into{' '}
            <span className="text-white">C/C++</span> and Data Structures &
            Algorithms. I then expanded architectural boundaries with{' '}
            <span className="text-white">Python and Django</span> before
            transitioning fully into the modern web ecosystem —{' '}
            <span className="text-white">React, Next.js, and advanced backends</span>.
          </p>
        </div>
        <div className="space-y-6 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-gray-800">
          <div>
            <h3 className="text-xl font-bold mb-3">Preferred Core Work</h3>
            <ul className="list-disc list-inside text-gray-400 space-y-1.5">
              <li>Scalable full-stack architectures</li>
              <li>Optimized database queries</li>
              <li>Seamless, responsive UI layouts</li>
              <li>Algorithmic problem solving</li>
            </ul>
          </div>
          <div className="pt-4 border-t border-gray-800">
            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">
              Interests & Hobbies
            </h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Outside coding, I spend time reading technical specifications,
              exploring computer architecture, and analyzing code-optimization
              strategies.
            </p>
          </div>
        </div>
      </div>

      <div id="skills" className="mb-16 scroll-mt-24">
        <h2 className="text-4xl lg:text-6xl font-bold mb-4 tracking-tighter">
          Technical Proficiencies
        </h2>
        <p className="text-gray-500 uppercase tracking-widest text-sm">
          Design · Develop · Deploy
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillsData.map((cat, idx) => (
          <div key={idx} className="space-y-5">
            <h3 className={`${cat.accent} font-bold text-xs uppercase tracking-widest`}>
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
                      <img
                        src={skill.logo}
                        alt={skill.name}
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

      <AcademicCard />
    </section>
  );
};

export default Skills;
