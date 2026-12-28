import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Calendar, ExternalLink, Quote } from "lucide-react";
import type { ReactNode } from "react";
import { SITE_URL } from "@/lib/site";

const PATH = "/journal/infidelity-unlimited-episode-2-premiere";
const URL = `${SITE_URL}${PATH}`;
const TITLE = "Infidelity Unlimited Episode 2 Premieres Tonight | DFRENZY VISUALS";
const HEADLINE =
  'Infidelity Unlimited Episode 2, "The Price of Betrayal", Premieres Tonight at 7PM on VicKiVonTv';
const DESCRIPTION =
  "DFRENZY VISUALS and 81-year-old writer VickiVon continue their AI-produced Nigerian family drama with a second episode in which one opened door changes everything.";
const PUBLISHED = "2026-12-28";
const HERO_IMAGE = "https://i.ytimg.com/vi/rObCv1rjkgs/maxresdefault.jpg";
const HERO_IMAGE_FALLBACK = "https://i.ytimg.com/vi/rObCv1rjkgs/hqdefault.jpg";

export const Route = createFileRoute("/journal/infidelity-unlimited-episode-2-premiere")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:image", content: HERO_IMAGE },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { property: "article:published_time", content: PUBLISHED },
      { name: "author", content: "DFRENZY VISUALS" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMAGE },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: HEADLINE,
          description: DESCRIPTION,
          datePublished: PUBLISHED,
          image: HERO_IMAGE,
          author: { "@type": "Organization", name: "DFRENZY VISUALS" },
          publisher: { "@type": "Organization", name: "DFRENZY VISUALS", url: SITE_URL },
          mainEntityOfPage: { "@type": "WebPage", "@id": URL },
          inLanguage: "en",
        }),
      },
    ],
  }),
  component: ArticlePage,
});

function H2({ children, id }: { children: ReactNode; id: string }) {
  return (
    <h2
      id={id}
      className="mt-14 font-display text-2xl font-bold tracking-[0.06em] text-foreground md:text-3xl"
    >
      {children}
    </h2>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="mt-5 text-[15px] leading-[1.85] text-muted-foreground md:text-base">{children}</p>;
}

function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="my-10 flex gap-4 rounded-xl border border-neon/25 glass-panel p-6 md:p-7">
      <Quote className="mt-1 h-5 w-5 shrink-0 text-neon-bright" />
      <p className="font-display text-base leading-relaxed tracking-[0.02em] text-foreground md:text-lg">
        {children}
      </p>
    </div>
  );
}

function ArticlePage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-10 md:px-8 md:py-14">
      <Link
        to="/journal"
        className="inline-flex items-center gap-2 font-display text-[10px] tracking-[0.3em] text-muted-foreground transition-colors hover:text-neon-bright"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> BACK TO THE JOURNAL
      </Link>

      <div className="mt-8 flex flex-wrap items-center gap-3 font-display text-[10px] tracking-[0.3em] text-muted-foreground">
        <span className="rounded-full border border-neon/40 bg-background/60 px-3 py-1 text-neon-bright">
          PRESS RELEASE
        </span>
        <span className="inline-flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5 text-neon-bright" />
          <time dateTime={PUBLISHED}>DECEMBER 28, 2026</time>
        </span>
        <span>BY DFRENZY VISUALS</span>
      </div>

      <div className="mt-8 font-display text-[10px] tracking-[0.3em] text-neon-bright">
        FOR IMMEDIATE RELEASE
      </div>
      <p className="mt-2 text-sm text-muted-foreground">Lagos, Nigeria · 28 December 2026</p>

      <h1 className="mt-5 font-display text-3xl font-black leading-tight tracking-[0.04em] text-foreground sm:text-5xl">
        {HEADLINE}
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{DESCRIPTION}</p>

      <figure className="mt-8 overflow-hidden rounded-2xl border border-neon/20">
        <img
          src={HERO_IMAGE}
          alt="Infidelity Unlimited Episode 2: The Price of Betrayal"
          width={1280}
          height={720}
          fetchPriority="high"
          decoding="async"
          onError={(event) => {
            if (event.currentTarget.src !== HERO_IMAGE_FALLBACK) {
              event.currentTarget.src = HERO_IMAGE_FALLBACK;
            }
          }}
          className="w-full"
        />
      </figure>

      <div className="mt-8 overflow-hidden rounded-2xl border border-neon/20">
        <div className="relative w-full" style={{ aspectRatio: "16 / 9" }}>
          <iframe
            src="https://www.youtube.com/embed/rObCv1rjkgs"
            title="Infidelity Unlimited Episode 2"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            className="absolute inset-0 h-full w-full"
          />
        </div>
      </div>

      <P>
        DFRENZY VISUALS today announced the premiere of Episode 2 of Infidelity Unlimited, "The Price of Betrayal",
        tonight, Monday 28 December 2026 at 7:00 PM WAT, on the VicKiVonTv YouTube channel.
      </P>
      <P>
        The series follows Benson, a young boy who sees what the adults around him refuse to see. In Episode 2, Naomi
        believes her secret is safe, until one ordinary morning a door opens and her family is shattered in a single
        moment.
      </P>
      <P>
        Infidelity Unlimited is written by VickiVon, an 81-year-old Nigerian storyteller who created the series and its
        full cast of characters. It is produced and directed by Daniel Ebhowe, AI Filmmaker and Creative Director of
        DFRENZY VISUALS, a Lagos-based AI cinematic production studio. Every scene was built with AI filmmaking tools
        and finished with a full colour grade, sound design and original score.
      </P>

      <Callout>
        "Mrs. Vicki wrote a story that feels like it could be happening next door: a family, a secret, and a child who
        sees too much. Episode 2 is where that secret begins to cost everyone something. Our job was to give her words
        the cinematic weight they deserve, and to prove that world-class drama can be made right here in Nigeria with
        AI." — Daniel Ebhowe, AI Filmmaker &amp; Creative Director, DFRENZY VISUALS
      </Callout>

      <Callout>
        "I am 81 years old, and I have been telling stories all my life. To see my characters walk, talk and live on
        screen is something I never imagined. Age is no barrier to creativity. I hope Infidelity Unlimited reminds
        everyone that it is never too late to tell your story." — VickiVon, Writer &amp; Creator, Infidelity Unlimited
      </Callout>

      <H2 id="release-schedule">Release schedule</H2>
      <P>New episode every Monday at 7:00 PM WAT on VicKiVonTv:</P>
      <ul className="mt-5 space-y-3">
        <li className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-bright" />
          <span>
            Episode 1,{' '}
            <a
              href="https://youtu.be/mPxBxm_r2uU"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-bright underline underline-offset-4 hover:text-foreground"
            >
              "He Saw What His Mother Was Hiding"
            </a>
            : out now
          </span>
        </li>
        <li className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-bright" />
          <span>
            Episode 2,{' '}
            <a
              href="https://youtu.be/rObCv1rjkgs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-bright underline underline-offset-4 hover:text-foreground"
            >
              "The Price of Betrayal"
            </a>
            : tonight, 28 December 2026
          </span>
        </li>
        <li className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-bright" />
          <span>Episode 3, "The Cost of Truth": 4 January 2027</span>
        </li>
        <li className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-bright" />
          <span>Episode 4, "The Blind Woman's Game": 11 January 2027</span>
        </li>
      </ul>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
        <a
          href="https://youtu.be/rObCv1rjkgs"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-neon bg-neon/10 px-6 py-3 font-display text-xs font-semibold tracking-[0.2em] text-neon-bright transition-all hover:neon-glow"
        >
          Watch Episode 2 <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <a
          href="https://youtu.be/mPxBxm_r2uU"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-neon/40 px-6 py-3 font-display text-xs font-semibold tracking-[0.2em] text-neon-bright transition-all hover:border-neon hover:bg-neon/5"
        >
          Watch Episode 1 <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
      <a
        href="https://www.youtube.com/@vickivontv"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 text-sm text-neon-bright underline underline-offset-4 hover:text-foreground"
      >
        Subscribe to VicKiVonTv <ExternalLink className="h-3.5 w-3.5" />
      </a>

      <H2 id="about-dfrenzy-visuals">About DFRENZY VISUALS</H2>
      <P>
        DFRENZY VISUALS is a full-service AI cinematic production studio based in Lagos and Uyo, Nigeria, producing
        original drama series, short films, music videos and commercial promos. Visit{' '}
        <Link to="/portfolio" className="text-neon-bright underline underline-offset-4 hover:text-foreground">
          dfrenzyvisuals.com
        </Link>
        .
      </P>

      <H2 id="media-contact">Media contact</H2>
      <P>
        Daniel Ebhowe ·{' '}
        <a
          href="mailto:dfrenzyvisuals@gmail.com"
          className="text-neon-bright underline underline-offset-4 hover:text-foreground"
        >
          dfrenzyvisuals@gmail.com
        </a>
      </P>
      <P>
        Story enquiries: VickiVon ·{' '}
        <a
          href="mailto:gabbiv43@gmail.com"
          className="text-neon-bright underline underline-offset-4 hover:text-foreground"
        >
          gabbiv43@gmail.com
        </a>
      </P>

      <p className="mt-14 text-center font-display text-sm tracking-[0.3em] text-muted-foreground">###</p>
    </article>
  );
}
