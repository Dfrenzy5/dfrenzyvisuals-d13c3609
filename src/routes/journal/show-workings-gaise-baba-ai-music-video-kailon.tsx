import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calendar, ExternalLink, Quote } from "lucide-react";
import { SITE_URL } from "@/lib/site";

const PATH = "/journal/show-workings-gaise-baba-ai-music-video-kailon";
const URL = `${SITE_URL}${PATH}`;
const TITLE = "Show Workings: Gaise Baba's AI Music Video by Kailon";
const HEADLINE = 'Inside "Show Workings": The AI Music Video Directed by Kailon';
const DESCRIPTION =
  'Gaise Baba and Greatman Takit performed it. AI built the visuals. Meet Kailon, the filmmaker who directed the "Show Workings" music video.';
const PUBLISHED = "2026-12-28";
const VIDEO_IMAGE = "https://img.youtube.com/vi/iNycGRG1cSM/maxresdefault.jpg";
const VIDEO_NAME =
  "Gaise Baba ft. Greatman Takit – SHOW WORKINGS (Official Music Video)";
const VIDEO_DESCRIPTION =
  "Official music video for Show Workings by Gaise Baba featuring Greatman Takit, directed by Kailon, with AI-generated visuals based on the artists' performance footage.";
const FILMMAKER_BIO =
  "Oluseyi Ayankogbe, known as Kailon, is the Creative Director and CEO of Kailon Arts. He also makes music as Doktor Santi, so he directs music videos with a musician's ear.";

// Portrait supplied for this feature.
const KAILON_PHOTO: string | null = "/images/oluseyi-ayankogbe-kailon-ai-filmmaker.webp";

const FAQS = [
  {
    question: 'Who directed the "Show Workings" music video?',
    answer: "Oluseyi Ayankogbe, known as Kailon, of Kailon Arts.",
  },
  {
    question: 'Is the "Show Workings" video AI-generated?',
    answer:
      "The visuals are AI-generated, based on real performance footage supplied by the artists.",
  },
  {
    question: 'Who is featured on "Show Workings"?',
    answer: "Greatman Takit, with a rap verse.",
  },
  {
    question: 'What does "Show Workings" mean?',
    answer: "Faith and identity should be seen in action, not only talked about.",
  },
  {
    question: 'Which album is "Show Workings" on?',
    answer: "God Is Cooking by Gaise Baba, track 2.",
  },
  {
    question: "Did DFRENZY VISUALS make this video?",
    answer:
      "No. This is an independent feature by DFRENZY VISUALS celebrating the work of another filmmaker.",
  },
] as const;

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      headline: HEADLINE,
      description: DESCRIPTION,
      image: VIDEO_IMAGE,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      mainEntityOfPage: { "@type": "WebPage", "@id": URL },
      author: {
        "@type": "Person",
        "@id": `${SITE_URL}/ai-filmmaker#daniel-ebhowe`,
        name: "Daniel Ebhowe",
        url: `${SITE_URL}/ai-filmmaker`,
      },
      publisher: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#dfrenzy-visuals`,
        name: "DFRENZY VISUALS",
        url: SITE_URL,
      },
      about: [{ "@id": `${URL}#kailon` }, { "@id": `${URL}#video` }],
    },
    {
      "@type": "VideoObject",
      "@id": `${URL}#video`,
      name: VIDEO_NAME,
      description: VIDEO_DESCRIPTION,
      thumbnailUrl: VIDEO_IMAGE,
      uploadDate: "2026-12-23T00:00:00+01:00",
      duration: "PT2M28S",
      embedUrl: "https://www.youtube.com/embed/iNycGRG1cSM",
      director: { "@id": `${URL}#kailon` },
      publisher: {
        "@type": "Person",
        name: "Gaise Baba",
        url: "https://gaisebaba.com",
      },
    },
    {
      "@type": "Person",
      "@id": `${URL}#kailon`,
      name: "Oluseyi Ayankogbe",
      alternateName: ["Kailon", "Doktor Santi"],
      jobTitle: "Creative Director & CEO",
      worksFor: { "@type": "Organization", name: "Kailon Arts" },
      ...(KAILON_PHOTO ? { image: `${SITE_URL}${KAILON_PHOTO}` } : {}),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Journal",
          item: `${SITE_URL}/journal`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: HEADLINE,
          item: URL,
        },
      ],
    },
  ],
};

export const Route = createFileRoute("/journal/show-workings-gaise-baba-ai-music-video-kailon")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { property: "og:image", content: VIDEO_IMAGE },
      {
        property: "og:image:alt",
        content:
          "Show Workings by Gaise Baba featuring Greatman Takit, directed by Kailon",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: VIDEO_IMAGE },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(STRUCTURED_DATA),
      },
    ],
  }),
  component: ArticlePage,
});

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="pt-10 text-3xl font-bold tracking-tight text-white md:text-4xl">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-lg leading-8 text-white/75">{children}</p>;
}

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
      <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-white/40">
        <Quote className="h-4 w-4" />
        DFRENZY'S TAKE
      </div>

      <div className="text-xl font-semibold leading-8 text-white md:text-2xl">
        {children}
      </div>
    </div>
  );
}

function ArticlePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <article className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <Link
          to="/journal"
          className="mb-10 inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Journal
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-xs tracking-[0.18em] text-white/40">
          <span>DFRENZY AI DAILY · FILMMAKER FEATURE</span>

          <span className="h-1 w-1 rounded-full bg-white/20" />

          <span className="inline-flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5" />
            DECEMBER 28, 2026
          </span>
        </div>

        <h1 className="mt-7 text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          {HEADLINE}
        </h1>

        <p className="mt-7 max-w-3xl text-xl leading-8 text-white/55">
          Gaise Baba and Greatman Takit really performed "Show Workings". The
          visuals around those performances were generated with AI. The director
          is Oluseyi Ayankogbe, known as Kailon, Creative Director and CEO of
          Kailon Arts.
        </p>

        <div className="mt-8 border-y border-white/10 py-5 text-sm text-white/45">
          By <span className="font-medium text-white/75">Daniel Ebhowe</span> —
          AI Filmmaker & Creative Director, DFRENZY VISUALS
          <br />
          December 28, 2026
        </div>

        <figure className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
            <div className="aspect-video">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/iNycGRG1cSM"
                title={VIDEO_NAME}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>

          <figcaption className="mt-3 text-sm leading-6 text-white/45">
            "Show Workings" by Gaise Baba ft. Greatman Takit. Directed by Kailon.
            Video:{" "}
            <a
              href="https://youtu.be/iNycGRG1cSM"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/65 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
            >
              Gaise Baba on YouTube
            </a>
            .
          </figcaption>
        </figure>

        <div className="mt-12 space-y-8">
          <H2>How the Video Was Made</H2>

          <P>
            The artists supplied footage of themselves performing and lip-syncing
            to the song. That footage became the input, and the visuals were
            generated with AI. The performances are human; the images are
            AI-generated.
          </P>

          <Callout>
            Real performances. AI-generated visuals. That is the workings behind
            "Show Workings".
          </Callout>

          <H2>Why It Matters for AI Filmmaking</H2>

          <P>
            Lip sync and believable performance are two of{" "}
            <Link
              to="/journal/how-to-create-consistent-characters-ai-filmmaking"
              className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
            >
              the hardest things to get right in AI video
            </Link>
            . Starting from real performances gives the AI genuine timing,
            expression and body language to follow.
          </P>

          <P>
            For musicians, this approach opens up ambitious visuals without a
            full location shoot, while the artist stays at the centre of the
            video.
          </P>

          <H2>What "Show Workings" Is About</H2>

          <P>
            "Show Workings" is track 2 on Gaise Baba's 13-track album God Is
            Cooking, released on August 14, 2026. The music video followed on
            December 23, 2026.
          </P>

          <P>
            Its idea is simple: if you know who you are, your life should prove
            it. Moving between Yoruba, Pidgin and English, Gaise Baba sings about
            a calm confidence rooted in faith, with no need for noise or outside
            approval. Greatman Takit's rap verse then raises the energy, turning
            the message towards identity, grace and getting to work.
          </P>

          <div className="flex flex-wrap gap-x-6 gap-y-3 border-y border-white/10 py-5">
            <a
              href="https://onerpm.link/Godiscooking"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-white"
            >
              Listen to God Is Cooking
              <ExternalLink className="h-4 w-4" />
            </a>

            <a
              href="https://gaisebaba.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-white"
            >
              Gaise Baba's website
              <ExternalLink className="h-4 w-4" />
            </a>

            <a
              href="https://www.instagram.com/gaisebaba"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-white"
            >
              Gaise Baba on Instagram
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <H2>Meet the Filmmaker: Oluseyi Ayankogbe (Kailon)</H2>

          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 md:p-8">
            {KAILON_PHOTO ? (
              <div className="grid gap-6 md:grid-cols-[240px_minmax(0,1fr)] md:items-center">
                <img
                  src={KAILON_PHOTO}
                  width={1200}
                  height={1600}
                  loading="lazy"
                  alt="Oluseyi Ayankogbe (Kailon), AI filmmaker and Creative Director of Kailon Arts"
                  className="aspect-[3/4] w-full rounded-xl object-cover"
                />
                <P>{FILMMAKER_BIO}</P>
              </div>
            ) : (
              <P>{FILMMAKER_BIO}</P>
            )}
          </div>

          <H2>Frequently Asked Questions</H2>

          <div className="space-y-6">
            {FAQS.map(({ question, answer }) => (
              <div key={question} className="border-b border-white/10 pb-6">
                <h3 className="text-xl font-semibold leading-7 text-white">
                  {question}
                </h3>
                <p className="mt-3 text-lg leading-8 text-white/75">{answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 border-t border-white/10 pt-10">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              Want an AI Music Video for Your Song?
            </h2>

            <p className="mt-5 text-lg leading-8 text-white/75">
              DFRENZY VISUALS creates cinematic AI music videos, films and
              commercials for artists and brands.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-white/85"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/[0.05]"
              >
                View Our Portfolio
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-14 border-t border-white/10 pt-8">
            <p className="text-sm leading-6 text-white/40">
              DFRENZY AI DAILY — AI • Cinema • Creativity • The Future of
              Filmmaking
            </p>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/60 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Journal
            </Link>

            <Link
              to="/ai-filmmaker"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/60 transition-colors hover:text-white"
            >
              Explore Daniel Ebhowe
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
