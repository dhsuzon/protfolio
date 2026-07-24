import Hero from "./Hero";
import AboutMe from "./About";
import Skills from "./Skills";
import EducationCard from "./Education";
import Projects from "./Projects";

const contactChannels = [
  {
    label: "Email",
    value: "diderhossainsuzon@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=diderhossainsuzon@gmail.com",
    accent: "group-hover:bg-blue-600/20 group-hover:text-blue-300",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l9 6 9-6m-18 0v8a2 2 0 002 2h14a2 2 0 002-2V8m-18 0a2 2 0 012-2h14a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "+880 1882-043240",
    href: "tel:+8801882043240",
    accent: "group-hover:bg-purple-600/20 group-hover:text-purple-300",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h2.28a1 1 0 01.95.68l1.5 4.5a1 1 0 01-.5 1.21l-1.86.93a11 11 0 005.52 5.52l.93-1.86a1 1 0 011.21-.5l4.5 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.7 21 3 14.3 3 6V5z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    value: "+880 1871-660165",
    href: "https://wa.me/8801871660165",
    accent: "group-hover:bg-green-600/20 group-hover:text-green-300",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.52 3.48A11.93 11.93 0 0012 0C5.37 0 0 5.37 0 12c0 2.11.55 4.17 1.6 5.99L0 24l6.18-1.62A11.94 11.94 0 0012 24c6.63 0 12-5.37 12-12 0-3.19-1.24-6.18-3.48-8.52zM12 22a9.94 9.94 0 01-5.07-1.39l-.36-.21-3.67.96.98-3.58-.24-.37A9.95 9.95 0 012 12C2 6.48 6.48 2 12 2s10 4.48 10 10-4.48 10-10 10zm5.47-7.14c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.36.22-.66.07-.3-.15-1.25-.46-2.38-1.46-.88-.78-1.47-1.75-1.64-2.05-.18-.3-.02-.46.13-.6.13-.13.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.68-1.65-.93-2.27-.25-.6-.5-.52-.68-.53l-.58-.01c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.47 1.7.6.71.22 1.36.19 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.07-.13-.27-.2-.57-.35z" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/30">
        <div className="max-w-[100vw] overflow-x-hidden">
          <Hero />
          <AboutMe />
          <Skills />
          <EducationCard />
          <Projects />

          <section
            id="contact"
            className="py-16 sm:py-24 px-4 sm:px-6 lg:px-20 border-t border-gray-900 bg-black/40 scroll-mt-24"
          >
            <div className="max-w-7xl mx-auto text-center mb-12 sm:mb-14">
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 tracking-tighter">
                Contact
              </h2>
              <p className="text-gray-500 uppercase tracking-widest text-xs sm:text-sm">
                Direct Channels
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 max-w-4xl mx-auto mb-16">
                {contactChannels.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex flex-col items-center gap-4 p-6 rounded-2xl border border-gray-800 hover:border-gray-700 bg-gray-900/40 transition-all"
                  >
                    <span className={`p-3 rounded-xl bg-white/5 text-white transition-all ${c.accent}`}>
                      {c.icon}
                    </span>
                    <div>
                      <p className="text-xs sm:text-sm uppercase tracking-widest text-gray-500 mb-1">
                        {c.label}
                      </p>
                      <p className="font-medium text-sm sm:text-base text-gray-100 wrap-break-word">{c.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          <footer className="border-t border-gray-900 py-8 px-6 text-center">
            <p className="text-gray-500 text-sm">
              © 2026 Dider Hussaun Suzon. Built with Next.js & Tailwind CSS. All Rights Reserved.
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}
