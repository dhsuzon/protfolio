import Image from 'next/image';

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/dhsuzon',
    hover: 'hover:border-blue-500',
    path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/dider-hossain-suzon/',
    hover: 'hover:border-blue-500',
    path: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z',
  },
  {
    label: 'Email',
    href: 'mailto:diderhossainsuzon@gmail.com',
    hover: 'hover:border-red-400',
    path: 'M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm0 2.574l-12-9.725v15.438h24v-15.438l-12 9.725z',
  },
];

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-[90vh] grid grid-cols-12 items-center gap-8 sm:gap-10 lg:gap-24 px-4 sm:px-6 lg:px-20 py-12 sm:py-16 lg:py-24 max-w-7xl mx-auto scroll-mt-24"
    >
      <div className="col-span-12 lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
        <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-linear-to-b from-white to-gray-500 leading-tight wrap-break-word">
          Dider Hussain Suzon
        </h1>
        <p className="text-base sm:text-xl lg:text-2xl text-blue-400 mb-6 font-medium">
          Full-Stack Developer · MERN & Next.js Expert
        </p>
        <p className="text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed text-base sm:text-lg">
          Based in <span className="text-white">Sylhet, Bangladesh</span>. I build
          scalable full-stack architectures, write optimized database queries, and
          enjoy solving algorithmic challenges.
        </p>

        <div className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-5 items-center">
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4" />
            </svg>
            Download Resume
          </a>

          <div className="flex gap-3 items-center">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
                className={`p-3 sm:p-3.5 bg-gray-900 border border-gray-800 rounded-full ${s.hover} transition-colors`}
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-5 flex justify-center order-1 lg:order-2">
        <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border border-gray-800 bg-slate-900 shadow-2xl">
          <Image
            src="/profile_image.png"
            alt="Dider Hussain Suzon"
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 256px, 224px"
            priority
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
