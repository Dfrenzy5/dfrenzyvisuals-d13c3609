import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Clapperboard, Film, Sparkles, Crown, Plus, Tv } from "lucide-react";
import { SITE_URL } from "@/lib/site";
import { Container, Section } from "@/components/ui-studio/Container";
import { Reveal } from "@/components/ui-studio/Reveal";

type PricingRegion = "ng" | "intl";

const parsePricingRegion = (value: unknown): PricingRegion | undefined =>
  value === "ng" || value === "intl" ? value : undefined;

export const Route = createFileRoute("/pricing")({
  validateSearch: (search) => ({
    region: parsePricingRegion(search["region"]),
  }),
  head: () => ({
    meta: [
      { title: "Pricing — Cinematic AI Production | DFRENZY VISUALS" },
      {
        name: "description",
        content:
          "AI video pricing in Nigeria and worldwide. Promos from ₦180,000, brand commercials from ₦300,000, short films from ₦450,000 — plus international and enterprise production from $750.",
      },
      { property: "og:title", content: "Pricing — Cinematic AI Production | DFRENZY VISUALS" },
      {
        property: "og:description",
        content:
          "Choose a production level — Event & Social Promo, Brand Commercial, Narrative Film & Series Pilot, Micro-Drama Series, Long-Form & Episodic, or Studio Production — or request a custom quote.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/pricing` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/pricing` }],
  }),
  component: PricingPage,
});

type Tier = {
  num: string;
  name: string;
  Icon: typeof Film;
  price: string;
  intl: string;
  badge?: string;
  premium?: boolean;
  description: string;
  includesLabel: string;
  includes: string[];
  idealLabel: string;
  ideal: string[];
  note?: string;
  cta: string;
};

type NairaService = { name: string; Icon: typeof Film; levels: { level: string; price: string; scope: string; popular?: boolean }[] };

const nairaServices: NairaService[] = [
  {
    name: "EVENT, CHURCH & SOCIAL PROMO",
    Icon: Sparkles,
    levels: [
      { level: "STARTER", price: "₦180,000", scope: "Up to 30 seconds · 6 shots · music · 1 revision round" },
      { level: "STANDARD", price: "₦350,000", scope: "Up to 60 seconds · 10 shots · voiceover · sound design · 2 revision rounds", popular: true },
      { level: "PREMIUM", price: "₦750,000", scope: "Up to 90 seconds · custom characters · voiceover · 3 social cutdowns · 2 revision rounds" },
    ],
  },
  {
    name: "BRAND & PRODUCT COMMERCIAL",
    Icon: Clapperboard,
    levels: [
      { level: "STARTER", price: "₦300,000", scope: "30 seconds · 1 format · music · 1 revision round" },
      { level: "STANDARD", price: "₦650,000", scope: "30–60 seconds · 3 formats · voiceover · commercial usage rights · 2 revision rounds", popular: true },
      { level: "PREMIUM", price: "From ₦1,500,000", scope: "Campaign-grade commercial · 4K master · social cutdowns · 2 revision rounds" },
    ],
  },
  {
    name: "SHORT FILM & STORY VIDEO",
    Icon: Film,
    levels: [
      { level: "STARTER", price: "₦450,000", scope: "Up to 60 seconds · 1–2 characters · 1 revision round" },
      { level: "STANDARD", price: "₦900,000", scope: "Up to 2 minutes · dialogue · captions · 2 revision rounds", popular: true },
      { level: "PREMIUM", price: "From ₦2,000,000", scope: "Longer runtime · multiple locations · VFX · 4K master · 2 revision rounds" },
    ],
  },
];

const tiers: Tier[] = [
  {
    num: "01",
    name: "EVENT & SOCIAL PROMO",
    Icon: Sparkles,
    price: "From $750",
    intl: "International & enterprise clients",
    description:
      "Premium cinematic promos for events, launches and social campaigns — music-led, fast-turnaround and built to stop the scroll.",
    includesLabel: "INCLUDES",
    includes: [
      "15–60 second cinematic promo",
      "Creative concept development",
      "AI-generated cinematic visuals",
      "Up to 12 shots",
      "Music & full sound design",
      "Brand and event information integration",
      "Professional voiceover where required",
      "Professional editing & colour grade",
      "2 revision rounds",
      "1080p HD delivery in your required aspect ratios",
    ],
    idealLabel: "IDEAL FOR",
    ideal: ["Event & conference promos", "Social media campaigns", "Product teasers", "Brand announcements"],
    cta: "START A PROJECT",
  },
  {
    num: "02",
    name: "BRAND COMMERCIAL",
    Icon: Clapperboard,
    price: "From $2,000",
    intl: "International & enterprise clients",
    badge: "MOST POPULAR",
    description: "Our signature production for brands that want advertising that feels like cinema.",
    includesLabel: "INCLUDES",
    includes: [
      "30–60 second cinematic commercial",
      "Creative direction",
      "Script development or script refinement",
      "Storyboard / shot planning",
      "Character or product consistency",
      "Multi-scene AI production",
      "Cinematic camera direction",
      "Professional voiceover where required",
      "Professional sound design",
      "Music",
      "Colour finishing",
      "2 revision rounds",
      "Multiple delivery formats",
      "Commercial usage rights",
    ],
    idealLabel: "IDEAL FOR",
    ideal: [
      "Product launches",
      "Brand campaigns",
      "Corporate advertising",
      "Social campaigns",
      "Promotional films",
    ],
    cta: "START A PROJECT",
  },
  {
    num: "03",
    name: "NARRATIVE FILM & SERIES PILOT",
    Icon: Film,
    price: "From $2,500",
    intl: "International & enterprise clients",
    description:
      "For stories that need characters, dialogue and continuity — short films, series pilots and proofs of concept built to be reused across future episodes.",
    includesLabel: "INCLUDES",
    includes: [
      "Up to 60 seconds — longer runtimes priced by scope",
      "Story development & screenplay refinement",
      "Character & location design with client approval",
      "Consistent characters across every shot",
      "Dialogue with lip-synced performance",
      "Reusable character reference sheets",
      "Frame-by-frame continuity QA",
      "Cinematic sound design & licensed music",
      "Professional editing & colour grading",
      "Captions and SRT subtitle file",
      "Generation & rights records",
      "2 revision rounds",
    ],
    idealLabel: "IDEAL FOR",
    ideal: [
      "Series pilots & proofs of concept",
      "Short films",
      "Educational & corporate drama",
      "Brand stories",
      "Film trailers",
    ],
    cta: "START A PROJECT",
  },
  {
    num: "04",
    name: "MICRO-DRAMA SERIES",
    Icon: Tv,
    price: "From $1,500",
    intl: "3-episode pilot",
    description:
      "Short, addictive episodes with a hook at the start and a cliffhanger at the end, built for mobile viewing and vertical drama platforms.",
    includesLabel: "INCLUDES",
    includes: [
      "Pilot: 3 episodes of up to 90 seconds each, from $1,500 total ($500 per episode)",
      "Standard series: from $250 per episode of up to 90 seconds, so 20 episodes start from $5,000. Dialogue-led scenes with reusable characters and locations",
      "Premium series: from $450 per episode of up to 90 seconds, so 20 episodes start from $9,000. Action, multiple locations, richer camera work and 1080p finish",
      "Minimum order of 20 episodes for a full series",
      "Vertical 9:16 or widescreen 16:9",
      "Character and location design with client approval",
      "Consistent characters across every episode",
      "Dialogue, sound design and music",
      "Captions and SRT subtitle files",
      "2 revision rounds on the pilot, 1 round per batch of episodes on the full series",
    ],
    idealLabel: "IDEAL FOR",
    ideal: ["Drama apps", "YouTube and TikTok series", "Streaming platforms", "Story-led brands"],
    note: "A paid pilot comes first, so characters, look and pacing are approved before the full series begins. The pilot costs more per episode because it covers the one-time setup: character design, locations and visual style. The full series reuses that work, so the rate per episode drops. Episodes longer than 90 seconds are priced by runtime. 50% deposit to begin production.",
    cta: "DISCUSS YOUR SERIES",
  },
  {
    num: "05",
    name: "LONG-FORM & EPISODIC",
    Icon: Tv,
    price: "From $5,000",
    intl: "Naira quotes at the prevailing exchange rate",
    description:
      "For 30-minute narrative films and episodic series. The Standard tier keeps the cost per minute low with fewer locations, reusable characters and sets, and simpler, dialogue-led scenes. The Cinematic tier brings the full visual ambition of our short films to long-form.",
    includesLabel: "INCLUDES",
    includes: [
      "One 30-minute episode or standalone film",
      "Standard tier from $5,000 (2–3 weeks) — from $4,000 per film with confirmed monthly volume",
      "Cinematic tier from $15,000 (4–6 weeks) — multi-location, suspense/action, VFX, 4K master",
      "Full character, wardrobe & location continuity bible",
      "Structured for recurring, series-based or episodic delivery",
      "Frame-by-frame AI-QC pass before final export",
      "Watermarked preview ahead of final delivery",
    ],
    idealLabel: "IDEAL FOR",
    ideal: [
      "Episodic drama series",
      "Book / novel adaptations",
      "Long-term volume production contracts",
      "Recurring monthly production partners",
    ],
    note: "50% deposit to begin production; rights transfer on final payment. A pilot episode is recommended before committing to a full series or long-term volume contract.",
    cta: "DISCUSS YOUR SERIES",
  },
  {
    num: "06",
    name: "STUDIO PRODUCTION",
    Icon: Crown,
    price: "CUSTOM QUOTE",
    intl: "Projects start from $25,000",
    premium: true,
    description:
      "For ambitious productions that go beyond a single film. From cinematic short films to episodic productions and feature-length projects, we build a dedicated AI-native production pipeline around the project.",
    includesLabel: "PRODUCTION MAY INCLUDE",
    includes: [
      "Full screenplay development",
      "Character bible & visual bible",
      "World / environment development",
      "Scene & shot design",
      "AI cinematography",
      "Character performance",
      "Dialogue & voice production",
      "Advanced VFX",
      "Multi-scene continuity",
      "Sound design & original music",
      "Editing & colour finishing",
      "Multiple aspect ratios",
      "Episode production",
      "Trailer & promotional cutdowns",
    ],
    idealLabel: "SUITABLE FOR",
    ideal: [
      "AI short films",
      "Film trailers",
      "Web series",
      "Episodic productions",
      "Music films",
      "Branded entertainment",
      "Feature-length AI films",
      "Large-scale creative campaigns",
    ],
    note: "Final pricing is determined by screenplay length, number of scenes, characters, visual complexity, production requirements and delivery scope.",
    cta: "DISCUSS YOUR PROJECT",
  },
];

const addOns: { name: string; price: string }[] = [
  { name: "ADDITIONAL REVISION ROUND", price: "From $100" },
  { name: "ADDITIONAL SOCIAL CUTDOWN", price: "From $75" },
  { name: "ADDITIONAL VOICE CHARACTER", price: "From $75" },
  { name: "ADDITIONAL SCENE", price: "From $150" },
  { name: "ADDITIONAL CHARACTER", price: "From $100" },
  { name: "HUMAN VOICE ACTORS", price: "Quoted per role, with full buyout" },
  { name: "ADVANCED VFX / COMPLEX ACTION SEQUENCE", price: "Quoted per scene" },
  { name: "RUSH PRODUCTION", price: "+25–50%" },
  { name: "4K / PREMIUM MASTERING", price: "From $250" },
];

const everyProject = [
  {
    title: "CREATIVE DIRECTION",
    body: "A human-led creative process from concept to final frame.",
  },
  {
    title: "AI PRODUCTION",
    body: "Professional generative workflows on paid, commercially licensed platforms, selected according to the project's visual requirements.",
  },
  {
    title: "POST-PRODUCTION",
    body: "Editing, sound, colour and finishing are treated as part of the filmmaking process — not an afterthought.",
  },
  {
    title: "USAGE RIGHTS",
    body: "On final payment, full rights in the delivered film are assigned to you. Licensed music, voices and talent are cleared for use within the film; paid-media, exclusivity or extended third-party licensing beyond the agreed scope is quoted where required.",
  },
];

function TierCard({ t }: { t: Tier }) {
  const accent = t.badge
    ? "border-neon bg-neon/5 neon-glow"
    : t.premium
      ? "border-neon/45 bg-gradient-to-b from-neon/[0.07] to-transparent"
      : "border-neon/20 glass-panel hover:border-neon/50";

  return (
    <article
      id={t.name === "MICRO-DRAMA SERIES" ? "micro-drama" : undefined}
      className={`group relative flex flex-col rounded-2xl border p-7 transition-all duration-500 md:p-9 ${accent}${t.name === "MICRO-DRAMA SERIES" ? " scroll-mt-32" : ""}`}
    >
      {t.badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <span className="rounded-full border border-neon bg-background px-4 py-1 font-display text-[10px] font-bold tracking-[0.3em] text-neon-bright neon-glow">
            {t.badge}
          </span>
        </div>
      )}

      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="font-display text-[11px] tracking-[0.45em] text-muted-foreground">{t.num}</div>
          <h2 className="mt-2 font-display text-xl font-black tracking-[0.18em] text-foreground sm:text-2xl">
            {t.name}
          </h2>
        </div>
        <div
          className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border ${
            t.badge || t.premium ? "border-neon" : "border-neon/35"
          }`}
        >
          <t.Icon className="h-5 w-5 text-neon-bright" strokeWidth={1.5} />
        </div>
      </div>

      <div className="mt-6 border-y border-neon/15 py-5">
        <div className="font-display text-3xl font-black tracking-tight text-foreground sm:text-4xl">
          {t.price}
        </div>
        <div className="mt-3 font-display text-base font-semibold tracking-[0.08em] text-neon-bright">
  {t.intl}
</div>
</div>
      <p className="mt-6 text-sm leading-relaxed text-foreground/80">{t.description}</p>

      <div className="mt-7">
        <div className="font-display text-[10px] tracking-[0.4em] text-neon-bright">{t.includesLabel}</div>
        <ul className="mt-4 flex flex-col gap-2.5 text-sm text-foreground/90">
          {t.includes.map((f) => (
            <li key={f} className="flex items-start gap-3">
              <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-neon-bright" strokeWidth={2} />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7">
        <div className="font-display text-[10px] tracking-[0.4em] text-muted-foreground">{t.idealLabel}</div>
        <p className="mt-3 text-sm leading-relaxed text-foreground/70">{t.ideal.join(" · ")}</p>
      </div>

      {t.note && (
        <div className="mt-7 rounded-xl border border-neon/15 bg-background/40 p-4">
          <div className="font-display text-[10px] tracking-[0.35em] text-muted-foreground">PRICING NOTE</div>
          <p className="mt-2 text-xs leading-relaxed text-foreground/70">{t.note}</p>
        </div>
      )}

      <div className="flex-1" />

      <Link
        to="/contact"
        className={`mt-8 block w-full rounded-full border px-6 py-3.5 text-center font-display text-[11px] font-semibold tracking-[0.35em] transition-all ${
          t.badge || t.premium
            ? "border-neon bg-neon/10 text-neon-bright hover:neon-glow"
            : "border-neon/40 text-foreground hover:border-neon hover:text-neon-bright hover:neon-glow"
        }`}
      >
        {t.cta}
      </Link>
    </article>
  );
}

function PricingPage() {
  const { region: urlRegion } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const [detectedRegion, setDetectedRegion] = useState<PricingRegion | null>(null);
  const region = urlRegion ?? detectedRegion ?? "intl";

  useEffect(() => {
    if (urlRegion) return;

    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    setDetectedRegion(timeZone === "Africa/Lagos" ? "ng" : null);
  }, [urlRegion]);

  const selectRegion = (nextRegion: PricingRegion) => {
    void navigate({
      to: ".",
      search: (prev) => ({ ...prev, region: nextRegion }),
      replace: true,
    });
  };

  return (
    <div className="pb-10">
      {/* Header */}
      <Section className="pb-0">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-display text-[11px] tracking-[0.5em] text-neon-bright">PRICING</p>
              <h1 className="mt-5 font-display text-3xl font-black leading-[1.1] tracking-[0.06em] text-foreground sm:text-5xl">
                CINEMATIC PRODUCTION, BUILT AROUND YOUR VISION.
              </h1>
              <p className="mt-6 text-sm leading-relaxed text-foreground/75 sm:text-base">
                Every DFRENZY VISUALS project is different. Our pricing reflects the level of creative
                direction, visual complexity, storytelling, AI production, and post-production required to
                bring your idea to life.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Choose your region to see the right rates for your project.
              </p>
              <div
                className="mx-auto mt-7 flex w-full max-w-md flex-col gap-2 sm:w-auto sm:flex-row"
                role="group"
                aria-label="Pricing region"
              >
                <button
                  type="button"
                  aria-pressed={region === "ng"}
                  onClick={() => selectRegion("ng")}
                  className={`rounded-full border px-5 py-3 font-display text-[10px] font-semibold tracking-[0.2em] transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon ${
                    region === "ng"
                      ? "border-neon bg-neon/10 text-neon-bright neon-glow"
                      : "border-neon/30 text-muted-foreground hover:border-neon/70 hover:text-foreground"
                  }`}
                >
                  NIGERIA · ₦
                </button>
                <button
                  type="button"
                  aria-pressed={region === "intl"}
                  onClick={() => selectRegion("intl")}
                  className={`rounded-full border px-5 py-3 font-display text-[10px] font-semibold tracking-[0.2em] transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon ${
                    region === "intl"
                      ? "border-neon bg-neon/10 text-neon-bright neon-glow"
                      : "border-neon/30 text-muted-foreground hover:border-neon/70 hover:text-foreground"
                  }`}
                >
                  INTERNATIONAL · $
                </button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Naira rates */}
      {region === "ng" && (
        <Section id="naira">
        <Container>
          <Reveal>
            <div className="max-w-3xl">
              <p className="font-display text-[11px] tracking-[0.5em] text-neon-bright">NIGERIA · NAIRA RATES</p>
              <h2 className="mt-3 font-display text-2xl font-black tracking-[0.15em] text-foreground sm:text-3xl">
                CINEMATIC AI VIDEO FOR NIGERIAN BUSINESSES
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Three levels for every budget. Same cinematic quality at every level. What changes is the length, number of shots and extras included.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 flex flex-col gap-8">
            {nairaServices.map((svc, si) => (
              <Reveal key={svc.name} delay={si * 80}>
                <div className="rounded-2xl border border-neon/20 glass-panel p-6 md:p-8">
                  <div className="flex items-center gap-3">
                    <svc.Icon className="h-5 w-5 text-neon-bright" strokeWidth={1.5} />
                    <h3 className="font-display text-base font-black tracking-[0.2em] text-foreground sm:text-lg">{svc.name}</h3>
                  </div>
                  <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {svc.levels.map((lv) => (
                      <div
                        key={lv.level}
                        className={`relative flex flex-col rounded-xl border p-5 ${lv.popular ? "border-neon bg-neon/5 neon-glow" : "border-neon/20 bg-background/40"}`}
                      >
                        {lv.popular && (
                          <span className="absolute -top-2.5 left-5 rounded-full border border-neon bg-background px-3 py-0.5 font-display text-[9px] font-bold tracking-[0.3em] text-neon-bright">
                            MOST POPULAR
                          </span>
                        )}
                        <div className="font-display text-[10px] tracking-[0.4em] text-muted-foreground">{lv.level}</div>
                        <div className="mt-2 font-display text-2xl font-black tracking-tight text-foreground">{lv.price}</div>
                        <p className="mt-3 text-sm leading-relaxed text-foreground/80">{lv.scope}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <div className="rounded-2xl border border-neon/20 glass-panel p-6 md:p-8">
              <div className="flex items-center gap-3">
                <Tv className="h-5 w-5 shrink-0 text-neon-bright" strokeWidth={1.5} />
                <h3 className="font-display text-base font-black tracking-[0.2em] text-foreground sm:text-lg">MICRO-DRAMA SERIES</h3>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-foreground/80">
                Vertical drama series with short, addictive episodes. Start with a 3-episode pilot, then move to a full series. Micro-drama is priced in US dollars, and Naira quotes are available on request.
              </p>
              <Link
                to="/pricing"
                search={(prev) => ({ ...prev, region: "intl" })}
                hash="micro-drama"
                hashScrollIntoView
                className="mt-8 block w-full rounded-full border border-neon/40 px-6 py-3.5 text-center font-display text-[11px] font-semibold tracking-[0.35em] text-foreground transition-all hover:border-neon hover:text-neon-bright hover:neon-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon"
              >
                SEE MICRO-DRAMA RATES
              </Link>
            </div>
          </Reveal>
          <Reveal>
            <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-neon/15 bg-background/40 p-6 text-sm leading-relaxed text-foreground/75 md:grid-cols-3">
              <p><span className="font-display text-[10px] tracking-[0.3em] text-neon-bright">STARTER</span><br />Fixed scope, paid 100% upfront. Limited to 4 projects per month.</p>
              <p><span className="font-display text-[10px] tracking-[0.3em] text-neon-bright">STANDARD & PREMIUM</span><br />60% deposit to begin, 40% on approval of the final cut.</p>
              <p><span className="font-display text-[10px] tracking-[0.3em] text-neon-bright">BIGGER PROJECTS</span><br />Series, long-form and corporate productions are quoted individually.</p>
            </div>
          </Reveal>
        </Container>
        </Section>
      )}

      {/* Tiers */}
      {region === "intl" && (
        <>
          <Section id="international">
        <Container>
          <Reveal>
            <div className="mb-10 max-w-3xl">
              <p className="font-display text-[11px] tracking-[0.5em] text-neon-bright">INTERNATIONAL & ENTERPRISE · USD</p>
              <h2 className="mt-3 font-display text-2xl font-black tracking-[0.15em] text-foreground sm:text-3xl">
                PRODUCTION LEVELS FOR GLOBAL BRANDS
              </h2>
            </div>
          </Reveal>
        </Container>
      </Section>
      <Section className="pt-0">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {tiers.map((t, i) => (
              <Reveal key={t.name} delay={i * 80} className={t.premium ? "lg:col-span-2" : undefined}>
                <TierCard t={t} />
              </Reveal>
            ))}
          </div>
        </Container>
          </Section>
        </>
      )}

      {/* Add-ons */}
      <Section>
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-black tracking-[0.15em] text-foreground sm:text-3xl">
                OPTIONAL PRODUCTION ADD-ONS
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Need more from your production? Naira prices for add-ons are available on request.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-neon/20 bg-neon/15 sm:grid-cols-2 lg:grid-cols-3">
            {addOns.map((a) => (
              <div key={a.name} className="flex flex-col gap-2 bg-background/85 p-6">
                <div className="flex items-start gap-2">
                  <Plus className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-neon-bright" />
                  <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-foreground">
                    {a.name}
                  </span>
                </div>
                <span className="pl-5.5 text-sm text-neon-bright">{a.price}</span>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Every project includes */}
      <Section>
        <Container>
          <Reveal>
            <h2 className="font-display text-2xl font-black tracking-[0.15em] text-foreground sm:text-3xl">
              EVERY PROJECT INCLUDES
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {everyProject.map((e, i) => (
              <Reveal key={e.title} delay={i * 70}>
                <div className="h-full rounded-2xl border border-neon/20 glass-panel p-7">
                  <h3 className="font-display text-sm font-bold tracking-[0.3em] text-neon-bright">
                    {e.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/80">{e.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Scope protection */}
      <Section className="pt-0">
        <Container>
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-neon/15 bg-background/40 p-7 md:grid-cols-3 md:p-9">
            <div>
              <div className="font-display text-[10px] tracking-[0.4em] text-muted-foreground">
                REVISION &amp; SCOPE POLICY
              </div>
              <p className="mt-3 text-xs leading-relaxed text-foreground/70">
                Revision rounds cover reasonable creative adjustments within the agreed production scope.
                Major changes to approved concepts, scripts, characters, scenes or production direction may
                require an additional fee.
              </p>
            </div>
            <div>
              <div className="font-display text-[10px] tracking-[0.4em] text-muted-foreground">
                PRODUCTION COSTS
              </div>
              <p className="mt-3 text-xs leading-relaxed text-foreground/70">
                Prices include AI generation, tool subscriptions and licensed music for the agreed scope.
                Human voice actors, specialist services and third-party licences beyond the agreed scope are
                quoted separately before production begins.
              </p>
            </div>
            <div>
              <div className="font-display text-[10px] tracking-[0.4em] text-muted-foreground">
                PAYMENT &amp; TERMS
              </div>
              <p className="mt-3 text-xs leading-relaxed text-foreground/70">
                A 50–60% deposit begins production, except Naira Starter packages, which are paid 100% upfront.
                The balance is due on approval of the final cut, before handover of the final masters. Project
                and source files are not included and can be quoted separately. Watermarked previews are shared
                for review. Quotes are valid for 30 days and exclude applicable taxes.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Final CTA */}
      <Section>
        <Container>
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-2xl border border-neon/25 glass-panel px-7 py-12 text-center md:px-12">
              <h2 className="font-display text-xl font-black tracking-[0.2em] text-foreground sm:text-2xl">
                NOT SURE WHICH PACKAGE YOU NEED?
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-foreground/75">
                You don't need to determine the production complexity yourself. Tell us what you want to
                create, your intended audience, desired runtime and deadline. We'll recommend the appropriate
                production level and provide a clear project quote before production begins.
              </p>
              <p className="mt-8 font-display text-lg font-black tracking-[0.2em] text-neon-bright sm:text-2xl">
                HAVE A STORY IN MIND? LET'S BUILD IT.
              </p>
              <p className="mt-3 text-sm text-muted-foreground">Request a project consultation.</p>
              <Link
                to="/contact"
                className="mt-8 inline-block rounded-full border border-neon bg-neon/10 px-10 py-4 font-display text-[11px] font-semibold tracking-[0.35em] text-neon-bright transition-all hover:neon-glow"
              >
                DISCUSS YOUR PROJECT
              </Link>
            </div>
          </Reveal>
        </Container>
      </Section>
    </div>
  );
}
