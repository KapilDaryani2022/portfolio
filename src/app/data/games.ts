export type GameTheme = "pitch" | "cinema" | "horror" | "city";

export type Game = {
  slug: string;
  name: string;
  genre: string;
  tagline: string;
  description: string;
  // One-line hook that sells the game.
  motive: string;
  funPoints: string[];
  tryThis: string[];
  theme: GameTheme;
  status: "Playable" | "In development";
  // Leave empty to show "Coming soon".
  href?: string;
  repo?: string;
};

export const games: Game[] = [
  {
    slug: "cricket",
    name: "Cricket",
    genre: "Sports · Strategy",
    tagline: "A number-guessing run chase",
    description:
      "Chase a random target of 40 to 90 runs in 5 overs with 7 wickets in hand. Each ball, pick a shot and a number from 1 to 12. If the bowler's numbers include yours, you're out.",
    motive:
      "Last over, 14 to win, one wicket left. Do you play it safe, or go for the Loft?",
    funPoints: [
      "Every ball is a risk-vs-reward call.",
      "Four shots: Defend (1 run), Normal (2), Attack (4) and Loft (6). The bigger the shot, the more numbers get you out.",
      "A new random target every match.",
      "Quick games: 30 balls and you're done.",
    ],
    tryThis: [
      "Chase the target using only Defend and Normal.",
      "Win after losing 5 wickets.",
      "Hit three Lofts in a row.",
      "Chase 90 with balls to spare.",
    ],
    theme: "pitch",
    status: "Playable",
    repo: "https://github.com/KapilDaryani2022/cricket",
  },
  {
    slug: "movie-producer",
    name: "Movie Producer",
    genre: "Simulation · Tycoon",
    tagline: "Run your own film studio",
    description:
      "Step into a producer's shoes: choose a script, cast the actors, set the budget and release the film. Then the box office decides whether it's a hit or a flop.",
    motive: "One script. One budget. One release date. Hit or flop is on you.",
    funPoints: [
      "Every film is a gamble on budget, cast and genre.",
      "Box-office results react to your choices.",
      "Grow from small films to blockbusters.",
    ],
    tryThis: [
      "Land a hit on the smallest budget.",
      "Make a blockbuster with an unknown cast.",
      "String together three hits in a row.",
    ],
    theme: "cinema",
    status: "Playable",
  },
  {
    slug: "horror-game",
    name: "Horror Game",
    genre: "Horror · Survival",
    tagline: "Find the way out. Don't look back.",
    description:
      "Explore a dark, abandoned place with only what's right in front of you. Sounds, shadows and jump scares keep you on edge while you search for a way out.",
    motive: "Something is in there with you. The only way out is through.",
    funPoints: [
      "A tense atmosphere built from sound and shadow.",
      "Jump scares you won't see coming.",
      "Short runs, so you'll want one more try.",
    ],
    tryThis: [
      "Play with headphones on and the lights off.",
      "Reach the exit without running.",
      "Finish a run without screaming.",
    ],
    theme: "horror",
    status: "Playable",
  },
  {
    slug: "city-walk",
    name: "City Walk",
    genre: "Exploration · Chill",
    tagline: "A slow stroll through the city",
    description:
      "A relaxed exploration game. Walk the streets, take in the sights and discover hidden corners at your own pace.",
    motive: "No enemies, no score. Just you, the streets and whatever's around the next corner.",
    funPoints: [
      "No timers, no pressure.",
      "Hidden spots waiting to be found.",
      "A calm break between busier games.",
    ],
    tryThis: [
      "Find a spot most players walk straight past.",
      "Cross the whole city end to end.",
      "Just wander for five minutes with no goal.",
    ],
    theme: "city",
    status: "Playable",
  },
];
