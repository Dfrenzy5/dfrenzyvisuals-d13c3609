import tenMinutes from "@/assets/ten-minutes.jpg";

export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  client?: string;
  year?: string;
  duration?: string;
  role?: string;
  poster: string;
  youtube?: string;
  episodeYoutube?: string;
  problem: string;
  concept: string;
  moodboard: string[];
  production: string;
  aiPipeline: string[];
  editing: string;
  outcome: string;
  impact: string[];
  tools: string[];
  writtenCaseStudy?: { heading: string; body?: string; points?: string[] }[];
  gallery?: string[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "infidelity-unlimited",
    title: "INFIDELITY UNLIMITED",
    subtitle: "INFIDELITY UNLIMITED — an eight-episode AI film drama series by VickiVon, produced by DFRENZY VISUALS. New episodes every Monday at 7 PM WAT.",
    category: "Drama Series",
    client: "VickiVon TV",
    year: "2026",
    duration: "8 episodes",
    role: "Production · Creative Direction · AI Visual Production · Editing & Post-Production",
    poster: "https://img.youtube.com/vi/xf3_syhqi00/maxresdefault.jpg",
    youtube: "xf3_syhqi00",
    episodeYoutube: "mPxBxm_r2uU",
    problem: "Bring an eight-episode story to the screen as a cinematic episodic production, with a dedicated YouTube premiere for the opening episode.",
    concept: "INFIDELITY UNLIMITED is an eight-episode drama movie series based on the story by VickiVon and produced by DFRENZY VISUALS for VickiVon TV.",
    moodboard: ["Character-led dramatic storytelling", "Cinematic visual treatment", "Continuity across an eight-episode narrative", "Episode-by-episode YouTube release"],
    production: "Production of INFIDELITY UNLIMITED began in March 2026. DFRENZY VISUALS is producing the eight-episode movie series for VickiVon TV.",
    aiPipeline: ["Long-form episodic production planning", "Character and visual continuity across episodes", "AI-assisted cinematic visual production", "Editorial and post-production across the series"],
    editing: "The official trailer and the episode premieres are presented on this page, with a dedicated embedded player for each premiere.",
    outcome: "The official trailer is available now, and new episodes premiere weekly on VickiVon TV from 21 December 2026.",
    impact: ["An eight-episode drama production developed since March 2026", "A dedicated series showcase on the DFRENZY VISUALS website", "Weekly episode premieres from 21 December 2026"],
    tools: ["AI-Assisted Film Production", "Creative Direction", "Cinematic Editing", "Post-Production"],
    writtenCaseStudy: [
      { heading: "About the Series", body: "INFIDELITY UNLIMITED is an eight-episode cinematic drama movie series based on a story by VickiVon. Produced by DFRENZY VISUALS for VickiVon TV, the series brings the story to the screen as a long-form episodic production." },
      { heading: "The Production Journey", body: "Production began in March 2026. The project has been developed as an eight-episode movie series, with DFRENZY VISUALS handling the production for VickiVon TV." },
      { heading: "Episode Releases", body: "Episodes premiere weekly on VickiVon TV: Episode 1 on 21 December 2026, Episode 2 on 28 December 2026, Episode 3 on 4 January 2027, Episode 4 on 11 January 2027, Episode 5 on 18 January 2027, Episode 6 on 25 January 2027 and Episode 7 on 1 February 2027." },
      { heading: "Production Credits", points: ["Story: VickiVon", "Produced by: DFRENZY VISUALS", "For: VickiVon TV", "Production commenced: March 2026", "Format: Eight-episode movie series", "Premieres: weekly from 21 December 2026 on VickiVon TV"] }
    ],
  },
  {
    slug: "the-score",
    title: "THE SCORE",
    subtitle: "A cinematic brand film introducing Klout and the opportunity within Africa's creator economy.",
    category: "Brand Film",
    client: "Klout",
    year: "2026",
    duration: "60 seconds",
    role: "Creative Direction · AI Visual Production · Editing · Post-Production",
    poster: "https://img.youtube.com/vi/_0dT--jkhY4/maxresdefault.jpg",
    youtube: "_0dT--jkhY4",
    problem: "Communicate Klout's creator-economy proposition in a concise, visually engaging film that feels like a cinematic brand experience rather than a conventional corporate explainer.",
    concept: "A character-led journey into a world of creators and possibility. The film uses an industrial creative environment, a presenter-led narrative and a digital map visualisation to connect individual creative disciplines with the wider creator economy.",
    moodboard: ["Atmospheric industrial warehouse environment", "Cinematic lighting with controlled highlights", "Confident presenter-led brand storytelling", "Digital map and economic-data visualisation", "A clear, memorable Klout brand reveal"],
    production: "Produced as a 60-second brand film for Klout. DFRENZY VISUALS shaped the visual storytelling around a presenter and a group of creative professionals, using the warehouse setting and digital visualisation as recurring visual anchors. The film moves from the scale of the opportunity to the people and creative disciplines that make the ecosystem real.",
    aiPipeline: ["Creative development and visual direction for a concise brand narrative", "AI-assisted visual production and scene development", "Presenter-led and ensemble visual storytelling", "Digital-map and on-screen information integration", "Editorial assembly and brand-focused finishing"],
    editing: "The final 60-second edit brings the presenter, creator community, economic messaging and Klout identity into one continuous brand narrative. Visual pacing and transitions are designed to keep the message clear while maintaining a cinematic promotional feel.",
    outcome: "A one-minute cinematic brand film introducing Klout through the people, creative disciplines and economic potential associated with Africa's creator economy.",
    impact: ["A concise brand-storytelling asset for Klout", "Positions creators and creative professionals at the centre of the narrative", "Demonstrates DFRENZY VISUALS' approach to AI-powered commercial and brand-film production"],
    tools: ["AI-Assisted Visual Production", "Creative Direction", "Cinematic Editing", "Motion Graphics", "Post-Production"],
    writtenCaseStudy: [
      { heading: "Overview", body: "THE SCORE is a 60-second cinematic brand film produced by DFRENZY VISUALS for Klout. The film introduces the creator economy through a visual narrative centred on creative professionals, a presenter-led story and a digital map visualisation. Its purpose is to make a large economic idea feel human, immediate and visually engaging." },
      { heading: "The Creative Challenge", body: "The challenge was to communicate a broad, fast-moving industry opportunity in a short runtime without making the film feel like a data presentation. The creative solution was to place people and creative practice at the centre, using visual information to support the story rather than overwhelm it.", points: ["Translate an industry-wide message into a focused 60-second narrative", "Keep the story accessible through a presenter and a recognisable creative environment", "Balance cinematic atmosphere with clear brand communication"] },
      { heading: "Creative Direction", body: "The industrial warehouse setting gives the film a distinctive visual world. A presenter in a pale pink blazer guides the audience while a group of creative professionals and a glowing digital map expand the story beyond one individual. The sequence connects the people who make creative work with the larger ecosystem around them." },
      { heading: "Production & AI Workflow", body: "DFRENZY VISUALS developed the film through an AI-assisted visual production workflow, combining directed scene development, visual continuity, editorial planning and post-production. The case study describes the creative workflow without attributing unverified generation tools or production metrics." },
      { heading: "Editing & Finishing", body: "The edit is structured to move from the creator-economy proposition to the people behind it, then resolve with the Klout identity. On-screen information and visual transitions support the message while keeping the film's one-minute format focused." },
      { heading: "Final Film", body: "THE SCORE is a compact brand film that presents Klout's creator-economy message through cinematic visual storytelling. Watch the complete film above." },
      { heading: "Production Credits", points: ["Client / Brand: Klout", "Studio: DFRENZY VISUALS", "Creative Direction, AI Visual Production & Post-Production: DFRENZY VISUALS"] }
    ],
  },

  {
    slug: "faithclinic-the-ageless-god",
    title: "THE AGELESS GOD",
    subtitle: "FaithClinic Chapel Anniversary 2026 — a cinematic celebration of faith, worship, and the enduring greatness of God.",
    category: "Event Film",
    client: "FaithClinic Chapel",
    year: "2026",
    duration: "90 seconds",
    role: "Creative Direction · AI Visual Production · Edit · Sound",
    poster: "https://img.youtube.com/vi/yhdf2l-T6-Q/maxresdefault.jpg",
    youtube: "yhdf2l-T6-Q",
    problem: "Create an engaging anniversary film that communicates the spirit of FaithClinic Chapel through memorable visuals and clear event identity.",
    concept: "A cinematic faith-led visual journey combining worship, human moments, warm light, and anniversary branding to celebrate The Ageless God.",
    moodboard: ["Warm gold and amber highlights", "Worship and congregation imagery", "Atmospheric light and cinematic contrast", "Elegant anniversary title graphics"],
    production: "A short-form promotional film designed for digital viewing, combining cinematic imagery, event messaging, and a clear anniversary identity.",
    aiPipeline: ["AI-assisted cinematic visual creation", "Visual direction around worship and celebration", "Consistent gold-toned visual treatment"],
    editing: "Edited as a concise promotional experience, balancing atmospheric imagery, event information, and branded title moments.",
    outcome: "A cinematic chapel anniversary promo for FaithClinic, created to celebrate the 2026 anniversary and support digital event promotion.",
    impact: ["Portfolio example of cinematic event-promo production", "Demonstrates AI-powered visual storytelling for faith-based organisations"],
    tools: ["AI Video Production", "Cinematic Editing", "Motion Graphics", "Sound Design"],
    writtenCaseStudy: [
      { heading: "Overview", body: "THE AGELESS GOD is a cinematic promotional film for FaithClinic Chapel Anniversary 2026. The piece celebrates faith and worship through atmospheric visuals, anniversary branding, and a focused event-promo structure." },
      { heading: "Creative Approach", body: "The visual language centres on warm gold and amber tones, expressive worship moments, and luminous architectural imagery. The aim is to create an uplifting, memorable film that feels more cinematic than a conventional event announcement.", points: ["Cinematic faith-led visual storytelling", "Anniversary identity and title graphics", "A polished promotional edit for digital platforms"] },
      { heading: "Final Film", body: "Watch the finished FaithClinic Chapel Anniversary 2026 film above. DFRENZY VISUALS creates cinematic promotional films for churches, ministries, events, and brands." }
    ],
  },

    {
    slug: "the-man-they-should-have-feared",
    title: "THE MAN THEY SHOULD HAVE FEARED",
    subtitle: "Some entrances don't need an explanation.",
    category: "Brand Film",
    client: "DFRENZY VISUALS",
    year: "2026",
    duration: "1 week",
    role: "Direction · AI Pipeline · Edit · Sound",
    poster: tenMinutes,
    youtube: "brzlfy2HSIc",
    problem:
      "Sell the studio's own AI-filmmaking pipeline without a single line of dialogue or a pitch deck — prove the craft by putting the founder himself in the frame, under real pressure, in a scene that has to be earned shot by shot.",
    concept:
      "A cold open with no exposition: a man walks the streets of Lagos at golden hour, unhurried, then steps into a room full of drawn guns like he already knows how it ends. Tension is carried entirely by blocking, eyeline, and the stillness of one man against a room that's moving.",
    moodboard: [
      "Golden-hour Lagos street, handheld intimacy",
      "Cold, controlled interior — glass, marble, gunmetal",
      "Silhouette and rim-light character reveals",
      "Ember/smoke-lit closing hero shot",
    ],
    production:
      "Built as a two-location cold open — exterior street walk, then interior standoff — with continuity locked on wardrobe, jewelry, and tattoo detail across every shot so the cut between locations reads as one unbroken character, not two separate generations.",
    aiPipeline: [
      "Character-consistency locking across exterior and interior shots",
      "Crowd and extras generation for the street-level Lagos sequence",
      "Choreographed multi-subject blocking for the armed standoff",
      "Grain, smoke, and ember finishing pass on the closing hero shot",
    ],
    editing:
      "Cut for restraint — no dialogue, no fast cutting. Scored to \"10 Minutes\" by 6uff ft. Odumudu Black, with the title card timed to the track's own countdown motif.",
    outcome:
      "A brand short that makes the case for the studio's cinematic range without naming a single client — confidence, tension, and craft standing in for a showreel.",
    impact: [
      "Flagship brand short for dfrenzyvisuals.com",
      "Founder-led piece demonstrating full-pipeline range in under a minute",
    ],
    tools: ["Seedance", "Higgsfield Cinema Studio", "CapCut"],
    writtenCaseStudy: [
      {
        heading: "Overview",
        body: "THE MAN THEY SHOULD HAVE FEARED is a brand short produced by DFRENZY VISUALS, a full-service AI cinematic production studio based in Lagos and Uyo, Nigeria. Rather than pitch the studio's capabilities directly, the piece puts founder Daniel Ebhowe on camera in a wordless cold open — a street-level entrance that cuts into a tension-filled standoff — built to demonstrate that an AI-native pipeline can carry genuine cinematic tension, not just visual polish.",
      },
      {
        heading: "Production Pipeline",
        body: "The piece was built across two distinct environments — an exterior Lagos street sequence and an interior standoff — with character continuity locked across wardrobe, jewelry, and tattoo detail so the transition between locations reads as one continuous performance rather than two separate generations.",
        points: [
          "Character-consistency locking across every shot, exterior to interior",
          "Multi-subject blocking for the surrounding standoff sequence",
          "Structured, restrained edit built around a single title-card reveal",
          "Finishing pass for grain, smoke, and ember detail on the closing shot",
        ],
      },
      {
        heading: "Why It Matters",
        body: "Most AI showreels lead with spectacle. This one leads with restraint — deliberately withholding dialogue and fast cuts to prove the pipeline can hold an audience on tension alone. It's a demonstration of directorial control as much as generative capability.",
      },
      {
        heading: "About DFRENZY VISUALS",
        body: "DFRENZY VISUALS is a Nigerian AI cinematic production studio producing original short films, drama series, and music videos alongside client commercial work — event promo campaigns and brand storytelling for businesses across Lagos, Uyo, and Calabar. The studio's production stack spans Grok AI, Seedance, Higgsfield Cinema Studio, Kling, Veo, and CapCut, built around a consistent in-house character and continuity-locking methodology used across every original and client project.",
      },
    ],
  },
    
  {
    slug: "unbliss",
    title: "UNBLISS",
    subtitle: "UNBLISS — an original DFRENZY VISUALS AI film: a Nollywood-style psychological thriller about a bride whose wedding night is interrupted.",
    category: "AI Short Film",
    client: "DFRENZY VISUALS (Original)",
    year: "2025",
    duration: "3 weeks",
    role: "Direction · AI Pipeline · Edit · Sound",
    poster: "https://img.youtube.com/vi/aoc6ZZt9DN0/maxresdefault.jpg",
    youtube: "aoc6ZZt9DN0",
    problem:
      "Prove that an AI-generated short film can carry genuine suspense, not just visual spectacle, and take a thriller concept from script to finished, colour-graded film without a camera crew, cast or set.",
    concept:
      "A compact, tension-driven Nollywood-style psychological thriller: a bride whose wedding night is interrupted by an intruder.",
    moodboard: [
      "Nollywood-style psychological thriller",
      "A wedding night turned to suspense",
      "Tension-driven, compact storytelling",
      "A dedicated colour-grade bible for a thriller tone",
    ],
    production:
      "Every frame generated and art-directed inside a curated AI pipeline. Character continuity was locked with reference conditioning; motion beats were storyboarded frame-by-frame before generation.",
    aiPipeline: [
      "Reference-conditioned image generation for character look",
      "Frame-to-video motion synthesis with camera pathing",
      "Upscale + film-grain restoration pass",
      "Face restoration and micro-expression refinement",
    ],
    editing:
      "Cut and colour-graded in CapCut, following a dedicated colour-grade bible built for the project's psychological-thriller tone.",
    outcome:
      "A finished 90-second AI thriller and a proof of concept for a repeatable AI production workflow, used as the calling card for the studio's cinematic AI capability.",
    impact: ["Enquiries from several streaming platforms about licensing the film", "Featured as the homepage spotlight film on dfrenzyvisuals.com", "A proof of concept for the studio's repeatable AI thriller workflow"],
    tools: ["Grok", "CapCut"],
    writtenCaseStudy: [
      {
        heading: "Overview",
        body: "UNBLISS is a 90-second Nollywood-style psychological thriller produced entirely through an AI-native cinematic pipeline by DFRENZY VISUALS, a full-service AI filmmaking studio based in Lagos and Uyo, Nigeria. The short film follows a bride whose wedding night is interrupted by an intruder, a compact, tension-driven narrative built to demonstrate that AI-generated film can carry genuine suspense, not just visual spectacle. The project served as a proof of concept for a repeatable AI production workflow, one that could take a short-form thriller concept from script to finished, color-graded film without a traditional camera crew, cast, or set.",
      },
      {
        heading: "Production Pipeline",
        body: "UNBLISS was built using a 14-shot image-to-video production package generated with Grok AI, following a structured character-consistency methodology developed in-house at DFRENZY VISUALS. Each shot was anchored through reference images to preserve continuity of the lead character's appearance, wardrobe, and performance across every scene, a discipline borrowed from traditional filmmaking's continuity department and adapted for AI generation. The workflow included:",
        points: [
          "Character consistency locking through reference image tagging to prevent identity drift across shots",
          "Start-frame-first generation where each shot's opening frame was generated and approved before being used as the animation anchor",
          "Structured clause-based prompting for reliable shot-to-shot generation",
          "A full post-production pass with color grading in CapCut following a dedicated color-grade bible built for the project's psychological-thriller tone",
        ],
      },
      {
        heading: "Why It Matters",
        body: "UNBLISS demonstrates a production discipline that's still rare in AI filmmaking, treating AI video generation as one stage in a full cinematic pipeline rather than the entire pipeline. The project moved through pre-production, production, and post-production the same way a traditionally shot film would, adapted for an AI-native workflow. The result is a short film built to be judged as a film first, and an AI experiment second.",
      },
      {
        heading: "About DFRENZY VISUALS",
        body: "DFRENZY VISUALS is a Nigerian AI cinematic production studio producing original short films, drama series, and music videos alongside client commercial work, including event promo campaigns and brand storytelling for businesses across Lagos, Uyo, and Calabar. The studio's production stack spans Grok AI, Seedance, Higgsfield Cinema Studio, Kling, Veo, and CapCut, built around a consistent, in-house character and continuity locking methodology used across every original and client project.",
      },
    ],
  },
  {
    slug: "beyond-horizon",
    title: "BEYOND HORIZON",
    subtitle: "BEYOND HORIZON — a DFRENZY VISUALS studio-concept AI film trailer: a 90-second sci-fi feature trailer generated end-to-end with AI.",
    category: "AI Trailer",
    client: "Studio Concept",
    year: "2025",
    duration: "4 weeks",
    role: "Direction · World Design · AI Pipeline · Edit",
    poster: "https://img.youtube.com/vi/79u3BUYXS9E/maxresdefault.jpg",
    youtube: "79u3BUYXS9E",
    problem:
      "Prove a sci-fi feature could be pitched with a full 90-second trailer generated end-to-end with AI — without looking synthetic or generic.",
    concept:
      "Humanity on the edge of a new frontier. Architecture is monolithic and sun-bleached; heroes are small against scale. The trailer earns its stakes through composition, not exposition.",
    moodboard: [
      "Denis Villeneuve scale & silence",
      "Deakins-inspired negative space",
      "Warm dust vs. deep-space cyan",
      "Brutalist megastructures",
    ],
    production:
      "Shot-by-shot storyboard first, then targeted AI generation per shot — never batch-generated. Every wide, every push-in, every insert was directed.",
    aiPipeline: [
      "Concept boards to lock composition and lens language",
      "Character-consistent generation with LoRA-style conditioning",
      "Video motion synthesis with directed camera moves",
      "Grain, halation, and lens-flare finishing pass",
    ],
    editing:
      "Trailer structure built on classic three-act tension — tease, escalate, promise. Sound design leans on low-end pressure and negative silence.",
    outcome: "A 90-second sci-fi trailer that shows cinematic scale is achievable inside a directed generative pipeline, and a flagship piece in the studio portfolio.",
    impact: ["A flagship AI trailer in the DFRENZY VISUALS portfolio", "Shows a sci-fi feature can be pitched with an AI-generated trailer", "Demonstrates directed, shot-by-shot AI generation at cinematic scale"],
    tools: ["Generative Video Pipeline", "CapCut"],
    writtenCaseStudy: [
      { heading: "Overview", body: "BEYOND HORIZON is a studio-concept AI sci-fi trailer produced by DFRENZY VISUALS. It set out to prove that a sci-fi feature could be pitched with a full 90-second trailer generated end-to-end with AI, without looking synthetic or generic." },
      { heading: "Creative Approach", body: "The trailer is built around humanity on the edge of a new frontier: monolithic, sun-bleached architecture and heroes made small against scale. It earns its stakes through composition rather than exposition.", points: ["Shot-by-shot storyboard first, then targeted AI generation per shot", "Directed camera moves on every wide, push-in and insert", "Three-act trailer structure: tease, escalate, promise", "Sound design built on low-end pressure and negative silence"] },
      { heading: "Final Film", body: "Watch BEYOND HORIZON above. It stands as the studio's flagship AI trailer, showing that cinematic scale is achievable inside a directed generative pipeline." },
    ],
  },
  {
    slug: "the-business-launch",
    title: "THE BUSINESS LAUNCH",
    subtitle: "THE BUSINESS LAUNCH — an AI-assisted event highlight film by DFRENZY VISUALS for The Business Launch, a one-day event to inspire and equip.",
    category: "Event Film",
    client: "The Business Launch",
    year: "2026",
    duration: "1 week (post)",
    role: "Direction · Edit · Color · Sound",
    poster: "https://img.youtube.com/vi/r76rRV2-z64/maxresdefault.jpg",
    youtube: "r76rRV2-z64",
    problem:
      "Translate a single-day business event into a cinematic film that carries the energy of the room and drives attendance for the next edition.",
    concept:
      "Documentary intimacy with commercial polish — speakers in command, attendees leaning in, the quiet luxury of a well-run stage.",
    moodboard: [
      "Keynote stage grammar",
      "Editorial luxury magazine grade",
      "Warm skin tones, deep controlled blacks",
    ],
    production:
      "Coverage across keynote, breakout sessions, networking, and hospitality, with on-site direction of hero moments and B-roll priorities.",
    aiPipeline: [
      "AI-assisted selects for fast turnaround",
      "Auto-transcription for pull-quote sourcing",
    ],
    editing:
      "Highlight film cut for momentum, graded in CapCut, scored to land on the event's biggest reveals.",
    outcome:
      "A premium recap film positioning The Business Launch as a must-attend event for founders and operators.",
    impact: ["A premium recap film for The Business Launch", "Captures keynotes, breakout sessions and networking in one highlight film", "Demonstrates the studio's event-film craft"],
    tools: ["CapCut"],
    writtenCaseStudy: [
      { heading: "Overview", body: "THE BUSINESS LAUNCH is an event highlight film produced by DFRENZY VISUALS for The Business Launch, an exclusive one-day event created to inspire, empower and equip founders and operators." },
      { heading: "Creative Approach", body: "The film pairs documentary intimacy with commercial polish: speakers in command, attendees leaning in, and the quiet luxury of a well-run stage.", points: ["Coverage across keynote, breakout sessions, networking and hospitality", "AI-assisted selects and auto-transcription for a fast turnaround", "An editorial luxury grade with warm skin tones and deep blacks", "A highlight edit scored to land on the event's biggest reveals"] },
      { heading: "Final Film", body: "Watch THE BUSINESS LAUNCH above. The recap film positions the event as a must-attend date for founders and operators." },
    ],
  },
  {
    slug: "legacy-business-summit-2026",
    title: "LEGACY BUSINESS SUMMIT 2026",
    subtitle: "LEGACY BUSINESS SUMMIT 2026 — an AI-assisted event highlight film by DFRENZY VISUALS for one of Africa's leading business summits.",
    category: "Event Film",
    client: "Legacy Business Summit",
    year: "2026",
    duration: "2 weeks (post)",
    role: "Direction · Edit · Color · Sound",
    poster: "https://img.youtube.com/vi/pdDdO2WOlR4/maxresdefault.jpg",
    youtube: "pdDdO2WOlR4",
    problem:
      "Capture the energy, prestige, and executive presence of one of Africa's leading business summits — and turn it into a highlight film worthy of the brand.",
    concept:
      "Documentary craft with commercial polish. Room tone, keynote intensity, hallway networking, and the quiet luxury of a well-run stage — cut to feel inevitable.",
    moodboard: [
      "Apple Event stage grammar",
      "TED-style crowd cutaways",
      "Editorial luxury magazine grade",
      "Warm skin, deep blacks, controlled highlight",
    ],
    production:
      "Multi-camera coverage across keynote, panels, networking, and hospitality. On-site direction of B-roll priorities and hero moments.",
    aiPipeline: [
      "AI-assisted rough-cut selects to accelerate turnaround",
      "Auto-transcription for pull-quote sourcing",
      "Upscale of legacy source clips for archival inserts",
    ],
    editing:
      "Highlight film cut and colour-graded in CapCut. Score licensed and re-arranged to hit keynote reveals and audience swell.",
    outcome: "A premium recap film that presents the summit as a category-leading business event for future editions.",
    impact: ["A premium highlight film for Legacy Business Summit 2026", "Captures keynotes, panels and networking in one cinematic recap", "Demonstrates the studio's event-film craft"],
    tools: ["CapCut"],
    writtenCaseStudy: [
      { heading: "Overview", body: "LEGACY BUSINESS SUMMIT 2026 is a premium highlight film produced by DFRENZY VISUALS for the Legacy Business Summit, capturing the energy, prestige and executive presence of one of Africa's leading business summits." },
      { heading: "Creative Approach", body: "The film combines documentary craft with commercial polish, bringing together room tone, keynote intensity, hallway networking and the quiet luxury of a well-run stage.", points: ["Multi-camera coverage across keynote, panels, networking and hospitality", "AI-assisted rough-cut selects and auto-transcription for pull quotes", "Upscaling of legacy source clips for archival inserts", "A score re-arranged to hit keynote reveals and audience swell"] },
      { heading: "Final Film", body: "Watch the LEGACY BUSINESS SUMMIT 2026 highlight film above. It captures the energy and executive presence of the summit in one cinematic recap." },
    ],
  },
  {
    slug: "future-unleashed",
    title: "FUTURE UNLEASHED",
    subtitle: "FUTURE UNLEASHED — a kinetic AI film commercial by DFRENZY VISUALS: a brand launch promo built to feel confident and category-defining.",
    category: "Commercial",
    year: "2025",
    duration: "3 weeks",
    role: "Creative Direction · Edit · Motion",
    poster: "https://img.youtube.com/vi/woZwTipsk9o/maxresdefault.jpg",
    youtube: "woZwTipsk9o",
    problem:
      "Launch a brand into a crowded category with a promo that reads as confident, future-facing, and category-defining.",
    concept:
      "Motion as message. Every frame moves. The brand isn't described — it's felt through pace, type, and light.",
    moodboard: [
      "Nike / Off-White type kinetic",
      "Chromatic aberration accents",
      "Modernist grid meets liquid motion",
    ],
    production:
      "Design-forward pipeline: motion boards → animation → generative texture inserts → finishing.",
    aiPipeline: [
      "Generative texture and B-roll inserts",
      "Upscale of stock and archival plates",
    ],
    editing:
      "Tight kinetic cut, sub-second holds, type-led rhythm. Sound design synced to type reveals.",
    outcome: "A kinetic launch promo that leads with confidence, built for paid social and web.",
    impact: ["A kinetic launch commercial in the DFRENZY VISUALS portfolio", "Type-led motion design synced to sound", "Demonstrates the studio's commercial and motion range"],
    tools: ["Generative Pipeline", "CapCut"],
    writtenCaseStudy: [
      { heading: "Overview", body: "FUTURE UNLEASHED is a kinetic brand launch commercial produced by DFRENZY VISUALS, designed to launch a brand into a crowded category with a promo that reads as confident, future-facing and category-defining." },
      { heading: "Creative Approach", body: "Motion is the message: every frame moves, and the brand is felt through pace, type and light rather than described.", points: ["A design-forward pipeline from motion boards to animation and finishing", "Generative texture and B-roll inserts", "A tight kinetic cut with sub-second holds and type-led rhythm", "Sound design synced to every type reveal"] },
      { heading: "Final Film", body: "Watch FUTURE UNLEASHED above. The launch promo leads with confidence, using pace, type and light to carry the brand." },
    ],
  },
  {
    slug: "the-leopard-king",
    title: "The Leopard King",
    subtitle: "THE LEOPARD KING — an original DFRENZY VISUALS AI film trailer in three acts, The Rite, The Becoming and The War, made with Seedance and Suno.",
    category: "Cinematic Trailer",
    year: "2026",
    duration: "2 weeks",
    role: "Direction · AI Pipeline · Score",
    poster: "https://img.youtube.com/vi/BB2NxsBS6BA/maxresdefault.jpg",
    youtube: "BB2NxsBS6BA",
    problem:
      "Craft a cinematic AI-generated trailer that moves through a distinct three-act structure while maintaining high-tension drama through a minimal, architectural score.",
    concept:
      "A journey through three acts — The Rite, The Becoming, The War — plus a closing Coda. The visual language leans into Seedance 2.0's fluid motion, while the score uses deliberate silence for tension.",
    moodboard: [
      "African futurism / Tribal sci-fi",
      "High-contrast golden hour",
      "Architectural silence",
      "Fluid, organic motion vs. rigid armor",
    ],
    production:
      "Built across a structured three-act pipeline. Act 1 focuses on ritual (The Rite), Act 2 on transformation (The Becoming), and Act 3 on conflict (The War), ending with an emotional Coda.",
    aiPipeline: [
      "Seedance 2.0 for high-fidelity character animation",
      "Grok for act-based storyboarding and conceptual continuity",
      "Suno original score built on silence architecture",
      "Upscale and cinematic grain finishing",
    ],
    editing:
      "Cut to the rhythmic silence of the Suno score. Every frame transition is timed to the 'architectural' breaths in the music.",
    outcome:
      "A flagship cinematic trailer demonstrating the studio's ability to handle complex narrative structures and custom scores inside a pure AI pipeline.",
    impact: ["A flagship original trailer in the DFRENZY VISUALS portfolio", "A three-act narrative with an original Suno score", "Demonstrates the studio's music-and-culture storytelling range"],
    tools: ["Seedance 2.0", "Grok", "Suno", "CapCut"],
    writtenCaseStudy: [
      { heading: "Overview", body: "THE LEOPARD KING is an original cinematic AI trailer by DFRENZY VISUALS, moving through a distinct three-act structure while holding high-tension drama through a minimal, architectural score." },
      { heading: "Creative Approach", body: "The trailer travels through three acts, The Rite, The Becoming and The War, before closing on an emotional Coda. Its visual language draws on African futurism and fluid motion, while the score uses deliberate silence to build tension.", points: ["Seedance 2.0 for high-fidelity character animation", "Grok for act-based storyboarding and conceptual continuity", "An original Suno score built on silence architecture", "Every transition timed to the breaths in the music"] },
      { heading: "Final Film", body: "Watch THE LEOPARD KING above. It stands as a flagship trailer demonstrating the studio's ability to handle complex narrative structures and custom scores inside a pure AI pipeline." },
    ],
  },
  {
    slug: "3am-the-hotel-dreams",
    title: "3AM (The Hotel Dreams)",
    subtitle: "3AM (THE HOTEL DREAMS) — an original DFRENZY VISUALS AI short film made for the Suite Dreams GenJam at Machine Cinema's Warsaw Glitch festival.",
    category: "AI Short Film",
    year: "2026",
    duration: "2 weeks",
    role: "Direction · AI Pipeline · Edit · Sound",
    poster: "https://img.youtube.com/vi/zYjSG6ta710/maxresdefault.jpg",
    youtube: "zYjSG6ta710",
    problem:
      "Create an original AI short film for the Suite Dreams GenJam challenge — a late-night, dreamlike hotel narrative built entirely inside an AI production pipeline, delivered on a contest deadline.",
    concept:
      "A hotel after midnight, where the building itself seems to dream. Corridor light, half-open doors, and the quiet logic of sleep — the hotel becomes the lead character in a drifting, nocturnal narrative.",
    moodboard: [
      "Late-night corridor light & vacancy signs",
      "Dreamlike slow drift camera language",
      "Cool cyan exteriors vs. warm lobby glow",
      "Surreal liminal-space framing",
    ],
    production:
      "Built end-to-end inside the studio's AI-native pipeline for the Suite Dreams GenJam, part of Machine Cinema's Warsaw Glitch festival. Shot selection, generation, and edit were compressed into a contest turnaround without dropping the studio's continuity discipline.",
    aiPipeline: [
      "Concept and storyboard pass for the nocturnal hotel narrative",
      "Environment and character generation with continuity locking",
      "Motion synthesis with slow, dream-paced camera moves",
      "Grain, halation, and sound design finishing pass",
    ],
    editing:
      "Cut to breathe like a dream — long holds, soft transitions, and a soundscape that carries the hotel's presence as much as the picture.",
    outcome:
      "An original AI short film submitted to the Suite Dreams GenJam challenge, extending the studio's festival portfolio with a purely atmospheric, dream-led piece.",
    impact: [
      "Contest entry for Machine Cinema's Warsaw Glitch festival",
      "Showcases the studio's dreamlike, liminal-space range",
    ],
    tools: ["Generative Video Pipeline", "Grok", "Seedance", "CapCut"],
    writtenCaseStudy: [
      { heading: "Overview", body: "3AM (THE HOTEL DREAMS) is an original AI short film by DFRENZY VISUALS, created for the Suite Dreams GenJam challenge, part of Machine Cinema's Warsaw Glitch festival, and delivered on a contest deadline." },
      { heading: "Creative Approach", body: "The film is set in a hotel after midnight, where the building itself seems to dream. Corridor light, half-open doors and the quiet logic of sleep turn the hotel into the lead character of a drifting, nocturnal narrative.", points: ["Environment and character generation with continuity locking", "Slow, dream-paced camera moves", "Long holds and soft transitions in the edit", "A soundscape that carries the hotel's presence as much as the picture"] },
      { heading: "Final Film", body: "Watch 3AM (THE HOTEL DREAMS) above. The film extends the studio's festival portfolio with a purely atmospheric, dream-led piece." },
    ],
  },
  {
    slug: "the-data-evangelist",
    title: "THE DATA EVANGELIST",
    subtitle: "A cinematic film exploring data, leadership, and digital transformation.",
    category: "AI Films",
    client: "DFRENZY VISUALS",
    year: "2026",
    duration: "Cinematic film",
    role: "Creative Direction · AI Film Production · Post-Production",
    poster: "https://img.youtube.com/vi/9v3PR4vvOSQ/maxresdefault.jpg",
    youtube: "9v3PR4vvOSQ",
    problem:
      "Present a compelling, character-led story around the influence of data and digital transformation, with a visual treatment suited to a premium professional audience.",
    concept:
      "A cinematic portrait of leadership and technological possibility, using an executive-led visual narrative and a polished blue-and-gold visual language.",
    moodboard: [
      "Contemporary executive environments",
      "Global connectivity and data-network imagery",
      "Cool blue tones balanced with warm gold highlights",
      "Confident, composed character-led framing",
    ],
    production:
      "Developed as a cinematic AI film, combining visual storytelling, character-focused imagery, and an editorial approach designed for a professional audience.",
    aiPipeline: [
      "Creative direction and visual planning",
      "AI-assisted visual generation and scene development",
      "Character and visual continuity management",
      "Editorial assembly and finishing",
    ],
    editing:
      "Edited for a cohesive cinematic presentation, balancing executive imagery, technology motifs, and a consistent blue-and-gold visual identity.",
    outcome:
      "A cinematic portfolio project demonstrating DFRENZY VISUALS' approach to AI-assisted filmmaking and professional visual storytelling.",
    impact: [
      "Showcases the studio's AI filmmaking and visual storytelling capabilities",
      "Adds a technology-and-leadership themed film to the studio portfolio",
    ],
    tools: ["AI Filmmaking", "Cinematic Visual Storytelling", "Editing & Post-Production"],
    writtenCaseStudy: [
      { heading: "Overview", body: "THE DATA EVANGELIST is a cinematic AI film by DFRENZY VISUALS exploring data, leadership and digital transformation through a character-led story built for a premium professional audience." },
      { heading: "Creative Approach", body: "The film is a cinematic portrait of leadership and technological possibility, told through an executive-led visual narrative and a polished blue-and-gold visual language.", points: ["Contemporary executive environments", "Global connectivity and data-network imagery", "Cool blue tones balanced with warm gold highlights", "Character and visual continuity across the film"] },
      { heading: "Final Film", body: "Watch THE DATA EVANGELIST above. The film adds a technology-and-leadership story to the DFRENZY VISUALS portfolio and shows the studio's approach to professional AI-assisted storytelling." },
    ],
  },

  {
    slug: "last-call-financial-freedom",
    title: "LAST CALL",
    subtitle: "LAST CALL — a cinematic AI film promo by DFRENZY VISUALS for a financial-freedom event in Lagos, Nigeria, made for digital audiences.",
    category: "Event Promo",
    year: "2026",
    role: "Creative Direction · AI Cinematic Production · Editing & Post-Production",
    poster: "https://img.youtube.com/vi/_ntl1bDdKbM/maxresdefault.jpg",
    youtube: "_ntl1bDdKbM",
    problem:
      "Present a financial-freedom-themed event through a concise, attention-grabbing cinematic promo designed for digital audiences.",
    concept:
      "A bold promotional treatment built around the urgency of the message, cinematic imagery, and a Lagos, Nigeria setting.",
    moodboard: [
      "Deep teal and gold visual accents",
      "Premium cinematic contrast",
      "Strong title-led visual hierarchy",
      "Lagos-inspired urban atmosphere",
    ],
    production:
      "A cinematic event-promotion piece produced by DFRENZY VISUALS for online viewing and sharing.",
    aiPipeline: [
      "Creative direction shaped around the event-promotion message",
      "Cinematic visual storytelling",
      "Visual continuity and finishing for a cohesive final presentation",
    ],
    editing:
      "A focused promotional edit designed to communicate the theme clearly and maintain visual momentum.",
    outcome:
      "A shareable cinematic promo presenting the theme of financial freedom and adding an event-promotion example to the DFRENZY VISUALS portfolio.",
    impact: [
      "A dedicated portfolio page for the finished film",
      "A direct viewing destination for prospective clients and collaborators",
    ],
    tools: ["AI Cinematic Production", "Visual Storytelling", "Editing & Post-Production"],
    writtenCaseStudy: [
      {
        heading: "Overview",
        body: "LAST CALL is a cinematic event promo centred on financial freedom, produced by DFRENZY VISUALS. The film uses a bold promotional presentation to bring the message to digital audiences.",
      },
      {
        heading: "Creative Approach",
        body: "The project is positioned around urgency, strong title treatment, cinematic contrast, and a Lagos, Nigeria setting. The creative objective is to give the event message a memorable visual presentation.",
        points: [
          "Financial-freedom-themed event promotion",
          "Cinematic visual storytelling for digital platforms",
          "A focused, shareable final film",
        ],
      },
      {
        heading: "Final Film",
        body: "Watch LAST CALL above to experience the finished cinematic event promo. DFRENZY VISUALS creates cinematic promotional films and branded storytelling for organisations and events.",
      },
    ],
  },
  {
    slug: "diamond-project",
    title: "THE DIAMOND PROJECT",
    subtitle: "A promotional film presenting a vision of personal growth and opportunity.",
    category: "Commercial",
    client: "The Diamond Project",
    year: "2026",
    duration: "Promotional film",
    role: "Creative Direction · AI Cinematic Production · Editing & Post-Production",
    poster: "https://img.youtube.com/vi/4YpCJWDtNQQ/maxresdefault.jpg",
    youtube: "4YpCJWDtNQQ",
    problem:
      "Present The Diamond Project's message of personal growth and opportunity in a compelling promotional film designed to communicate the initiative clearly and create audience interest.",
    concept:
      "A cinematic promotional treatment that frames the project as an opportunity worth exploring, using visual storytelling to give the message energy and a polished presentation.",
    moodboard: [
      "Premium, cinematic promotional imagery",
      "Clear visual hierarchy around the project's message",
      "Confident pacing and purposeful transitions",
      "A polished finish suited to digital and social distribution",
    ],
    production:
      "The film is presented as a promotional asset produced by DFRENZY VISUALS. The case study focuses on the communication goal and finished video, without claiming unverified production details or performance metrics.",
    aiPipeline: [
      "Creative direction shaped around the project's personal-growth and opportunity message",
      "Cinematic visual storytelling to support the promotional narrative",
      "Editing and post-production to assemble the finished film",
    ],
    editing:
      "The final piece is positioned as a concise promotional film, with the edit serving the message and keeping the viewing experience focused. Specific edit, sound, and grading decisions can be documented further when production notes are available.",
    outcome:
      "A finished promotional film for The Diamond Project, giving the initiative a shareable visual presentation for its audience.",
    impact: [
      "A dedicated portfolio presentation for The Diamond Project film",
      "A direct viewing destination for prospective clients and collaborators",
    ],
    tools: ["AI Cinematic Production", "Visual Storytelling", "Editing & Post-Production"],
    writtenCaseStudy: [
      {
        heading: "Overview",
        body: "THE DIAMOND PROJECT is a promotional film produced by DFRENZY VISUALS. The film presents a message centred on personal growth and opportunity, using a cinematic format to give the initiative a clear, shareable visual identity.",
      },
      {
        heading: "Creative Objective",
        body: "The objective is to introduce the project through an engaging film that makes its central promise easy to understand and gives viewers a reason to learn more. The visual treatment supports the message rather than replacing it with unsupported claims.",
      },
      {
        heading: "Production Approach",
        body: "The project is showcased here as a finished promotional asset. The case study documents the creative purpose and deliverable while avoiding unverified claims about budgets, production schedules, audience metrics, or specific tools used on this individual project.",
        points: [
          "Promotional storytelling focused on personal growth and opportunity",
          "Cinematic visual presentation for digital viewing",
          "Editing and post-production for a cohesive finished film",
        ],
      },
      {
        heading: "Final Film",
        body: "Watch the embedded film above to experience the finished promotional piece. For organisations seeking a similarly polished campaign film, DFRENZY VISUALS develops cinematic visual storytelling tailored to the message and audience.",
      },
    ],
  },
  {
    slug: "the-future-of-human-vision",
    title: "THE FUTURE OF HUMAN VISION",
    subtitle: "A documentary exploring the future of sight, AI, and medical innovation.",
    category: "Documentary",
    year: "2026",
    duration: "Documentary film",
    role: "Creative Direction · AI Film Production · Post-Production",
    poster: "https://img.youtube.com/vi/zuMpAp4oi3Q/maxresdefault.jpg",
    youtube: "zuMpAp4oi3Q",
    problem:
      "Explore how artificial intelligence, medical innovation, and emerging technologies could reshape how we understand and restore human sight, making a complex subject accessible through documentary storytelling.",
    concept:
      "A forward-looking documentary treatment connecting human vision with the possibilities of technology and scientific progress, using cinematic presentation to guide viewers through the subject.",
    moodboard: [
      "Clean, contemporary documentary imagery",
      "Human vision and medical innovation",
      "Technology-led visual storytelling",
      "A polished, accessible presentation for a broad audience",
    ],
    production:
      "The project is presented as a documentary film focused on the intersection of human vision, artificial intelligence, and medical innovation. This case study documents the subject and creative purpose without asserting unverified production methods, interviews, scientific claims, or impact metrics.",
    aiPipeline: [
      "Documentary-focused creative direction",
      "Visual storytelling around vision and emerging technology",
      "Editorial structure designed to make a complex topic approachable",
    ],
    editing:
      "The film is presented as a cohesive documentary experience, with the editorial approach serving the subject and its forward-looking perspective. Specific edit, sound, and grading decisions can be documented further when production notes are available.",
    outcome:
      "A documentary portfolio project exploring technologies that may influence how human sight is understood, supported, and restored.",
    impact: [
      "Adds a human-vision and medical-innovation documentary to the portfolio",
      "Provides a dedicated viewing destination for the finished film",
    ],
    tools: ["Documentary Filmmaking", "Visual Storytelling", "Editing & Post-Production"],
    writtenCaseStudy: [
      {
        heading: "Overview",
        body: "THE FUTURE OF HUMAN VISION is a documentary exploring the future of sight, artificial intelligence, medical innovation, and technologies that could reshape how we understand and restore vision. The film brings a forward-looking subject into a cinematic documentary format.",
      },
      {
        heading: "Creative Objective",
        body: "The objective is to make a complex, rapidly evolving field approachable for viewers while keeping the focus on human vision and the possibilities opened by scientific and technological progress. The story is framed around exploration rather than unsupported promises about future outcomes.",
      },
      {
        heading: "Production Approach",
        body: "The case study presents the finished documentary and its central themes. It avoids unverified claims about specific research findings, medical outcomes, production methods, or audience performance.",
        points: [
          "Documentary storytelling focused on human vision and emerging technology",
          "A cinematic presentation designed to support an accessible viewing experience",
          "An editorial focus on the relationship between AI, medical innovation, and the future of sight",
        ],
      },
      {
        heading: "Final Film",
        body: "Watch the film above to explore the documentary's perspective on human vision and technological innovation. DFRENZY VISUALS develops cinematic films and visual stories that help audiences engage with ambitious ideas.",
      },
    ],
  },
  {
    slug: "beyond-imagination",
    title: "BEYOND IMAGINATION",
    subtitle: "The double award-winning AI cinematic film recognised at Klout Unmute 2026.",
    category: "AI Cinematic Film",
    client: "DFRENZY VISUALS",
    year: "2026",
    duration: "2 minutes 38 seconds",
    role: "Created & Directed by Daniel Ebhowe",
    poster: "https://img.youtube.com/vi/hqRO8Ysed94/hqdefault.jpg",
    youtube: "hqRO8Ysed94",
    problem:
      "Present a distinctive creative statement for DFRENZY VISUALS that communicates the studio's interest in the possibilities of artificial intelligence as a medium for cinematic visual storytelling.",
    concept:
      "BEYOND IMAGINATION brings together futuristic environments, cinematic action, visual effects and imaginative imagery in a concise film that introduces the creative direction and visual ambition of DFRENZY VISUALS.",
    moodboard: [
      "Futuristic cinematic environments",
      "Immersive visual storytelling",
      "Science-fiction-inspired imagery",
      "Cinematic action and visual effects",
      "A premium AI film-studio identity",
    ],
    production:
      "Created as a studio-led cinematic showcase by DFRENZY VISUALS. The film combines AI-assisted visual production with creative direction and editorial finishing to present a cohesive visual statement. It is a self-initiated studio project rather than a commissioned client campaign.",
    aiPipeline: [
      "Creative concept and visual direction",
      "AI-assisted visual development and production",
      "Cinematic sequence assembly and editorial shaping",
      "Post-production and final presentation",
    ],
    editing:
      "The edit brings the film's futuristic imagery and cinematic sequences into a single studio showcase, balancing visual scale, action and brand identity.",
    outcome:
      "A cinematic introduction to DFRENZY VISUALS and its exploration of AI-powered filmmaking and visual storytelling. The film received both the Overall Best Creative Award and the Voters’ Choice Award at Klout Unmute 2026.",
    impact: [
      "Introduces the studio's creative identity to international audiences",
      "Demonstrates an AI-assisted approach to cinematic visual storytelling",
      "Provides a portfolio showcase for creative partnerships, screenings and festival consideration",
    ],
    tools: [
      "AI-Assisted Visual Production",
      "Creative Direction",
      "Cinematic Editing",
      "Post-Production",
    ],
    writtenCaseStudy: [
      {
        heading: "Overview",
        body: "BEYOND IMAGINATION is a cinematic studio showcase created and directed by Daniel Ebhowe for DFRENZY VISUALS. The film explores the possibilities of artificial intelligence as a creative medium for futuristic imagery and cinematic visual storytelling.",
      },
      {
        heading: "Creative Objective",
        body: "The objective is to introduce the studio through a visually ambitious film that communicates its creative identity, visual language and interest in the evolving future of filmmaking.",
      },
      {
        heading: "Production Approach",
        body: "The project uses an AI-assisted visual production approach, guided by creative direction and brought together through editorial and post-production finishing. Specific model and software credits are not listed here because a verified production-tool breakdown has not been supplied.",
      },
      {
        heading: "Award Recognition",
        body: "BEYOND IMAGINATION received two awards at Klout Unmute 2026, organised by Klout in collaboration with The Deep Collective: Overall Best Creative Award and Voters’ Choice Award. The recognition celebrates the film and its creative direction.",
        points: ["Overall Best Creative Award — Klout Unmute 2026", "Voters’ Choice Award — Klout Unmute 2026"],
      },
      {
        heading: "Final Film",
        body: "Watch BEYOND IMAGINATION above. For festival screeners and event programming enquiries, contact DFRENZY VISUALS through the studio website.",
      },
    ],
  },

  {
    slug: "unmuted-evitrun",
    title: "UNMUTED",
    subtitle: "The day Lagos went silent — a 30-second cinematic brand story for EVITRUN.",
    category: "Commercial",
    client: "EVITRUN",
    year: "2026",
    duration: "30 seconds",
    role: "Direction · Production · AI Creative Direction · Editing",
    poster: "https://img.youtube.com/vi/vmOKbpD_Vrg/maxresdefault.jpg",
    youtube: "vmOKbpD_Vrg",
    problem: "Create a short, emotionally resonant brand story for EVITRUN as part of Klout's #Unmute2026 campaign, communicating the feeling of personal ownership through a memorable Lagos-centred narrative.",
    concept: "What if Lagos went silent the day you finally owned your car? A Lagos ride-hailing driver watches the city freeze, moves through the stillness in an electric car, and speaks for the first time: “This one na my own.” The moment turns vehicle ownership into a story about freedom, agency and finding your voice.",
    moodboard: ["A recognisable Lagos urban environment", "A surreal city-wide pause and suspended motion", "Cinematic electric-car imagery", "A restrained emotional performance", "A clear EVITRUN brand-story resolution"],
    production: "A 30-second AI-assisted cinematic brand story directed and produced by Daniel Ebhowe for EVITRUN, as part of #Unmute2026 by Klout. The film uses a frozen-city premise and a ride-hailing driver's point of view to make the idea of ownership personal and emotionally immediate.",
    aiPipeline: ["Creative concept development and visual direction", "AI video generation with Seedance 2.5", "Story and prompt development with ChatGPT", "Music creation with Suno", "Editorial assembly and finishing in CapCut"],
    editing: "The 30-second cut builds from the familiar energy of Lagos into an uncanny stillness, then resolves on the driver's first spoken expression of ownership. The pacing is designed to make the final line land as the emotional payoff.",
    outcome: "A concise cinematic brand story connecting EVITRUN with ownership, personal freedom and the voice of a Lagos driver.",
    impact: ["A campaign film created for EVITRUN's #Unmute2026 activation by Klout", "Uses a distinctly Lagos-centred story and Nigerian dialogue", "Demonstrates DFRENZY VISUALS' AI-powered commercial storytelling approach"],
    tools: ["Seedance 2.5", "ChatGPT", "Suno", "CapCut"],
    writtenCaseStudy: [
      { heading: "Overview", body: "UNMUTED is a 30-second cinematic AI brand story created for EVITRUN as part of #Unmute2026 by Klout. Directed and produced by Daniel Ebhowe of DFRENZY VISUALS, the film turns the idea of owning a car into a story about agency, freedom and finding one's voice." },
      { heading: "The Creative Concept", body: "The film begins with a question: What if Lagos went silent the day you finally owned your car? A ride-hailing driver who has never had a voice watches the city freeze, glides through the stillness in an electric car, and speaks for the first time: “This one na my own.” The surreal pause gives the final line room to carry the story's emotional meaning." },
      { heading: "Production & AI Workflow", body: "The project was developed as a tightly paced 30-second brand story. Seedance 2.5 supported AI video generation, ChatGPT supported creative development, Suno was used for music, and CapCut was used for editing and finishing." },
      { heading: "Storytelling & Finish", body: "The narrative moves from the movement and noise associated with Lagos to an extraordinary moment of stillness. The driver's first spoken line becomes the turning point, connecting the film's emotional reveal to EVITRUN's ownership proposition." },
      { heading: "Final Film", body: "Watch UNMUTED, the 30-second EVITRUN brand story created for Klout's #Unmute2026 campaign." },
      { heading: "Production Credits", points: ["Client / Brand: EVITRUN", "Campaign: #Unmute2026 by Klout", "Director & Producer: Daniel Ebhowe", "Studio: DFRENZY VISUALS", "Tools: Seedance 2.5, ChatGPT, Suno & CapCut"] }
    ],
  },

  {
    slug: "a-mother-in-law-in-a-million",
    title: "A MOTHER-IN-LAW IN A MILLION",
    subtitle: "A Higgsfield $1,000,000 Talent Contest submission — a Nigerian family drama.",
    category: "AI Short Film",
    client: "Story by VickiVon · Produced by DFRENZY VISUALS",
    year: "2026",
    duration: "Approximately 6 minutes",
    role: "Creative Direction · Storytelling · AI Film Production · Editing · Post-Production",
    poster: "https://img.youtube.com/vi/jKcOlkqeQs8/maxresdefault.jpg",
    youtube: "jKcOlkqeQs8",
    problem: "Create a complete, character-driven short film using an AI-native production workflow, with a story and cinematic presentation that can stand on its own rather than functioning as a collection of generated visuals.",
    concept: "A Nigerian family drama built around the emotional dynamics of a mother-in-law and her family. The film moves through domestic and other cinematic environments as tension gives way to reflection and reconciliation.",
    moodboard: [
      "Warm, cinematic domestic interiors",
      "Character-led close-ups and reaction shots",
      "Luxury and everyday Nigerian family environments",
      "Emotional visual contrast between conflict and reconciliation",
      "A polished short-film presentation",
    ],
    production: "A short film submitted to the Higgsfield $1,000,000 Talent Contest. Story by VickiVon; produced by DFRENZY VISUALS through an AI-assisted filmmaking workflow, bringing together multiple characters, environments, dialogue-led scenes, emotional moments, and cinematic coverage into a complete narrative film.",
    aiPipeline: [
      "Story and scene development",
      "AI-assisted character and environment production",
      "Character continuity and visual direction across scenes",
      "Cinematic shot development and scene coverage",
      "Editorial assembly and post-production finishing",
    ],
    editing: "The film uses establishing shots, dialogue coverage, close-ups, reaction shots, and visual inserts to move through its family-drama narrative. The edit builds toward its emotional resolution and closes with a warm, reflective tone.",
    outcome: "A complete approximately six-minute original AI short film demonstrating DFRENZY VISUALS' approach to character-driven narrative filmmaking and cinematic AI production.",
    impact: [
      "An original narrative film for the DFRENZY VISUALS portfolio",
      "Demonstrates multi-character storytelling across several environments",
      "Showcases AI-assisted production, visual direction, editing, and post-production as an integrated filmmaking process",
    ],
    tools: ["AI-Assisted Film Production", "Creative Direction", "Cinematic Visual Storytelling", "Editing", "Post-Production"],
    writtenCaseStudy: [
      {
        heading: "Overview",
        body: "A MOTHER-IN-LAW IN A MILLION is a short film submitted to the Higgsfield $1,000,000 Talent Contest. Story by VickiVon and produced by DFRENZY VISUALS, the approximately six-minute family drama explores relationships, conflict, and reconciliation through a cinematic, AI-assisted filmmaking workflow",
      },
      {
        heading: "Creative Approach",
        body: "The film is designed as a narrative experience rather than an AI visual montage. Character interactions, emotional close-ups, environmental establishing shots, and visual inserts support the progression of the family story.",
        points: [
          "Character-driven family drama",
          "Cinematic coverage across multiple environments",
          "Visual storytelling built around emotional moments and reactions",
        ],
      },
      {
        heading: "Production & AI Workflow",
        body: "DFRENZY VISUALS approached the project as a complete short-film production, combining story development, AI-assisted visual creation, character continuity, scene direction, editorial assembly, and finishing. The case study focuses on the production approach without claiming unverified tool-specific metrics.",
      },
      {
        heading: "Editing & Finishing",
        body: "The edit combines establishing shots, dialogue scenes, close-ups, reaction shots, and inserts to support the story's emotional progression. The final presentation is shaped as a standalone short film for online viewing.",
      },
      {
        heading: "Final Film",
        body: "Watch A MOTHER-IN-LAW IN A MILLION above. The film demonstrates DFRENZY VISUALS' ability to develop and produce original, character-led stories using an AI-assisted cinematic workflow.",
      },
      {
        heading: "Production Credits",
        points: [
          "Studio: DFRENZY VISUALS",
          "Production: Original AI Short Film",
          "Creative Direction, AI Film Production, Editing & Post-Production: DFRENZY VISUALS",
        ],
      },
    ],
  },

];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
