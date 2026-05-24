const projectsData = {
  skillsphere: {
    id: 'skillsphere',
    title: 'SkillSphere',
    summary:
      'A comprehensive learning and skill visualization platform tailored for tracking developer proficiencies and resources.',
    tech: ['Next.js', 'Tailwind CSS', 'Better Auth', 'React Icons', 'Swiper', 'daisyUI/HeroUI'],
    techShort: ['Next.js', 'Better Auth', 'HeroUI'],
    live: 'https://skillsphere-eosin.vercel.app/',
    repo: 'https://github.com/dhsuzon/skillsphere',
    challenge:
      'Synchronizing intricate UI states across progressive learning tracks while maintaining pixel-perfect fluid layouts.',
    improvements: [
      'Introduce a personalized recommendation engine for learning tracks.',
      'Add offline-first PWA support so users can revisit lessons without a connection.',
      'Integrate a community layer for peer-to-peer skill validation.',
    ],
    image:
      'https://placehold.co/1200x630/0f172a/60a5fa?text=SkillSphere',
    cardImage:
      'https://placehold.co/800x500/0f172a/60a5fa?text=SkillSphere',
  },
  docappoint: {
    id: 'docappoint',
    title: 'DocAppoint',
    summary:
      'A high-performance medical appointment platform enabling responsive doctor profile matching and automated scheduling.',
    tech: ['Next.js', 'Tailwind CSS', 'Express.js', 'MongoDB', 'Better Auth', 'JWT'],
    techShort: ['Next.js', 'MongoDB', 'Better Auth'],
    live: 'https://docappoint-two.vercel.app/',
    repo: 'https://github.com/dhsuzon/docappoint',
    challenge:
      'Mitigating React hydration mismatch errors while extracting secured authentication session states across server-side boundary scopes.',
    improvements: [
      'Add a real-time slot-locking mechanism so two patients cannot book the same slot.',
      'Build an admin analytics dashboard for clinics to track utilization.',
      'Add SMS / WhatsApp reminders before appointments.',
    ],
    image:
      'https://placehold.co/1200x630/0f172a/34d399?text=DocAppoint',
    cardImage:
      'https://placehold.co/800x500/0f172a/34d399?text=DocAppoint',
  },
  keenkeeper: {
    id: 'keenkeeper',
    title: 'KeenKeeper',
    summary:
      'An organized productivity dashboard managing contextual component architectures with responsive UI constraints.',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'daisyUI', 'Recharts', 'React Icons'],
    techShort: ['Next.js', 'Recharts', 'daisyUI'],
    live: 'https://project-kinkeeper.vercel.app/',
    repo: 'https://github.com/dhsuzon/kinkeeper',
    challenge:
      'Engineering fluid banner and footer subcomponents that seamlessly adjust content layout structures across diverse mobile screens.',
    improvements: [
      'Persist board state to a backend so it syncs across devices.',
      'Add drag-and-drop task reordering with optimistic updates.',
      'Introduce keyboard shortcuts and a command palette for power users.',
    ],
    image:
      'https://placehold.co/1200x630/0f172a/f472b6?text=KeenKeeper',
    cardImage:
      'https://placehold.co/800x500/0f172a/f472b6?text=KeenKeeper',
  },
};

export const projectsList = Object.values(projectsData);
export default projectsData;
