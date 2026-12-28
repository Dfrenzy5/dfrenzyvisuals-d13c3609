export type JournalCategory = "Portfolio" | "Event" | "Article" | "Press Release";

export type JournalStatus =
  | "In Production"
  | "Submitted"
  | "Live"
  | "Archived"
  | "Completed";

export interface JournalEntry {
  id: string;
  date: string;
  category: JournalCategory;
  title: string;
  description: string;
  status?: JournalStatus;
  url?: { label: string; href: string };
  to?: {
    label: string;
    route: string;
    params?: Record<string, string>;
  };
}

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "show-workings-gaise-baba-ai-music-video-kailon",
    date: "2026-12-28",
    category: "Article",
    title: 'Inside "Show Workings": The AI Music Video Directed by Kailon',
    description: "Real performances, AI-generated visuals: how Kailon directed the Show Workings music video for Gaise Baba and Greatman Takit.",
    status: "Live",
    to: { label: "Read Article", route: "/journal/show-workings-gaise-baba-ai-music-video-kailon" },
  },
  {
    id: "infidelity-unlimited-episode-2-premiere",
    date: "2026-12-28",
    category: "Press Release",
    title: "Infidelity Unlimited Episode 2, \"The Price of Betrayal\", Premieres Tonight at 7PM on VicKiVonTv",
    description: "DFRENZY VISUALS and 81-year-old writer VickiVon continue their AI-produced Nigerian family drama with a second episode in which one opened door changes everything.",
    status: "Live",
    to: { label: "Read Press Release", route: "/journal/infidelity-unlimited-episode-2-premiere" },
  },
  {
    id: "higgsfield-1000000-talent-contest",
    date: "2026-11-21",
    category: "Article",
    title: "Higgsfield's $1,000,000 Talent Contest: A New Opportunity for AI Filmmakers",
    description: "A million-dollar global AI film competition, 20 awards, and why the opportunity is about storytelling, direction, cinematography, sound, editing, and creative vision—not just AI visuals.",
    status: "Live",
    to: { label: "Read Article", route: "/journal/higgsfield-1000000-talent-contest" },
  },
  
{
  id: "kling-4-ai-filmmaking-future",
  date: "2026-09-29",
  category: "Article",
  title: "Kling 4.0 and the Future of AI Filmmaking",
  description:
    "How Kling 4.0 represents the next evolution of AI video generation and what it means for AI filmmakers, cinematic storytelling, and the future of production.",
  status: "Live",
  to: {
    label: "Read Article",
    route: "/journal/kling-4-ai-filmmaking-future",
  },
},
  {
  id: "i-need-a-very-good-ai-filmmaker",
  date: "2026-09-22",
  category: "Article",
  title: "I Need a Very Good AI Filmmaker: How Do I Find the Right One?",
  description:
    "A practical guide to evaluating AI filmmakers for movies, commercials, brand films and cinematic AI video.",
  status: "Live",
  to: {
    label: "Read Article",
    route: "/journal/i-need-a-very-good-ai-filmmaker",
  },
},
    {
    id: "how-to-create-consistent-characters-ai-filmmaking",
    date: "2026-09-20",
    category: "Article",
    title: "How to Create Consistent Characters in AI Filmmaking",
    description:
      "A practical guide to maintaining character identity, wardrobe, continuity, and cinematic consistency across AI-generated shots and scenes.",
    status: "Live",
    to: {
      label: "Read Article",
      route: "/journal/how-to-create-consistent-characters-ai-filmmaking",
    },
  },
  {
    id: "how-much-ai-filmmakers-earn-2026",
    date: "2026-09-01",
    category: "Article",
    title: "How Much Do AI Filmmakers Earn? The 2026 Global & Nigerian Salary Guide",
    description:
      "A practical look at AI filmmaking income across global and Nigerian markets, from salaried AI-video roles to freelance production and remote international work.",
    status: "Live",
    to: {
      label: "Read Article",
      route: "/journal/how-much-do-ai-filmmakers-earn-2026",
    },
  },
  {
    id: "ai-cinema-festival-era-africa",
    date: "2026-09-01",
    category: "Article",
    title:
      "AI Cinema Has Entered Its Festival Era — And Africa Is Part of the Story",
    description:
      "NAIFF 2026, Godzilla in Lagos, and the growing festival ecosystem showing how African filmmakers are beginning to shape the future of AI cinema.",
    status: "Live",
    to: {
      label: "Read Article",
      route: "/journal/ai-cinema-festival-era-africa",
    },
  },
  {
    id: "ai-films-are-entering-real-cinema",
    date: "2026-09-01",
    category: "Article",
    title:
      "AI Films Aren't Just Experiments Anymore — They're Starting to Enter Real Cinema",
    description:
      "Robert Gaudette's award-winning AI short shows how generative filmmaking is moving beyond experiments and into serious cinematic storytelling.",
    status: "Live",
    to: {
      label: "Read Article",
      route: "/journal/ai-films-are-entering-real-cinema",
    },
  },
  {
    id: "grok-imagine-video-1-5-ai-video",
    date: "2026-09-01",
    category: "Article",
    title: "Grok Imagine Video 1.5: Is AI Video Finally Getting Easier?",
    description:
      "Text-to-video, image-to-video, references, editing and audio — what Grok Imagine Video 1.5 actually means for AI filmmakers.",
    status: "Live",
    to: {
      label: "Read Article",
      route: "/journal/grok-imagine-video-1-5-ai-video",
    },
  },
  {
    id: "3am-the-hotel-dreams-submitted",
    date: "2026-08-28",
    category: "Event",
    title: "Submitted — 3AM (The Hotel Dreams) for Suite Dreams GenJam",
    description:
      "Entered the Suite Dreams GenJam challenge for Machine Cinema's Warsaw Glitch festival with an original AI short film.",
    status: "Submitted",
    to: {
      label: "Watch Film",
      route: "/portfolio/$slug",
      params: { slug: "3am-the-hotel-dreams" },
    },
  },
  {
    id: "certified-higgsfield-academy",
    date: "2026-07-01",
    category: "Event",
    title: "Certified — The AI Filmmaking Pipeline (Higgsfield Academy)",
    description:
      "Completed the Cinema Studio Pro Guide certification through Higgsfield Academy, reinforcing DFrenzy Visuals' AI filmmaking pipeline expertise.",
    status: "Completed",
  },
  {
    id: "the-leopard-king-live",
    date: "2026-08-01",
    category: "Portfolio",
    title: "The Leopard King — Now Live",
    description:
      "A three-act cinematic trailer built entirely with AI — Seedance 2.0 animation, Grok storyboarding, and an original Suno score. Watch the full piece in our portfolio.",
    status: "Live",
    to: {
      label: "Watch Film",
      route: "/portfolio/$slug",
      params: { slug: "the-leopard-king" },
    },
  },
  {
    id: "warsaw-glitch-suite-dreams",
    date: "2026-08-01",
    category: "Event",
    title: 'Competing in Warsaw Glitch — "Suite Dreams" AI Filmmaking Challenge',
    description:
      "Completed and submitted to the Suite Dreams GenJam challenge for Machine Cinema's Warsaw Glitch festival as an original AI short film.",
    status: "Completed",
  },
  {
    id: "the-inheritance-the-reading",
    date: "2026-08-01",
    category: "Portfolio",
    title: "THE INHERITANCE: The Reading",
    description:
      "A completed 29-shot AI-generated festival short film developed for the Astana AI Film Festival and Token AI Film Festival.",
    status: "Completed",
  },
  {
    id: "diamond-project-business-conference-promo",
    date: "2026-08-01",
    category: "Portfolio",
    title: "Diamond Project Business Conference Promo",
    description:
      "A completed 10-clip cinematic event promo produced for a Lagos business conference.",
    status: "Completed",
  },
];
