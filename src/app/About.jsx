const AboutMe = () => {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-20 max-w-7xl mx-auto scroll-mt-24"
    >
      <div className="mb-12 sm:mb-16 text-center sm:text-left">
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 tracking-tighter">
          About Me
        </h2>
        <p className="text-gray-500 uppercase tracking-widest text-xs sm:text-sm">
          Passion · Purpose · Progress
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            I&apos;m <span className="text-white">Dider Hussaian Suzon</span>,
            a Full Stack Developer. My journey into programming started from a
            deep interest in building digital solutions and solving complex
            problems. I began with core programming fundamentals, Data
            Structures, and Python, then transitioned into modern web
            development — specialising in{" "}
            <span className="text-white">
              Next.js, React, and the MERN stack
            </span>
            . I love turning ideas into clean, scalable, and high-performance
            web applications.
          </p>
        </div>
        <div className="space-y-6 bg-slate-900/50 p-6 sm:p-8 rounded-3xl border border-gray-800">
          <div>
            <h3 className="text-xl font-bold mb-3">Preferred Core Work</h3>
            <ul className="list-disc list-inside text-gray-400 space-y-1.5">
              <li>Scalable full-stack architectures with modern frameworks</li>
              <li>AI-integrated web applications (e.g., TutorialsPoint)</li>
              <li>Optimised, high-performance backend systems</li>
              <li>Seamless, responsive UI/UX experiences</li>
            </ul>
          </div>
          <div className="pt-4 border-t border-gray-800">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
              Interests & Hobbies
            </h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Outside coding, I enjoy sports, gaming, and reading. I love
              exploring tech trends, refining my projects, and discovering new
              ways to improve my development workflow. My creative process
              always starts with understanding the full workflow — I plan it
              out in my notebook before writing a single line of code.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default AboutMe;
