import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Clapperboard, Film, Sparkles, Crown, Plus, Tv } from "lucide-react";
import { SITE_URL } from "@/lib/site";
import { Container, Section } from "@/components/ui-studio/Container";
import { Reveal } from "@/components/ui-studio/Reveal";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Cinematic AI Production | DFRENZY VISUALS" },
      {
        name: "description",
        content:
          "Production levels for cinematic AI film: Event & Social Promo, Brand Commercial, Narrative Film & Series Pilot, Long-Form & Episodic, and Studio Production. From $750 — custom quotes for larger projects.",
      },
      { property: "og:title", content: "Pricing — Cinematic AI Production | DFRENZY VISUALS" },
      {
        property: "og:description",
        content:
          "Choose a production level — Event & Social Promo, Brand Commercial, Narrative Film & Series Pilot, Long-Form & Episodic, or Studio Production — or request a custom quote.",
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

const tiers: Tier[] = [
  {
    num: "01",
    name: "EVENT & SOCIAL PROMO",
    Icon: Sparkles,
    price: "From $750",
    intl: "Naira: from ₦1,000,000",
    description:
      "Premium cinematic promos for events, launches and social campaigns — music-led, fast-turnaround and built to stop the scroll.",
    includesLabel: "INCLUDES",
    includes: [
      "15–60 second cinematic promo",
      "Creative concept development",
      "AI-generated cinematic visuals",
      "Up to 8 shots",
      "Music & full sound design",
      "Brand and event information integration",
      "Professional editing & colour grade",
      "1 revision round",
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
    intl: "Naira: from ₦2,750,000",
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
    intl: "Naira: from ₦3,500,000",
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
    name: "LONG-FORM & EPISODIC",
    Icon: Tv,
    price: "From $5,000",
    intl: "Naira quotes at the prevailing exchange rate",
    description:
      "For 30-minute narrative films and episodic series — full-length storytelling built for one-off pilots or ongoing monthly production.",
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
    num: "05",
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
      className={`group relative flex flex-col rounded-2xl border p-7 transition-all duration-500 md:p-9 ${accent}`}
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
                Prices are shown in US dollars with Naira equivalents. Choose a production level below, or request a custom quote for larger projects.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Tiers */}
      <Section>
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

      {/* Add-ons */}
      <Section>
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-black tracking-[0.15em] text-foreground sm:text-3xl">
                OPTIONAL PRODUCTION ADD-ONS
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Need more from your production? Naira equivalents are available on request.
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
                A 50–60% deposit begins production; the balance is due on approval of the final cut, before
                handover of masters and source files. Watermarked previews are shared for review. Quotes are
                valid for 30 days and exclude applicable taxes.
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
