import { assetUrl } from "./assetUrl";

export const links = {
  figma:
    "https://www.figma.com/design/lJbbSHQsLn4NLGppNWyQY2/Editor?node-id=1580-837&t=B4KXuoaeiMQDy6nO-11",
  prototype:
    "https://www.figma.com/proto/lJbbSHQsLn4NLGppNWyQY2/Editor?node-id=1580-499&t=B4KXuoaeiMQDy6nO-11&scaling=scale-down&content-scaling=fixed&page-id=854%3A1318&starting-point-node-id=1580%3A499",
  docs: "../docs/case-study/README.md",
};

export const meta = {
  role: "UX Designer",
  timeline: "Concept project · 2026",
  methods: "Designed interview party · survey not fielded",
  tools: "Figma · React · Vite",
  framing:
    "Hikers leave Maps at the trailhead and still need the trail, the next day’s plan, offline maps, and a bailout. Not affiliated with Google.",
};

export const researchMeta = {
  goal: "Understand why hikers, trackers, and sport enthusiasts abandon Google Maps once terrain turns rugged, and what must be true for a Maps-native Hiking mode to earn dirt trust.",
  framing:
    "The party below is one online call as it would run: five people, cameras off, then a shared board. No hikers were recruited. The notes, the personas, the journey, and the survey are written for the study.",
  decision:
    "Optimize Hiking mode first for multi-day trail continuity and safety (backpacker-led), while remaining usable for day/weekend hikers, versus day-hike discovery first.",
  sample:
    "Designed, not recruited: one 75-minute online group call. Four seats are adults who completed an overnight backpack in the last 24 months. One seat is a day or weekend hiker. The survey is designed and has not been fielded.",
  believed: [
    "Hikers use Maps for roads and trailheads. Assumption.",
    "Specialty apps own trail detail today. Assumption.",
    "Offline maps and bailouts matter for backpackers. Assumption.",
    "The design should serve serious backpackers first and stay usable for shorter hikes. From the project brief.",
  ],
  mustLearn: [
    "Which apps they open at home, on the road, and on dirt (RQ1).",
    "Which failures stress them most (RQ2).",
    "What they need to see before committing to the next day (RQ3).",
    "Where they trust Maps, and where they refuse it on dirt (RQ4).",
    "What day and weekend hikers need that backpackers do not (RQ5).",
    "What would make them keep Maps as the on-trail map (RQ6).",
  ],
};

export const interviewGuide = {
  format:
    "45–60 min semi-structured · remote or in-person · consent + anonymise",
  focus:
    "Tool abandonment on rugged mountain terrain, day-commit rituals, and dirt trust vs road trust",
  close:
    "Is there anything we did not ask that matters for staying found and on plan when the trail gets steep, remote, or unsigned?",
  warmups: [
    {
      id: "W1",
      question:
        "How would you describe yourself as a hiker, tracker, or outdoor athlete?",
      probes: [
        "Day trips, weekends, multi-day sections, or long-distance?",
        "What terrain do you seek most often, forest, alpine, desert?",
        "Do you usually go alone, with a partner, or in a small group?",
      ],
    },
    {
      id: "W2",
      question:
        "Walk me through your most recent overnight or longer trip in a few sentences.",
      probes: [
        "Where did you start and end?",
        "What went smoothly, and what stressed you?",
        "How prepared did you feel the night before you left?",
      ],
    },
    {
      id: "W3",
      question: "When do you open Google Maps for outdoor trips today?",
      probes: [
        "Roads and parking only, or also on dirt?",
        "What about towns, lodging, or resupply?",
        "What do you never use Maps for?",
      ],
    },
  ],
  topics: [
    {
      topic: "Tool sequence & abandonment",
      rq: "RQ1",
      questions: [
        {
          id: "Q1",
          question:
            "Walk me through your last multi-day (or longest) hike from planning at home to arriving in town, which apps at which moments?",
          probes: [
            "Where does Google Maps show up first?",
            "When do specialty apps take over?",
            "What triggers a switch mid-day?",
          ],
        },
        {
          id: "Q2",
          question:
            "Tell me about a moment on rugged mountain terrain when you stopped trusting Google Maps and switched away.",
          probes: [
            "What did the map show versus what you saw on the ground?",
            "Was it a junction, grade, trail line, or signal issue?",
            "How did you decide which other app to open?",
          ],
        },
        {
          id: "Q3",
          question:
            "What would have to be true for you to stay in Maps past the gravel lot?",
          probes: [
            "Trail continuity? Offline? Elevation? Bailouts?",
            "What would still make you keep a backup app?",
            "Have you ever tried staying in Maps longer than usual?",
          ],
        },
      ],
    },
    {
      topic: "Failure stories on rugged terrain",
      rq: "RQ2",
      questions: [
        {
          id: "Q4",
          question:
            "Tell me about a time navigation or day planning went wrong in steep, remote, or unsigned terrain.",
          probes: [
            "Wrong fork, elevation surprise, a dry water source, offline gap, or no bailout?",
            "What information were you missing in that moment?",
            "How did you recover, and what did it cost you (time, water, nerves)?",
          ],
        },
        {
          id: "Q5",
          question:
            "Which on-trail failure do you fear most when the mountains get rugged, and why that one?",
          probes: [
            "How often has it actually happened versus how often you prepare for it?",
            "Does fear change what you pack or which apps you download?",
            "Who do you tell when something goes wrong?",
          ],
        },
      ],
    },
    {
      topic: "Committing to the next day",
      rq: "RQ3",
      questions: [
        {
          id: "Q6",
          question:
            "How do you decide tomorrow’s miles the evening before a hard mountain day?",
          probes: [
            "What must you see before you sleep?",
            "What do you ignore even if apps show it?",
            "Where do distance, gain, water, camp, and exits live today?",
          ],
        },
        {
          id: "Q7",
          question:
            "Describe your “day-commit” ritual, screenshots, notes, paper, or talking it through.",
          probes: [
            "How many apps or screens does it take?",
            "What breaks when battery or signal is low?",
            "What would a single honest sheet need to include?",
          ],
        },
      ],
    },
    {
      topic: "Trust on pavement vs dirt",
      rq: "RQ4",
      questions: [
        {
          id: "Q8",
          question:
            "When do you trust Google Maps completely on an outdoor trip?",
          probes: [
            "Driving, parking, walking into town?",
            "Any dirt moments where it earned trust?",
            "What language do you use when recommending Maps to other hikers?",
          ],
        },
        {
          id: "Q9",
          question:
            "When would you refuse to rely on Maps for dirt navigation, even with signal?",
          probes: [
            "Missing trail emphasis, grade, or offline confidence?",
            "Past bad experience versus general reputation?",
            "What would change that refusal?",
          ],
        },
      ],
    },
    {
      topic: "Consolidation & lighter needs",
      rq: "RQ5 · RQ6",
      questions: [
        {
          id: "Q10",
          question:
            "If a Hiking mode lived inside Google Maps, what would it need on day one for a multi-day mountain section?",
          probes: [
            "Must-haves versus nice-to-haves?",
            "What would feel like “too much” or “too casual”?",
            "Would offline corridor + bailouts be deal-breakers?",
          ],
        },
        {
          id: "Q11",
          question:
            "For day or weekend hikers you know, what do they need that serious backpackers might not?",
          probes: [
            "Difficulty and time versus multi-day resupply?",
            "What would overwhelm them?",
            "Would a lighter preset keep them in Maps?",
          ],
        },
        {
          id: "Q12",
          question:
            "How likely would you be to make Maps your primary on-trail map if Hiking mode covered continuity, elevation, offline pack, and exits?",
          probes: [
            "What would still keep a specialty app installed?",
            "After one successful offline corridor, would habit change?",
            "What proof would you need before trusting it on a remote stretch?",
          ],
        },
      ],
    },
  ],
};

export const surveyResearch = {
  purpose:
    "Size tool-switching and Maps abandonment on rugged terrain, rank on-trail failure stress, measure day-commit must-haves, and triangulate with coded public commentary from Google Maps trail reviews and outdoor social channels.",
  screening: [
    "In the last 24 months, have you used a smartphone map while hiking or mountain sport? (Yes / No; end if No)",
    "Longest trip in that period: Day hike / Weekend (1 night) / Multi-day (2–6 nights) / Long-distance section or thru-hike (7+ nights)",
    "Have you used Google Maps on any outdoor trip in that period? (Yes / No; continue either way; segment later)",
  ],
  questions: [
    {
      id: "S1",
      theme: "Tool mix · RQ1",
      prompt:
        "On your most recent overnight or longer trip, which did you use? (multi-select: Google Maps, Apple Maps, AllTrails, Gaia/similar, FarOut/Guthook-style, offline GPX app, paper/guidebook only)",
      metric:
        "% using Google Maps + at least one specialty trail app on the same trip",
    },
    {
      id: "S2",
      theme: "Stage use · RQ1",
      prompt:
        "When did you open Google Maps on that trip? (multi-select: planning at home, driving to trailhead, on-trail navigation, water/camp finding, town/resupply, not used)",
      metric:
        "Stage-use rates; drop-off from road/trailhead stages to on-trail dirt stages",
    },
    {
      id: "S3",
      theme: "Abandonment · RQ1",
      prompt:
        "If you stopped using Google Maps once terrain got rugged, what was the main reason? (single: wrong trail line / missing footpaths, no offline, weak elevation/grade, no water/camp/bailouts, habit / other app preferred, did not stop)",
      metric:
        "Primary abandonment reason distribution among backpacker-primary respondents",
    },
    {
      id: "S4",
      theme: "Stress events · RQ2",
      prompt:
        "Which caused the most stress on trail? Pick up to 3: wrong junction, harder elevation, a dry water source, no bailout, map unavailable offline, conflicting apps, no weather plan",
      metric: "Top-3 selection rate per failure mode among backpacker-primary",
    },
    {
      id: "S5",
      theme: "Day-commit · RQ3",
      prompt:
        "To commit to tomorrow’s hiking day, which are must-have? (select all: distance, elevation gain/loss, grade/difficulty, water, campsites, bailout/exit, weather/advisory, resupply/town timing)",
      metric: "% marking each info type “must-have”",
    },
    {
      id: "S6",
      theme: "Trust · RQ4",
      prompt:
        "Rate trust 1–5: navigating paved roads in Google Maps; navigating dirt trails in Google Maps; navigating dirt trails in your primary specialty app",
      metric: "Mean trust scores; dirt-vs-road gap for Maps",
    },
    {
      id: "S7",
      theme: "Segment · RQ5",
      prompt:
        "Trip-length segment (from screen) plus: would a simpler Hiking mode in Maps help versus road-only view? (Yes / No / Not sure)",
      metric:
        "Day/weekend vs backpacker agreement on simpler mode; overload flags",
    },
    {
      id: "S8",
      theme: "Intent · RQ6",
      prompt:
        "If Google Maps added a Hiking mode with multi-day plan, elevation, offline corridor download, and bailouts, how likely would you use it as your primary on-trail map? (1–5)",
      metric: "% rating 4–5 among backpacker-primary",
    },
  ],
  photos: [
    {
      id: "survey",
      kicker: "Survey",
      image: assetUrl("research/survey-form.jpg"),
      caption:
        "Designed photograph of the survey instrument: S6 Trust ratings (roads vs dirt vs trail app) over a contour map, with a paper topo map on the table. The face stays out of frame. The survey has not been fielded.",
    },
    {
      id: "listening",
      kicker: "Social listening",
      image: assetUrl("research/social-listening.jpg"),
      caption:
        "Designed photograph of coded trail comments beside a contour map: abandon, wrong line, offline, elevation, bailout. No face and no account is shown.",
    },
  ],
  socialListening: {
    title: "Social listening · Google Maps comments & outdoor discourse",
    expectedYield:
      "Assumption to test, not a completed coding pass: public trail talk may cluster around switching apps after the parking lot, wrong turns blamed on road routing, offline gaps, missing elevation, and bailout questions.",
    sources: [
      "Google Maps place and trailhead reviews mentioning hiking, trail, offline, or “got lost”",
      "Reddit communities (r/hiking, r/CampingandHiking, r/Ultralight, regional trail subs)",
      "Trail app forums and GPX sharing threads",
      "Public posts/comments on X and Instagram outdoor accounts referencing Maps vs trail apps",
    ],
    codingFocus: [
      "Abandonment phrases: “switched to…”, “Maps took me off trail”, “useless after trailhead”",
      "Failure modes: wrong turn, no offline, a dry water source, elevation surprise, no bailout",
      "Trust language: roads vs dirt; “would never rely on Maps in the mountains”",
      "Day-commit cues: miles, gain, water, camp, weather before sleep",
      "Consolidation desire: “wish Maps did hiking”, “too many apps”",
    ],
  },
};

export const interviewParty = {
  format: "75 min · one online group call · cameras optional · codes only",
  focus:
    "Where Maps loses the trail, what the night-before sheet must hold, and what a day hiker refuses",
  prompt: "When did you stop trusting Maps?",
  seats: [
    { id: "P1", role: "Overnight backpacker" },
    { id: "P2", role: "Overnight backpacker" },
    { id: "P3", role: "Overnight backpacker" },
    { id: "P4", role: "Overnight backpacker" },
    { id: "P5", role: "Day / weekend hiker" },
  ],
  agenda: [
    {
      step: "01",
      title: "Lobby and consent",
      time: "10 min",
      body: "Five people join with cameras off. The host reads consent out loud and says anyone can leave. Names stay off the call.",
    },
    {
      step: "02",
      title: "Shared prompts",
      time: "35 min",
      body: "The host shares a trail map and asks four things: which apps they open from home to dirt, the moment they stop trusting Maps, what has to be on the page the night before, and what a day hiker would refuse.",
    },
    {
      step: "03",
      title: "Silent notes",
      time: "10 min",
      body: "Talking stops. Each person drops short notes on the same board. One idea on a note, the way people actually write when the timer is running.",
    },
    {
      step: "04",
      title: "Live grouping",
      time: "20 min",
      body: "The host drags the notes into groups. The room watches and moves anything that landed in the wrong place.",
    },
  ],
  frames: [
    {
      scene: "lobby" as const,
      step: "01",
      title: "Lobby and consent",
      image: assetUrl("research/party-lobby.jpg"),
      caption:
        "Cameras off. Five codes and the host. The consent page stays on the desk.",
    },
    {
      scene: "prompt" as const,
      step: "02",
      title: "Shared prompt",
      image: assetUrl("research/party-prompt.jpg"),
      caption:
        "Shared screen. The route forks, and one branch fades.",
    },
    {
      scene: "wall" as const,
      step: "03",
      title: "Unsorted stickies",
      image: assetUrl("research/party-wall.jpg"),
      caption:
        "Eight short notes, still loose. The full lines are written out under the groups.",
    },
    {
      scene: "clusters" as const,
      step: "04",
      title: "Grouped clusters",
      image: assetUrl("research/party-clusters.jpg"),
      caption:
        "Same notes, moved into the lot, the night before, offline, and a day hike.",
    },
  ],
};

export const partyStickies = [
  {
    id: "s1",
    code: "P1",
    label: "Ends at lot",
    text: "Maps gets me to the lot. The trail starts in another app.",
  },
  {
    id: "s2",
    code: "P3",
    label: "Line lies",
    text: "I stop trusting the line when the grade and the junction don’t match the ground.",
  },
  {
    id: "s3",
    code: "P2",
    label: "Night sheet",
    text: "Miles, gain, water, a camp, and a way out. If it isn’t one page, I screenshot three apps.",
  },
  {
    id: "s4",
    code: "P4",
    label: "At the tent",
    text: "I decide the next day at the tent, not when I’m already lost.",
  },
  {
    id: "s5",
    code: "P1",
    label: "Wrong fork",
    text: "A pretty trail is not the stress. A wrong fork with no signal is.",
  },
  {
    id: "s6",
    code: "P4",
    label: "Dies offline",
    text: "A download that dies in the trees is not an offline map.",
  },
  {
    id: "s7",
    code: "P5",
    label: "No thru-hike",
    text: "Don’t give me a thru-hike plan for a Saturday. Make the trail obvious and the effort honest.",
  },
  {
    id: "s8",
    code: "P2",
    label: "Turn it down",
    text: "I’d stay in Maps if the long-route depth was there and I could turn it down for a day hike.",
  },
];

export const affinityClusters = [
  {
    id: "C1",
    short: "Ends at lot",
    method: "Hypothetical board",
    title: "Handoff at the lot",
    insight:
      "The road and the dirt landed on the same notes. Maps is how they reach the trailhead. It is not the map they follow once the path is dirt.",
    stickyIds: ["s1", "s2"],
    designImplication:
      "Carry the handoff at the gravel lot without asking for a new app brand.",
  },
  {
    id: "C2",
    short: "Night sheet",
    method: "Hypothetical board",
    title: "One sheet the night before",
    insight:
      "The backpackers grouped miles, gain, water, camp, and a way out as one page they need at the tent, before the next day starts.",
    stickyIds: ["s3", "s4"],
    designImplication:
      "The night-before sheet is the job, not a tip card.",
  },
  {
    id: "C3",
    short: "Exits first",
    method: "Hypothetical board",
    title: "Exits before scenery",
    insight:
      "Scenery did not survive the sort. A wrong fork and a download that dies without signal did.",
    stickyIds: ["s5", "s6"],
    designImplication:
      "Prove the corridor works without signal before claiming dirt trust.",
  },
  {
    id: "C4",
    short: "Lighter door",
    method: "Hypothetical board",
    title: "Depth with a lighter door",
    insight:
      "The day hiker refused thru-hike density. A backpacker would stay in Maps if that depth could be turned down.",
    stickyIds: ["s7", "s8"],
    designImplication:
      "One mode: backpacker depth first, with a lighter door for day and weekend hikers.",
  },
];

export const principles = [
  {
    title: "Maps-native, trail-smart",
    body: "Keep Google Maps chrome; change what the map prioritizes in Hiking mode.",
  },
  {
    title: "Backpacker-led, openly usable",
    body: "Default depth for long routes; lighter preset for casual hikers.",
  },
  {
    title: "Day-commit clarity",
    body: "Distance, gain, water, camp, bailout before decoration.",
  },
  {
    title: "Offline is first-class",
    body: "Visible before departure, not a buried setting.",
  },
  {
    title: "Safety without drama",
    body: "Share progress and nearest exit as calm utilities.",
  },
];

export const hmws = [
  "Carry hikers from highway → trail → town without breaking context?",
  "Make footpaths, grade, and junctions readable in a Maps-native view?",
  "Help backpackers commit to tomorrow’s day with distance, elevation, water, camp, and bailouts?",
  "Make offline corridor confidence visible before signal drops?",
  "Offer a lighter path for day/weekend hikers without forking into a separate product?",
];

export const wireframes = [
  {
    file: "01-home-search.svg",
    title: "Home & search",
    job: "Enter the familiar Maps surface hikers already trust for roads and towns.",
    finding: "C1",
    happyPaths: [] as const,
  },
  {
    file: "02-mode-switcher.svg",
    title: "Mode switcher",
    job: "Add Hiking beside Drive, Walk, and Bike, with no separate app brand.",
    finding: "C1",
    happyPaths: [] as const,
  },
  {
    file: "03-hiking-map.svg",
    title: "Trail-first map",
    job: "Trust the fork: recommended trail line, GPX conflict resolved, blaze legend, calm safety strip.",
    finding: "C1 · C3",
    happyPaths: ["H2"] as const,
  },
  {
    file: "04-route-overview.svg",
    title: "Route overview",
    job: "See the multi-day corridor with daily miles and gain, Corridor ready before you leave.",
    finding: "C2 · C3",
    happyPaths: ["H1"] as const,
  },
  {
    file: "05-day-plan.svg",
    title: "Day plan",
    job: "Commit offline with next water (mi + gain), bailout, camp, and steep callouts.",
    finding: "C2",
    happyPaths: ["H1", "H3"] as const,
  },
  {
    file: "06-elevation.svg",
    title: "Elevation",
    job: "Read grade and steep flags; at a junction, stay on the recommended main grade.",
    finding: "C2 · C3",
    happyPaths: ["H2"] as const,
  },
  {
    file: "07-offline-pack.svg",
    title: "Offline pack",
    job: "Corridor ready: elevation, water, camp, and exits packed before signal drops.",
    finding: "C3",
    happyPaths: ["H1"] as const,
  },
  {
    file: "08-safety-share.svg",
    title: "Safety share",
    job: "Recover calmly: next water, offline bailout to road, share and advisory without drama.",
    finding: "C2 · C3",
    happyPaths: ["H3"] as const,
  },
];

/** Day/Weekend preset maps to C4 (lighter door) — shown on Solution, not a separate wireframe chip. */

/** Final solution, H1–H3 productized as Google Maps Hiking Mode features. */

/** Final solution, H1–H3 productized as Google Maps Hiking Mode features. */

/** Final solution, H1–H3 productized as Google Maps Hiking Mode features. */
export const solutionFeatures = [
  {
    id: "hiking-mode",
    mapsLabel: "Google Maps · Hiking travel mode",
    title: "Hiking beside Drive, Walk, and Bike",
    job: "Enter Hiking from the familiar travel-mode row, with no separate app brand, same Maps chrome hikers already trust.",
    happyPaths: [] as const,
    features: [
      "Hiking icon in the Maps mode switcher",
      "Search → directions → Hike without leaving Maps",
      "Promo entry from home for trail corridors",
    ],
    mockup: assetUrl("solution/01-hiking-mode.svg"),
    mockupAlt:
      "Google Maps mode switcher with Hiking selected beside Drive, Transit, Walk, and Bike",
  },
  {
    id: "trail-first-map",
    mapsLabel: "Google Maps · Trail-first map",
    title: "Trust the fork on one map",
    job: "At unsigned or snow-covered junctions, footpaths stay readable, conflicts are labeled, and blaze systems have a legend.",
    happyPaths: ["H2"] as const,
    features: [
      "Trail-first footpaths with junction emphasis",
      "GPX vs Maps conflict callout with a clear recommended line",
      "Blaze / marking legend for foreign or regional systems",
    ],
    mockup: assetUrl("solution/02-trail-first-map.svg"),
    mockupAlt:
      "Hiking map at a fork with recommended trail line, resolved GPX conflict, and blaze legend",
  },
  {
    id: "multi-day-corridor",
    mapsLabel: "Google Maps · Multi-day corridor",
    title: "See the whole section before you commit",
    job: "Multi-day overview with daily miles and gain, Corridor ready before you leave, Backpacker or Day/Weekend preset.",
    happyPaths: ["H1"] as const,
    features: [
      "Multi-day corridor with daily miles and elevation gain",
      "Corridor ready chip when the offline pack is complete (demo state)",
      "Backpacker vs Day/Weekend experience preset (cluster C4)",
    ],
    mockup: assetUrl("solution/03-multi-day-corridor.svg"),
    mockupAlt:
      "Route overview sheet showing Sierra Crest multi-day corridor with Corridor ready chip",
  },
  {
    id: "day-plan",
    mapsLabel: "Google Maps · Day plan",
    title: "Commit the day offline",
    job: "One sheet for miles, gain, next water, bailout, and camp, usable with no signal.",
    happyPaths: ["H1", "H3"] as const,
    features: [
      "Day plan available fully offline",
      "Next reliable water with distance and gain",
      "Bailout and camp stops on the same sheet",
    ],
    mockup: assetUrl("solution/04-day-plan.svg"),
    mockupAlt:
      "Day plan screen with offline badge, next water, bailout, and camp stops",
  },
  {
    id: "elevation",
    mapsLabel: "Google Maps · Elevation",
    title: "Grade before the climb surprises you",
    job: "Read steep flags on the profile; at a junction, stay on the recommended main grade.",
    happyPaths: ["H2"] as const,
    features: [
      "Elevation profile with steep-zone highlights",
      "Junction callout to stay on the recommended main grade",
      "Day gain and loss tied to the corridor plan",
    ],
    mockup: assetUrl("solution/05-elevation.svg"),
    mockupAlt:
      "Elevation bottom sheet with steep zone and stay-on-main-grade callout",
  },
  {
    id: "offline-pack",
    mapsLabel: "Google Maps · Offline pack",
    title: "Corridor ready before bars drop",
    job: "Pack the full multi-day corridor, elevation, water, camp, and exits, and see ready status before departure.",
    happyPaths: ["H1"] as const,
    features: [
      "Offline pack for the full multi-day corridor",
      "Corridor ready status visible before departure (demo UI — not field-verified)",
      "Elevation, water, camp, and exits included in one pack",
    ],
    mockup: assetUrl("solution/06-offline-pack.svg"),
    mockupAlt:
      "Offline pack screen showing corridor ready with packed elevation, water, camp, and exits",
  },
  {
    id: "safety-share",
    mapsLabel: "Google Maps · Safety strip",
    title: "Recover without drama",
    job: "Next water, nearest offline bailout, calm share, and advisory stay available when the plan breaks.",
    happyPaths: ["H3"] as const,
    features: [
      "Next reliable water with distance and gain",
      "Offline bailout to nearest road or trailhead",
      "Calm safety share and advisory strip on the map",
    ],
    mockup: assetUrl("solution/07-safety-share.svg"),
    mockupAlt:
      "Safety screen with next water, nearest bailout, share link, and wind advisory",
  },
];

export const learnings = [
  {
    id: "L1",
    title: "Trust is a handoff, not a chrome swap",
    audience: "For design",
    body: "Hypothesis: hikers trust Maps on pavement and drop it at the gravel lot. Hiking mode is designed to bridge that moment — trail emphasis, grade, and offline confidence before a specialty-app switch. Not yet tested with hikers.",
    stealThis:
      "Find the assumed trust drop-off, then design the handoff — not a parallel product.",
  },
  {
    id: "L2",
    title: "Stress drivers beat discovery",
    audience: "For product & eng",
    body: "From the designed party clusters (C2–C3): wrong junctions, offline gaps, dry water, and missing bailouts outrank “find a scenic trail.” Scope followed that stress order; discovery waits.",
    stealThis:
      "Rank stress before delight; ship what reduces fear on the hard path.",
  },
  {
    id: "L3",
    title: "Prove the hard path offline first",
    audience: "For product & eng",
    body: "Dirt-trust claims stay empty until a corridor works with no signal. The offline pack UI shows a demo “Corridor ready” state — acceptance criteria for a future functional build, not measured offline reliability.",
    stealThis:
      "Make the offline corridor the acceptance test for “trust on dirt.”",
  },
  {
    id: "L4",
    title: "One mode, lighter preset — not a fork",
    audience: "For design",
    body: "Cluster C4: backpackers need depth; day hikers need a lighter subset. One mode with a Day / Weekend preset keeps both in shared Maps chrome.",
    stealThis:
      "Lead with the deepest job, then offer a lighter preset — don’t fork.",
  },
];

export const learningAssumption = {
  title: "Biggest assumption still open",
  body: "Will one successful offline corridor earn dirt-trust — or does specialty-app habit stick even near feature parity?",
};

export const nextMeasure = {
  title: "Next measure (not yet collected)",
  body: "Primary: hikers who correctly identify pack coverage and locate a bailout unaided ÷ all attempting a fixed corridor scenario. Record false confidence on an incomplete-pack case separately. Real offline behavior waits for a functional build — demo Corridor ready is UI only.",
};

export const learningInvite = {
  title: "Open for designers and engineers",
  body: "Critique the framing, reuse the stress-to-capability pattern, or push on the open assumption. In the Figma prototype, start at 01 Home Search and click through. Hotspots on the map, offline pack, and safety screens open H2, H1, and H3.",
};

export const personas = {
  maya: {
    name: "Maya Chen",
    age: "28–40",
    role: "Primary · thru-section backpacker",
    image: assetUrl("research/maya-chen.jpg"),
    context:
      "Plans and hikes multi-day mountain corridors with a full pack; uses Google Maps for roads, lodging, and resupply towns between dirt stretches.",
    goal: "Finish each section day on plan and reach town safely without navigation chaos.",
    jtbd: "When I’m moving for days on a long trail, I want continuous trail-aware planning and navigation in one place, so I can manage miles, water, camp, and exits without juggling apps.",
    quote:
      "Assumption: a backpacker would drop extra trail apps if Maps carried the same confidence from the road to the tent site.",
    behaviors: [
      "Mixes FarOut / AllTrails / Gaia + GPX + Maps",
      "Screenshots water and camp notes before remote stretches",
      "Plans days by miles and elevation gain",
      "Downloads offline packs before leaving cell coverage",
    ],
    pains: [
      "Trail continuity breaks after the trailhead in Maps",
      "Elevation and grade surprises wreck day plans",
      "Water, camp, and bailout data are scattered",
      "Offline gaps create fear of getting stuck without a plan",
      "App switching burns battery and attention when tired",
    ],
    needs: [
      "Multi-day trail continuity",
      "Day-commit info",
      "Offline corridor confidence",
      "Clear exits to roads",
    ],
    implication:
      "Hiking mode must prioritize long-route continuity, day planning, safety exits, and offline readiness over discovery galleries.",
  },
  jordan: {
    name: "Jordan Blake",
    age: "25–45",
    role: "Secondary · day & weekend hiker",
    image: assetUrl("research/jordan-blake.jpg"),
    context:
      "Drives to popular trailheads for out-and-backs or loops; occasionally camps one night; wants clarity without thru-hiker complexity.",
    goal: "Pick a doable hike, stay on the path, and get back before dark.",
    jtbd: "When I have a free day or weekend, I want a simple trail plan with difficulty and time, so I can enjoy the hike without getting lost or overcommitted.",
    quote:
      "Assumption: a day hiker mainly needs the trail to be obvious and the effort to be honest.",
    behaviors: [
      "Searches trails in Maps or AllTrails",
      "Follows blue-dot / trail line on popular paths",
      "Checks parking and estimated duration",
      "Rarely needs multi-day resupply logic",
    ],
    pains: [
      "Hard to judge difficulty from road maps",
      "Unsure which path is the hiking trail",
      "Overwhelmed by thru-hiker density when tools are too advanced",
    ],
    needs: [
      "Easy Hiking mode entry",
      "Difficulty & time",
      "Clear trail emphasis",
      "Lighter preset",
    ],
    implication:
      "Keep advanced backpacker tools available but default secondary users into a lighter experience so the mode stays open without overload.",
  },
};

export const empathyMap = {
  persona: "Maya Chen · primary backpacker",
  framing:
    "Assumption, not party evidence: where Maps may lose trust after the trailhead.",
  status: "Assumption, not yet tested",
  says: [
    "Assumption: Maps is for the drive, and other apps take over after the parking lot.",
    "Assumption: miles, gain, water, and a bailout matter more than a star rating.",
  ],
  thinks: [
    "Specialty apps are more trustworthy on dirt than Maps.",
    "Wrong fork or a dry water source can cost a whole day.",
  ],
  does: [
    "Plans in FarOut / AllTrails / GPX; uses Maps for town and parking.",
    "Screenshots water and camp notes; checks weather elsewhere.",
  ],
  feels: [
    "Confident on pavement; anxious at unsigned junctions.",
    "Overloaded juggling apps with a heavy pack and fading light.",
  ],
  pains: [
    "Trail continuity breaks after the trailhead.",
    "Elevation, water, camp, and bailouts are scattered.",
    "Offline gaps leave her without a trustworthy plan.",
  ],
  gains: [
    "One trusted map: highway → trail → resupply town.",
    "Honest next-day plan with distance, gain, water, exits.",
    "Offline corridor ready before leaving coverage.",
  ],
};

export const journeyMap = {
  scenario:
    "Maya plans a four-day mountain section between resupply towns — Maps for the drive, then abandoned at the lot.",
  stages: [
    {
      stage: "Pre-trip planning",
      short: "Plan",
      emotion: "Hopeful",
      actions:
        "Sketches daily miles, water, camps across apps; downloads offline packs.",
      thoughts: "Can I make town by day four without a dry camp?",
      pain: "Scattered data; no continuous trail-first day plan.",
      opportunity: "Unify corridor planning with water, camp, and bailouts.",
    },
    {
      stage: "Approach to trailhead",
      short: "Approach",
      emotion: "Neutral",
      actions:
        "Drives in Maps to parking; locks offline before coverage drops.",
      thoughts: "Once I leave pavement, does my trail plan still work?",
      pain: "Handoff anxiety from Maps roads to specialty trail apps.",
      opportunity: "Mode switch from driving to hiking without losing context.",
    },
    {
      stage: "First miles on trail",
      short: "On trail",
      emotion: "Anxious",
      actions: "Confirms junctions; glances at elevation for the climb ahead.",
      thoughts: "Is this the right fork under a full pack?",
      pain: "Weak footpath continuity and grade; wrong-fork fear.",
      opportunity: "Readable footpaths and grade at junctions and climbs.",
    },
    {
      stage: "Evening camp / next-day commit",
      short: "Camp",
      emotion: "Frustrated",
      actions: "Reviews miles and water; adjusts day length; shares location.",
      thoughts: "Tomorrow must be honest about gain and water.",
      pain: "No day-commit sheet; battery burned switching apps.",
      opportunity: "Day plan with distance, elevation, water, camp, share.",
    },
    {
      stage: "Remote stretch / no signal",
      short: "Remote",
      emotion: "Anxious",
      actions: "Uses offline map; rations battery; watches for bailout spurs.",
      thoughts: "If I need out, where is the nearest road?",
      pain: "Offline gaps; unclear exits; advisories not on the corridor.",
      opportunity: "Offline corridor with bailouts visible without signal.",
    },
    {
      stage: "Resupply town arrival",
      short: "Town",
      emotion: "Relieved",
      actions:
        "Uses Maps for motel, food, laundry; plans the next dirt section.",
      thoughts: "Same map for town chores and the next section.",
      pain: "Rebuilding trail context after town days in another app.",
      opportunity: "Keep hiking corridor and town nav in one Maps session.",
    },
  ],
};

export const edgeCases = [
  {
    id: "E1",
    theme: "T1" as const,
    vignette: "battery" as const,
    title: "Dead battery mid-climb",
    detail:
      "Phone dies on a steep, unsigned section; paper notes and prior screenshots become the only backup.",
  },
  {
    id: "E2",
    theme: "T2" as const,
    vignette: "snow" as const,
    title: "Snow-obscured junction",
    detail:
      "Blazes and tread disappear under snow; conflicting apps disagree on which spur is the main trail.",
  },
  {
    id: "E3",
    theme: "T3" as const,
    vignette: "dry" as const,
    title: "Marked water source is dry",
    detail:
      "Community or map-marked spring is empty in late season; next reliable water adds miles and gain.",
  },
  {
    id: "E4",
    theme: "T3" as const,
    vignette: "night" as const,
    title: "Night medical exit",
    detail:
      "Injury after dark with no signal; nearest bailout to a road or trailhead must be findable offline.",
  },
  {
    id: "E5",
    theme: "T2" as const,
    vignette: "gpx" as const,
    title: "Conflicting GPX vs Maps geometry",
    detail:
      "Imported track and on-device Maps trail line diverge at a fork; hikers do not know which source is current.",
  },
  {
    id: "E6",
    theme: "T1" as const,
    vignette: "zerosignal" as const,
    title: "Zero-signal multi-day corridor",
    detail:
      "Two or more days without coverage; offline pack must include elevation, water, camp, and exits for the full stretch.",
  },
  {
    id: "E7",
    theme: "T2" as const,
    vignette: "blaze" as const,
    title: "Foreign blaze / language systems",
    detail:
      "International or regional marking systems do not match hikers’ mental model; map labels alone are insufficient.",
  },
];

/** Suffering themes T1–T3: cluster rugged edge cases before happy-path inversion. */
export const sufferingThemes = [
  {
    id: "T1",
    title: "Phone & corridor go dark",
    suffering:
      "Mid-climb or deep on a multi-day ridge, the phone dies or signal vanishes. The day plan, junction memory, and bailout map lived in that device — and now hikers are left with paper scraps, half-remembered screenshots, and rising panic.",
    image: assetUrl("research/edge-phone-dark.jpg"),
    vignette: "battery" as const,
    edgeIds: ["E1", "E6"],
    happyPathId: "H1",
  },
  {
    id: "T2",
    title: "The trail line lies",
    suffering:
      "At an unsigned fork, snow hides the tread, GPX and Maps disagree, or blaze systems feel foreign. Every wrong choice burns miles, water, and daylight — and trust in the map collapses right when continuity matters most.",
    image: assetUrl("research/edge-trail-lies.jpg"),
    vignette: "snow" as const,
    edgeIds: ["E2", "E5", "E7"],
    happyPathId: "H2",
  },
  {
    id: "T3",
    title: "Crisis when the plan fails",
    suffering:
      "A late-season spring marked as reliable is bone dry, or injury hits after dark with no bars. Hikers need the next water or the nearest road exit offline — without it, fatigue and fear compound into a real emergency.",
    image: assetUrl("research/edge-crisis-plan.jpg"),
    vignette: "dry" as const,
    edgeIds: ["E3", "E4"],
    happyPathId: "H3",
  },
];

/** Happy paths, feature outcomes that invert T1–T3 edge-case suffering. */
export const happyPaths = [
  {
    id: "H1",
    title: "Corridor stays with you",
    theme: "T1",
    need: "Stay on plan when phone or signal fail",
    outcome:
      "Before the ridge goes dark, the full multi-day corridor is packed offline, elevation, water, camp, and exits. When bars drop mid-climb, the day plan still opens.",
    features: [
      "Offline pack for the full multi-day corridor (elevation, water, camp, exits)",
      "“Corridor ready” status visible before departure",
      "Day plan usable fully offline, no signal required",
    ],
    addresses: ["E1", "E6"],
    wireframes: ["04-route-overview", "05-day-plan", "07-offline-pack"],
    image: assetUrl("research/happy-corridor-ready.jpg"),
    mockup: assetUrl("happy-path/h1-corridor-ready.svg"),
    mockupAlt:
      "Offline pack screen showing corridor ready with day plan available offline",
  },
  {
    id: "H2",
    title: "Trust the fork",
    theme: "T2",
    need: "Choose the right spur without app-switching",
    outcome:
      "At an unsigned or snow-covered junction, footpaths stay readable, conflicts are labeled, and foreign blaze systems have a legend — one map, one clear recommended line.",
    features: [
      "Trail-first footpaths with junction emphasis",
      "GPX vs Maps conflict callout with a clear recommended line",
      "Blaze / marking legend for foreign or regional systems",
    ],
    addresses: ["E2", "E5", "E7"],
    wireframes: ["03-hiking-map", "06-elevation"],
    image: assetUrl("research/happy-trust-fork.jpg"),
    mockup: assetUrl("happy-path/h2-trust-fork.svg"),
    mockupAlt:
      "Hiking map at a fork with recommended trail line, resolved GPX conflict, and blaze legend",
  },
  {
    id: "H3",
    title: "Recover without drama",
    theme: "T3",
    need: "Get water or exit when the plan breaks",
    outcome:
      "A dry spring or night injury does not strand the hiker. Next reliable water shows distance and gain; nearest bailout to a road or trailhead works offline; share stays calm.",
    features: [
      "Next reliable water with distance and gain",
      "Offline bailout to nearest road or trailhead",
      "Calm safety share and advisory strip on the map",
    ],
    addresses: ["E3", "E4"],
    wireframes: ["05-day-plan", "08-safety-share"],
    image: assetUrl("research/happy-recover.jpg"),
    mockup: assetUrl("happy-path/h3-recover.svg"),
    mockupAlt:
      "Recover screen with next water, nearest bailout, and calm safety share",
  },
];

/** Emotion scores for journey curve (0 = low, 1 = high valence). Assumed arc — not measured. */
export const journeyEmotionDisclaimer =
  "Assumed emotion arc for Maya’s scenario — not measured with hikers.";

export const journeyEmotions = [
  { stage: "Pre-trip planning", emotion: "Hopeful", score: 0.78 },
  { stage: "Approach to trailhead", emotion: "Neutral", score: 0.52 },
  { stage: "First miles on trail", emotion: "Anxious", score: 0.28 },
  {
    stage: "Evening camp / next-day commit",
    emotion: "Frustrated",
    score: 0.18,
  },
  { stage: "Remote stretch / no signal", emotion: "Anxious", score: 0.24 },
  { stage: "Resupply town arrival", emotion: "Relieved", score: 0.86 },
];

export const journeyHighlights = [
  {
    stage: "Trailhead handoff",
    pain: "Anxiety switching from Maps roads to specialty trail apps.",
    opportunity:
      "Seamless mode switch from driving to hiking without losing context.",
  },
  {
    stage: "Evening day-commit",
    pain: "No single sheet for miles, gain, water, and exits, battery spent app-switching.",
    opportunity:
      "Day plan with distance, elevation, water, camp, and calm safety share.",
  },
  {
    stage: "Remote / offline",
    pain: "Offline gaps and unclear bailouts when signal is gone.",
    opportunity:
      "Offline-ready corridor with exits and advisory visible without signal.",
  },
];
