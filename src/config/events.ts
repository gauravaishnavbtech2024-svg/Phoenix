// Event names are official (from the organisers). Descriptions, rules, prizes, venues, times and the
// Day 1/Day 2 split are DRAFT placeholders — edit freely.
export const CATEGORIES = [
  'Coding',
  'Robotics',
  'Gaming',
  'Innovation',
  'Technical Competitions',
  'Cultural',
  'Fun & Strategy',
] as const

export type Category = (typeof CATEGORIES)[number]

export interface FestEvent {
  id: string
  name: string
  category: Category
  short: string
  description: string
  day: number
  start: string
  end: string
  venue: string
  rules: string[]
  prize: string
  registerUrl: string | null
  featured?: boolean
}

export const whenText = (e: FestEvent) =>
  e.start === 'TBA' ? `Day ${e.day} · Time TBA` : `Day ${e.day} · ${e.start}–${e.end}`

const R = [
  'Detailed rules will be published soon.',
  'Team size and eligibility: TBA.',
  'The organisers’ decision is final.',
]

const mk = (
  id: string,
  name: string,
  category: Category,
  short: string,
  day: number,
  featured = false,
  extra: string[] = []
): FestEvent => ({
  id,
  name,
  category,
  short,
  description: `${short} Full details will be added once the event is finalised.`,
  day,
  start: 'TBA',
  end: 'TBA',
  venue: 'Venue TBA',
  rules: [...extra, ...R],
  prize: 'To be announced',
  registerUrl: null,
  featured,
})

export const EVENTS: FestEvent[] = [
  mk('hack-a-thon', 'Hack-a-Thon', 'Coding', 'Build a working solution against the clock.', 1, true),
  mk('game-jam', 'Game Jam', 'Gaming', 'Create a game from scratch within a limited time.', 1),
  mk('robo-race', 'Robo Race', 'Robotics', 'Race your robot to the finish line.', 1, true),
  mk('bug-bounty', 'Bug Bounty', 'Coding', 'Hunt down and report bugs before anyone else does.', 1),
  mk('treasure-hunt', 'Treasure Hunt', 'Fun & Strategy', 'Follow the clues across the campus to the prize.', 1),
  mk('quiz', 'Quiz', 'Technical Competitions', 'Test your knowledge against the sharpest minds.', 1),
  mk('poster-presentation', 'Poster Presentation', 'Technical Competitions', 'Present your ideas and research as a poster.', 1),
  mk('project-display', 'Project Display', 'Technical Competitions', 'Showcase your projects to visitors and judges.', 1),
  mk('open-mic', 'Open Mic', 'Cultural', 'Take the stage and own the spotlight.', 2, false, [
    'Categories: Singing · Mimicry · Poetry · Stand-up Comedy',
  ]),
  mk('talent-hunt', 'Talent Hunt', 'Cultural', 'A dance competition for the boldest performers.', 2, true),
  mk('game-night', 'Game Night', 'Gaming', 'Esports showdowns under the lights.', 2, true, [
    'Games: BGMI · Free Fire · Call of Duty (COD)',
  ]),
  mk('ideathon', 'Ideathon', 'Innovation', 'Pitch your idea to a panel of judges.', 2),
  mk('tech-out-of-waste', 'Tech Out of Waste', 'Innovation', 'Turn waste material into a creative technical build.', 2),
  mk('ipl-auction', 'IPL Auction', 'Fun & Strategy', 'Build your dream squad in a mock IPL auction.', 2),
  mk('crime-scene-investigation', 'Crime Scene Investigation', 'Fun & Strategy', 'Examine the evidence and solve the case.', 2),
]
