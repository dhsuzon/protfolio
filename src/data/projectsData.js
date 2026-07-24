export const projectsData = {
  lifeflow: {
    id: "lifeflow",
    title: "LifeFlow",
    summary:
      "A blood donation platform connecting recipients, donors, volunteers, and administrators. Users can publish blood requests, search for active donors by blood group and location, manage request lifecycles, and contribute funds securely through Stripe.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "HeroUI",
      "Better Auth",
      "Stripe",
      "Swiper",
      "React Icons",
    ],
    techShort: ["Next.js", "Better Auth", "Stripe"],
    live: "https://life-flow-client.vercel.app/",
    repo: "https://github.com/dhsuzon/LifeFlow_client",
    challenge:
      "Orchestrating four distinct role-based dashboards (Donor, Volunteer, Admin, Recipient) with granular permissions while integrating Stripe payment intents and webhook signature verification across server and client boundaries.",
    improvements: [
      "Implement real-time SMS/email notifications for urgent blood requests and donation confirmations.",
      "Add a geolocation-based donor map for nearest-match suggestions within critical time windows.",
      "Build a mobile app wrapper with push notifications for time-sensitive donation appeals.",
    ],
    image: "/Lifeflow.png",
    cardImage: "/Lifeflow.png",
  },
  tutorialspoint: {
    id: "tutorialspoint",
    title: "TutorialsPoint",
    summary:
      "An AI-powered learning platform where users can generate full courses from a topic using Google Gemini. Features an intelligent chat assistant, course management with enroll/unenroll, reviews/ratings, and an admin dashboard with Recharts analytics.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "HeroUI",
      "Better Auth",
      "Google Gemini",
      "TanStack Query",
      "Framer Motion",
      "Swiper",
      "Recharts",
    ],
    techShort: ["Next.js", "Gemini AI", "TanStack Query"],
    live: "https://agentic-client.vercel.app/",
    repo: "https://github.com/dhsuzon/agentic_client",
    challenge:
      "Building a reliable AI course generation pipeline that produces coherent syllabi and content via Gemini while handling regeneration, auto-classification, and maintaining context-aware chat history across the floating assistant widget.",
    improvements: [
      "Add AI-generated quiz and assessment modules for each course to validate learner progress.",
      "Introduce a peer-review system where users can suggest edits to AI-generated course content.",
      "Implement offline course downloads and progress syncing for users with intermittent connectivity.",
    ],
    image: "/tutorialpoints.png",
    cardImage: "/tutorialpoints.png",
  },
  shopnexus: {
    id: "shopnexus",
    title: "ShopNexus",
    summary:
      "A full-stack e-commerce platform with product browsing, advanced search/filter/sort, cart management, secure Stripe checkout, user authentication (email + Google + Facebook), order tracking, and an admin dashboard with sales analytics.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "HeroUI",
      "Better Auth",
      "Stripe",
      "Motion",
      "Swiper",
      "Recharts",
      "MongoDB",
    ],
    techShort: ["Next.js", "Stripe", "Better Auth"],
    live: "https://shopnexus-client.vercel.app/",
    repo: "https://github.com/dhsuzon/shopnexus_client",
    challenge:
      "Managing complex cart state persisted across sessions, implementing Stripe PaymentIntents with webhook fulfillment, and building an admin dashboard that aggregates real-time sales data into meaningful Recharts visualizations.",
    improvements: [
      "Add a personalized product recommendation engine based on browsing history and purchase patterns.",
      "Implement a wishlist with stock-availability alerts and price-drop notifications.",
      "Extend to a multi-vendor marketplace with per-shop dashboards and commission tracking.",
    ],
    image: "/shopnexus.png",
    cardImage: "/shopnexus.png",
  },
};

export const projectsList = Object.values(projectsData);
export default projectsData;
