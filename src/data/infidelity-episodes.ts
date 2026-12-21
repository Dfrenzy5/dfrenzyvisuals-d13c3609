/**
 * INFIDELITY UNLIMITED — episode premiere schedule.
 *
 * To add an episode, append one object below. Everything that shows the
 * schedule (homepage premiere carousel, series page) reads from this list,
 * and switches each episode from "Premieres …" to "Now streaming"
 * automatically once its premiere time has passed.
 *
 * Premiere times are 7:00 PM Lagos time (WAT, UTC+01:00).
 */
export type InfidelityEpisode = {
  number: number;
  title: string;
  youtubeId: string;
  /** ISO date-time with offset, e.g. "2026-12-21T19:00:00+01:00" */
  premiereAt: string;
  /** e.g. "21 December 2026" */
  dateLabel: string;
  /** e.g. "Monday, 21 December 2026" */
  dayDateLabel: string;
  /** Story summary shown on the series page (from the YouTube description). */
  synopsis?: string[];
};

export const INFIDELITY_EPISODES: InfidelityEpisode[] = [
  {
    number: 1,
    title: "He Saw What His Mother Was Hiding",
    youtubeId: "mPxBxm_r2uU",
    premiereAt: "2026-12-21T19:00:00+01:00",
    dateLabel: "21 December 2026",
    dayDateLabel: "Monday, 21 December 2026",
    synopsis: ["A boy sees what a man refuses to see.", "Eleven-year-old Benson runs home with good news… and walks in on a secret that could destroy his family. His mother begs him to stay silent. His father is on his way home."],
  },
  {
    number: 2,
    title: "The Price of Betrayal",
    youtubeId: "rObCv1rjkgs",
    premiereAt: "2026-12-28T19:00:00+01:00",
    dateLabel: "28 December 2026",
    dayDateLabel: "Monday, 28 December 2026",
    synopsis: ["Some secrets don't stay hidden.", "Naomi thought her secret was safe. One morning, a door opens — and in a single moment, a family is shattered forever. Dennis is about to learn the truth about his wife, and young Benson is about to lose everything he knows."],
  },
  {
    number: 3,
    title: "The Cost of Truth",
    youtubeId: "qPcUXMsSllc",
    premiereAt: "2027-01-04T19:00:00+01:00",
    dateLabel: "4 January 2027",
    dayDateLabel: "Monday, 4 January 2027",
    synopsis: ["A child saw what no one else would. Now his uncle has to face it.", "For 30 days, Benson secretly recorded every time his Auntie Anita left the house and every time she came back. When he finally hands his uncle the notebook, Denzel can't ignore it. He hires a private detective, the photographs confirm everything, and Denzel decides to take Anita back to her parents' home… but not for the visit she thinks it is.", "Benson stayed silent once, and it cost him his father. This time he speaks, and the truth has a price."],
  },
  {
    number: 4,
    title: "The Blind Woman’s Game",
    youtubeId: "gS3Mkn9_714",
    premiereAt: "2027-01-11T19:00:00+01:00",
    dateLabel: "11 January 2027",
    dayDateLabel: "Monday, 11 January 2027",
  },
  {
    number: 5,
    title: "What She Lets You See",
    youtubeId: "rwE4WNZr4dM",
    premiereAt: "2027-01-18T19:00:00+01:00",
    dateLabel: "18 January 2027",
    dayDateLabel: "Monday, 18 January 2027",
    synopsis: ["Two months into the marriage, Amanda's world still has two faces. The ring hidden, the cane left in the car… and an old customer named Jackson is back in town. Maureen kept the secret once. Now she's watching it grow — and when the twins arrive, only one woman in the room knows the answer to the question nobody else is asking."],
  },
  {
    number: 6,
    title: "The Promise She Couldn’t Keep",
    youtubeId: "2CZkRp1os8k",
    premiereAt: "2027-01-25T19:00:00+01:00",
    dateLabel: "25 January 2027",
    dayDateLabel: "Monday, 25 January 2027",
    synopsis: ["Amanda swore she would stay away from Jackson. Maureen believed her, as she always did.", "But three months after the twins are born, an old habit creeps back into the house. As Benson's suspicions grow, Maureen finally tells her own painful story. Then she makes a phone call that could change everything."],
  },
  {
    number: 7,
    title: "Smarter Than Destiny",
    youtubeId: "6UCgstXu5Bw",
    premiereAt: "2027-02-01T19:00:00+01:00",
    dateLabel: "1 February 2027",
    dayDateLabel: "Monday, 1 February 2027",
    synopsis: ["Maureen finally tells Benson the truth: Amanda is having an affair. Heartbroken, Benson pretends to travel to Abuja, orders a DNA test on the twins and hires a private detective. What he uncovers about the woman he married changes everything.", "He tried to be smarter than his destiny. But destiny is patient."],
  },
];

/** True once the episode's premiere time has passed. `now` is null before the page has loaded in the browser. */
export function isEpisodeLive(episode: InfidelityEpisode, now: number | null): boolean {
  return now !== null && now >= Date.parse(episode.premiereAt);
}

/** Index of the next episode still to premiere; the latest episode once all have premiered. */
export function nextEpisodeIndex(now: number | null): number {
  if (now === null) return 0;
  const i = INFIDELITY_EPISODES.findIndex((e) => !isEpisodeLive(e, now));
  return i === -1 ? INFIDELITY_EPISODES.length - 1 : i;
}
