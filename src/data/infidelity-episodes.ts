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
};

export const INFIDELITY_EPISODES: InfidelityEpisode[] = [
  {
    number: 1,
    title: "He Saw What His Mother Was Hiding",
    youtubeId: "mPxBxm_r2uU",
    premiereAt: "2026-12-21T19:00:00+01:00",
    dateLabel: "21 December 2026",
    dayDateLabel: "Monday, 21 December 2026",
  },
  {
    number: 2,
    title: "The Price of Betrayal",
    youtubeId: "rObCv1rjkgs",
    premiereAt: "2026-12-28T19:00:00+01:00",
    dateLabel: "28 December 2026",
    dayDateLabel: "Monday, 28 December 2026",
  },
  {
    number: 3,
    title: "The Cost of Truth",
    youtubeId: "qPcUXMsSllc",
    premiereAt: "2027-01-04T19:00:00+01:00",
    dateLabel: "4 January 2027",
    dayDateLabel: "Monday, 4 January 2027",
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
  },
  {
    number: 6,
    title: "The Promise She Couldn’t Keep",
    youtubeId: "2CZkRp1os8k",
    premiereAt: "2027-01-25T19:00:00+01:00",
    dateLabel: "25 January 2027",
    dayDateLabel: "Monday, 25 January 2027",
  },
  {
    number: 7,
    title: "Smarter Than Destiny",
    youtubeId: "6UCgstXu5Bw",
    premiereAt: "2027-02-01T19:00:00+01:00",
    dateLabel: "1 February 2027",
    dayDateLabel: "Monday, 1 February 2027",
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
