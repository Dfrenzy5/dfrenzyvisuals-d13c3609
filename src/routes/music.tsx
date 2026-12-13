import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Music2 } from "lucide-react";

const HYPERFOLLOW_URL =
  "https://distrokid.com/hyperfollow/dfrenzyvisuals/infidelity-unlimited";
const COVER_ART =
  "https://distrokid.imgix.net/http%3A%2F%2Fgather.fandalism.com%2F14398018--46C81A9C-25D7-4093-8FABC7290896C6A3--0--2205748--FracturedVowsInfidelityUnlimited.png?fm=jpg&q=85&w=1200&s=3910e37148d354f92d3589ccb0e6a28f";

export const Route = createFileRoute("/music")({
  head: () => ({
    meta: [
      { title: "Music | DFRENZY VISUALS" },
      {
        name: "description",
        content:
          "Discover original music from DFRENZY VISUALS. Pre-save INFIDELITY UNLIMITED, coming 15 January 2027.",
      },
      { property: "og:title", content: "INFIDELITY UNLIMITED | DFRENZY VISUALS" },
      {
        property: "og:description",
        content: "Pre-save the new single from DFRENZY VISUALS.",
      },
      { property: "og:image", content: COVER_ART },
    ],
  }),
  component: MusicPage,
});

function MusicPage() {
  return (
    <main className="min-h-screen bg-background pb-24 pt-36 text-foreground">
      <section className="container-std">
        <div className="mb-10 text-center">
          <p className="text-eyebrow">DFRENZY VISUALS · ORIGINAL MUSIC</p>
          <h1 className="mt-5 text-display">MUSIC</h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">
            Original sounds and stories from the DFRENZY VISUALS universe.
          </p>
        </div>

        <article className="glass-panel mx-auto grid max-w-5xl overflow-hidden rounded-2xl md:grid-cols-2">
          <div className="relative min-h-[340px] bg-black">
            <img
              src={COVER_ART}
              alt="INFIDELITY UNLIMITED single cover artwork"
              className="absolute inset-0 h-full w-full object-cover"
              loading="eager"
            />
          </div>

          <div className="flex flex-col justify-center p-7 md:p-10">
            <p className="text-eyebrow">FEATURED SINGLE · 01</p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">
              INFIDELITY <span className="text-neon-bright">UNLIMITED</span>
            </h2>
            <p className="mt-3 font-display text-xs tracking-[0.22em] text-muted-foreground">
              DFRENZY VISUALS
            </p>
            <div className="my-7 h-px w-full bg-neon/20" />
            <p className="text-sm leading-7 text-muted-foreground">
              A new release from DFRENZY VISUALS. Save it on Spotify before it
              arrives.
            </p>
            <div className="mt-7 flex items-center gap-3 text-sm">
              <Music2 className="h-4 w-4 text-neon-bright" />
              <span>Release date</span>
              <span className="ml-auto font-semibold text-foreground">
                15 JAN 2027
              </span>
            </div>
            <a
              href={HYPERFOLLOW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-neon px-6 py-3 font-display text-xs font-bold tracking-[0.18em] text-deep transition-all hover:neon-glow"
            >
              PRE-SAVE ON SPOTIFY
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Opens the official DistroKid HyperFollow page.
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}
