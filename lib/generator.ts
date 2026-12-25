// ViralForge AI — local Demo Generator engine.
// Deterministic-but-varied template generation. This NEVER claims to be a
// live AI provider or real trend data. When GEMINI_API_KEY / OPENAI_API_KEY
// is configured server-side, /api/generate uses that provider instead and
// labels the result AI-GENERATED.

export type Mode = "demo" | "ai" | "real";

export const NICHES = [
  "Entertainment", "Comedy", "Pets", "AI Videos", "Horror", "Mystery",
  "Gaming", "Lifestyle", "Fashion", "Beauty", "Fitness", "Finance",
  "Motivation", "Islamic Content", "Education", "Technology", "Travel",
  "Food", "Home Decor", "Affiliate Marketing",
] as const;

export const PLATFORMS = [
  "Instagram", "Facebook", "YouTube", "TikTok", "Pinterest", "X", "LinkedIn",
] as const;

export const FORMATS = [
  "Reels", "Shorts", "Long Videos", "Carousels", "Image Posts",
  "Pinterest Pins", "Threads", "Stories",
] as const;

interface NicheProfile {
  subjects: string[];
  settings: string[];
  emotions: string[];
  twists: string[];
  tags: string[];
}

const NICHE_PROFILES: Record<string, NicheProfile> = {
  Horror: {
    subjects: ["a girl who hears her own voice calling from the dark", "an old haveli with one locked room", "a shadow wolf that only appears at 3 AM", "a phone that receives calls from a dead number", "a mirror that shows yesterday"],
    settings: ["a fog-covered abandoned mansion", "a silent village road at midnight", "a dimly lit old bedroom", "a haunted forest clearing", "an empty train station after the last train"],
    emotions: ["dread", "curiosity", "unease", "shock"],
    twists: ["the monster was protecting her all along", "the voice was her future self warning her", "the locked room held her own childhood photo", "the shadow leaves when she finally speaks its name"],
    tags: ["horrorstory", "darkfantasy", "scarystories", "horrorreels", "mystery"],
  },
  Pets: {
    subjects: ["a puppy who waits at the same spot every day", "a cat who secretly guards a sleeping baby", "a rescued street dog's first bath", "two kittens fighting over one kibble", "an old dog meeting a new puppy"],
    settings: ["a sunny doorstep", "a cozy living room", "a rainy street corner", "a small garden", "a warm kitchen"],
    emotions: ["warmth", "joy", "tenderness", "surprise"],
    twists: ["the puppy was waiting for the man who rescued him", "the cat brings the baby's lost toy back", "the grumpy cat shares the last bite", "the old dog teaches the puppy his favourite trick"],
    tags: ["petlovers", "cutepets", "dogsofinstagram", "catlover", "animalreels"],
  },
  Comedy: {
    subjects: ["a dad discovering his son's report card", "an office worker on Monday morning", "a mother finding a hidden phone", "a student one minute before the exam", "a husband asked to buy 'just one thing'"],
    settings: ["a middle-class living room", "a crowded office desk", "a classroom", "a local market", "a kitchen at dinner time"],
    emotions: ["laughter", "relatability", "surprise"],
    twists: ["the report card was actually his own old one", "the one thing becomes a full trolley", "mom already knew everything", "the teacher asks the only question he skipped"],
    tags: ["funnyreels", "comedy", "desihumour", "relatable", "funnymemes"],
  },
  Finance: {
    subjects: ["a beginner saving their first ₹10,000", "three money mistakes salaried people repeat", "how a ₹99 digital product actually sells", "the 50-30-20 rule explained with a chai budget", "what a SIP really does over 10 years"],
    settings: ["a simple desk with a notebook", "a phone screen with a budget app", "a whiteboard explainer setup"],
    emotions: ["clarity", "motivation", "trust"],
    twists: ["the smallest expense was the biggest leak", "starting late beats waiting for the perfect time", "one skill paid more than five side hustles"],
    tags: ["personalfinance", "moneytips", "savingmoney", "indianfinance", "sideincome"],
  },
  Motivation: {
    subjects: ["a student studying while everyone sleeps", "a small shop owner rebuilding after a loss", "day 1 vs day 100 of one habit", "a runner who almost quit at kilometre 9"],
    settings: ["a quiet room at 5 AM", "an empty street at sunrise", "a small workshop"],
    emotions: ["determination", "hope", "pride"],
    twists: ["nobody clapped until the results showed", "the hardest day became the turning point"],
    tags: ["motivation", "nevergiveup", "discipline", "successmindset"],
  },
  "AI Videos": {
    subjects: ["a robot learning to paint a sunset", "a city inside a glass bottle", "a dragon made of monsoon clouds", "an astronaut finding a garden on the moon"],
    settings: ["a futuristic studio", "a dreamlike miniature world", "deep space"],
    emotions: ["wonder", "curiosity", "awe"],
    twists: ["the robot paints its own creator", "the bottle city has its own weather"],
    tags: ["aivideo", "aiart", "aigenerated", "veo", "kling"],
  },
  Food: {
    subjects: ["a 10-minute street-style maggi upgrade", "grandma's secret masala revealed", "₹50 vs ₹500 biryani", "a one-pan breakfast for hostel students"],
    settings: ["a steaming home kitchen", "a street food stall", "a hostel room desk"],
    emotions: ["hunger", "nostalgia", "satisfaction"],
    twists: ["the secret ingredient was patience, not spice", "the cheaper plate won the taste test"],
    tags: ["foodreels", "streetfood", "easyrecipes", "indianfood"],
  },
  Technology: {
    subjects: ["5 phone settings to change today", "an AI tool that edits video in minutes", "why your phone battery dies fast", "hidden WhatsApp features nobody uses"],
    settings: ["a clean desk setup", "a phone screen close-up"],
    emotions: ["curiosity", "usefulness"],
    twists: ["the battery culprit was one background app", "feature number 4 is hidden in plain sight"],
    tags: ["tech", "techtips", "aitools", "gadgets"],
  },
};

const FALLBACK: NicheProfile = {
  subjects: ["a beginner taking the first brave step", "an unexpected everyday moment", "a small idea that changes everything", "a challenge nobody thought would work"],
  settings: ["a relatable everyday setting", "a bright, clean space", "a place your audience knows well"],
  emotions: ["curiosity", "emotion", "surprise"],
  twists: ["the ending flips what the viewer expected", "the smallest detail mattered most"],
  tags: ["viral", "trending", "creator", "reels"],
};

export function nicheProfile(niche: string): NicheProfile {
  return NICHE_PROFILES[niche] ?? FALLBACK;
}

// --- deterministic variety -------------------------------------------------
export function hashSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function rng(seed: number) {
  let s = seed || 1;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}

function pick<T>(rand: () => number, arr: readonly T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}
function pickN<T>(rand: () => number, arr: readonly T[], n: number): T[] {
  const copy = [...arr];
  const out: T[] = [];
  while (copy.length && out.length < n) {
    out.push(copy.splice(Math.floor(rand() * copy.length), 1)[0]);
  }
  return out;
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// --- Viral Finder: AI idea discovery (NOT real trend data) -----------------
export interface IdeaInput {
  niche: string; keyword: string; platform: string; language: string;
  country: string; format: string; audience: string; seed?: number;
}
export interface ContentIdea {
  title: string; hook: string; structure: string; whyItWorks: string;
  format: string; platform: string; niche: string;
}

const IDEA_ANGLES = [
  { name: "Story arc", make: (s: string, t: string) => ({ title: cap(s), hook: `Wait for the end… ${t}.`, structure: "Hook (0–2s) → setup → rising tension → twist ending → comment question" }) },
  { name: "POV", make: (s: string) => ({ title: `POV: ${s}`, hook: "POV: you were not supposed to see this…", structure: "POV opening frame → escalating beats → payoff → loop back to first frame" }) },
  { name: "Part 1 cliffhanger", make: (s: string, t: string) => ({ title: `${cap(s)} — Part 1`, hook: "Part 1 ends where it gets dangerous…", structure: `Introduce ${s} → mystery deepens → cliffhanger: ${t} (teased, not shown) → 'Part 2 tomorrow'` }) },
  { name: "Before / after", make: (s: string) => ({ title: `Before vs after: ${s}`, hook: "The difference in 15 seconds is unreal.", structure: "Before shot → fast transformation beats → after reveal → save-worthy recap" }) },
  { name: "Mistake / myth", make: (s: string) => ({ title: `The mistake everyone makes with ${s}`, hook: "Stop doing this one thing.", structure: "Call out mistake → show consequence → correct method → recap checklist" }) },
  { name: "Challenge", make: (s: string) => ({ title: `I tried ${s} for 7 days`, hook: "Day 1 was easy. Day 4 broke me.", structure: "Day-by-day quick cuts → lowest point → result → verdict + CTA" }) },
  { name: "Listicle", make: (s: string) => ({ title: `3 things nobody tells you about ${s}`, hook: "Number 3 changes everything.", structure: "Fast numbered beats, strongest last → save prompt" }) },
  { name: "Emotional payoff", make: (s: string, t: string) => ({ title: cap(s), hook: "This ending made everyone emotional…", structure: `Quiet opening → small kind act → build → payoff: ${t} → share prompt` }) },
];

export function generateIdeas(input: IdeaInput, count = 8): ContentIdea[] {
  const rand = rng(hashSeed(JSON.stringify(input)) + (input.seed ?? 0) * 7919);
  const p = nicheProfile(input.niche);
  const kw = input.keyword.trim();
  const angles = pickN(rand, IDEA_ANGLES, Math.min(count, IDEA_ANGLES.length));
  return angles.map((angle) => {
    const subject = kw && rand() > 0.45 ? `${kw} — ${pick(rand, p.subjects)}` : pick(rand, p.subjects);
    const twist = pick(rand, p.twists);
    const made = angle.make(subject, twist);
    return {
      ...made,
      whyItWorks: `Uses a ${angle.name.toLowerCase()} structure with a ${pick(rand, p.emotions)} trigger, a clear first-2-seconds hook, and an ending built for comments/shares on ${input.platform}. Audience fit: ${input.audience || "general"}.`,
      format: input.format, platform: input.platform, niche: input.niche,
    };
  });
}

// --- AI Video Prompt Studio -------------------------------------------------
export interface PromptInput {
  idea: string; niche: string; platform: string; duration: number;
  aspectRatio: string; style: string; language: string; audience: string;
  tone: string; camera: string; generator: string; seed?: number;
}
export interface SceneBeat { time: string; visual: string; camera: string; audio: string }
export interface VideoPrompt {
  concept: string; hook: string; character: string; environment: string;
  scenes: SceneBeat[]; lighting: string; visualStyle: string; sound: string;
  dialogue: string; ending: string; finalPrompt: string; negativePrompt: string;
  title: string; caption: string; hashtags: string[]; tips: string[];
}

const STYLE_LOOK: Record<string, string> = {
  Cinematic: "cinematic film look, shallow depth of field, anamorphic lens feel, rich colour grade",
  Realistic: "photorealistic, natural skin texture, true-to-life colours, documentary realism",
  Emotional: "soft warm tones, gentle contrast, intimate close-ups, emotional colour palette",
  Horror: "dark moody grade, deep shadows, desaturated colours, fog, single practical light source",
  Funny: "bright punchy colours, exaggerated expressions, snappy comedic timing",
  Fantasy: "magical realism, glowing particles, painterly light, dreamlike atmosphere",
  Documentary: "observational documentary style, natural light, handheld authenticity",
  Animation: "high-quality 3D animation, expressive characters, smooth motion",
  Commercial: "polished commercial look, clean lighting, premium product framing",
  "POV Video": "first-person POV, natural head movement, immersive framing",
  "Viral Storytelling": "fast-paced vertical storytelling, bold subject framing, high retention cuts",
  "Product Showcase": "studio product lighting, slow rotation, macro detail shots",
};

export function generateVideoPrompt(input: PromptInput): VideoPrompt {
  const rand = rng(hashSeed(JSON.stringify(input)) + (input.seed ?? 0) * 104729);
  const p = nicheProfile(input.niche);
  const idea = input.idea.trim() || pick(rand, p.subjects);
  const setting = pick(rand, p.settings);
  const twist = pick(rand, p.twists);
  const emotion = pick(rand, p.emotions);
  const look = STYLE_LOOK[input.style] ?? STYLE_LOOK.Cinematic;
  const d = input.duration;
  const beats = d <= 10 ? 3 : d <= 15 ? 4 : d <= 30 ? 5 : 6;
  const per = Math.round((d / beats) * 10) / 10;
  const camMoves = ["slow push-in", "gentle tracking shot", "low-angle dolly", "orbit around subject", "static frame, subject moves through it", "handheld follow with subtle shake", "crane reveal from above"];
  const phases = [
    `Opening hook frame: ${idea}. Immediate visual question in the first second — no slow intro.`,
    `Setup: establish ${setting}; the subject's goal or problem becomes clear.`,
    `Escalation: tension/curiosity rises; a new detail changes what the viewer thinks.`,
    `Turning point: ${twist}.`,
    `Emotional peak: close-up reaction, ${emotion} lands fully.`,
    `Payoff + loop: final frame echoes the opening so the video replays seamlessly.`,
  ];
  const scenes: SceneBeat[] = Array.from({ length: beats }, (_, i) => ({
    time: `${(i * per).toFixed(1)}s–${((i + 1) * per).toFixed(1)}s`,
    visual: phases[Math.min(i, phases.length - 1)],
    camera: input.camera && input.camera !== "Auto" ? input.camera : pick(rand, camMoves),
    audio: i === 0 ? "Hook sound / first dialogue line immediately" : i === beats - 1 ? "Music resolves; soft ambient tail for loop" : "Ambient sound + rising background score",
  }));
  const character = `Consistent main character throughout all scenes (same face, outfit, proportions). Describe once, repeat in every scene prompt: appearance, clothing colours, age range, expression range for ${emotion}.`;
  const environment = `${cap(setting)}, ${input.aspectRatio} framing, foreground/midground/background depth, props that support the story without clutter.`;
  const lighting = input.style === "Horror"
    ? "Low-key lighting, one motivated practical source (lamp/moonlight), deep shadows, subtle rim light on the subject."
    : "Motivated natural light, soft key light on subject, gentle fill, golden-hour warmth where it fits the mood.";
  const sound = `Layered sound design: location ambience, subject sounds, a ${input.tone.toLowerCase()} background score that rises to the turning point, and one memorable audio cue at the twist.`;
  const dialogue = input.language === "No dialogue"
    ? "No dialogue — storytelling through visuals, expressions and sound only."
    : `Optional short ${input.language} line at the hook and one at the payoff. Keep lines under 6 words each; add captions burned-in for silent viewers.`;
  const ending = `${cap(twist)}. End on a reaction close-up, then a comment-driving question on screen.`;
  const hook = `First frame + on-screen text: "${cap(idea.split(".")[0].slice(0, 60))}…" — promise the payoff, withhold the answer.`;
  const finalPrompt = [
    `${look}. ${input.aspectRatio} vertical video, ${d} seconds, ${input.generator} optimised.`,
    `Scene: ${idea}. Setting: ${setting}.`,
    `Character consistency: same character, same outfit in every shot.`,
    `Camera: ${scenes.map((s) => s.camera).join("; ")}.`,
    `Lighting: ${lighting}`,
    `Mood: ${input.tone.toLowerCase()}, ${emotion}-driven, made for ${input.platform} ${input.audience || "general"} audience.`,
    `Ending: ${twist}. Smooth motion, no morphing, no extra limbs, stable faces.`,
  ].join(" ");
  return {
    concept: `${cap(idea)} — a ${d}-second ${input.style.toLowerCase()} ${input.niche.toLowerCase()} story for ${input.platform}, built around ${emotion} and a twist ending.`,
    hook, character, environment, scenes, lighting,
    visualStyle: look, sound, dialogue, ending, finalPrompt,
    negativePrompt: "blurry, distorted face, extra fingers, morphing, flickering, watermark, text artifacts, low quality, jump cuts mid-action, inconsistent character",
    title: cap(idea.slice(0, 70)),
    caption: `${cap(idea)} 😮 Wait for the end…\nPart 2 chahiye to comment karo 👇`,
    hashtags: generateHashtags({ platform: input.platform, niche: input.niche, topic: idea, audience: input.audience, country: "", language: input.language }).all.slice(0, 12),
    tips: [
      `Post natively on ${input.platform}; hook must land in the first 2 seconds.`,
      "Burn captions in — most viewers start muted.",
      "Pin a question comment to start the thread, reply to first 10 comments fast.",
      `Keep the same character description in every ${input.generator} generation for continuity.`,
      "If it performs, make Part 2 within 24 hours while the audience is warm.",
    ],
  };
}

export function formatVideoPrompt(v: VideoPrompt, input: PromptInput): string {
  return [
    `VIRALFORGE AI — VIDEO PROMPT (${input.generator}, ${input.duration}s, ${input.aspectRatio})`,
    ``, `CONCEPT\n${v.concept}`, ``, `HOOK\n${v.hook}`, ``,
    `CHARACTER\n${v.character}`, ``, `ENVIRONMENT\n${v.environment}`, ``,
    `SCENE-BY-SCENE`, ...v.scenes.map((s) => `${s.time} | ${s.visual}\n  Camera: ${s.camera} | Audio: ${s.audio}`),
    ``, `LIGHTING\n${v.lighting}`, ``, `VISUAL STYLE\n${v.visualStyle}`,
    ``, `SOUND\n${v.sound}`, ``, `DIALOGUE\n${v.dialogue}`, ``, `ENDING\n${v.ending}`,
    ``, `FINAL PROMPT (paste into ${input.generator})\n${v.finalPrompt}`,
    ``, `NEGATIVE PROMPT\n${v.negativePrompt}`,
    ``, `TITLE\n${v.title}`, ``, `CAPTION\n${v.caption}`,
    ``, `HASHTAGS\n${v.hashtags.join(" ")}`,
    ``, `PLATFORM TIPS`, ...v.tips.map((t) => `- ${t}`),
  ].join("\n");
}

// --- Captions & hooks --------------------------------------------------------
export interface CaptionInput {
  topic: string; description: string; platform: string; audience: string;
  language: string; tone: string; goal: string; cta: string; seed?: number;
}
export interface CaptionPack {
  captions: string[]; hooks: string[]; ctas: string[];
  short: string; long: string; seo: string;
}

export function generateCaptions(input: CaptionInput): CaptionPack {
  const topic = input.topic.trim() || "this moment";
  const hinglish = /hindi|hinglish/i.test(input.language);
  const rand = rng(hashSeed(JSON.stringify(input)) + (input.seed ?? 0) * 31);
  const hooksEn = [
    `Wait for the end of ${topic}…`, `Nobody expected this from ${topic}.`,
    `Stop scrolling — ${topic} deserves 15 seconds.`, `The last 3 seconds of ${topic} change everything.`,
    `POV: you finally understand ${topic}.`, `I was not ready for ${topic}.`,
    `This is why everyone is talking about ${topic}.`, `${cap(topic)} — but make it unforgettable.`,
    `Watch ${topic} twice. You'll see it the second time.`, `Part 1 of ${topic}. The ending is unfair.`,
  ];
  const hooksHi = [
    `${cap(topic)} ka end dekhna mat bhoolna…`, `Ruko! ${cap(topic)} me kuch aisa hua jo kisi ne socha nahi tha.`,
    `Last 3 second sabse best hain 😮`, `Ye wala ${topic} sabko emotional kar dega.`,
    `Part 1 hai ye… Part 2 ke liye follow karo 👇`, `Aap hote to kya karte? Comment karo.`,
    `Pehle laga normal hai, phir jo hua…`, `${cap(topic)} — aisi ending expect nahi ki thi.`,
    `Dost ko bhejo jise ye dekhna chahiye ❤️`, `Save kar lo, baad me phir dekhna padega.`,
  ];
  const hooks = hinglish ? hooksHi : hooksEn;
  const ctaBase = input.cta || "Comment";
  const ctas = hinglish
    ? [`${ctaBase} karo — Part 2 kal aayega 👇`, "Follow karo daily aisi videos ke liye ❤️", "Apne dost ko share karo jise ye pasand aayega", "Save kar lo, phir se dekhne ke kaam aayega", "Comment me batao — aapko kaisa laga?"]
    : [`${ctaBase} below — Part 2 drops tomorrow 👇`, "Follow for daily videos like this ❤️", "Share this with someone who needs to see it", "Save this for later — you'll rewatch it", "Tell me in the comments: what would you do?"];
  const tones: Record<string, string> = {
    Funny: "😂", Emotional: "🥹", Suspenseful: "😨", Inspirational: "🔥",
    Storytelling: "✨", Educational: "📌", Premium: "💎", Casual: "🙌",
    Professional: "✅", "Sales-focused": "🚀",
  };
  const emoji = tones[input.tone] ?? "✨";
  const desc = input.description.trim();
  const captions = hooks.map((h, i) =>
    `${h} ${emoji}${desc && i % 3 === 0 ? `\n${desc}` : ""}\n${ctas[i % ctas.length]}`);
  void rand;
  return {
    captions, hooks, ctas,
    short: `${hooks[0]} ${emoji}`,
    long: `${hooks[1]}\n\n${desc || `Some moments stay with you. ${cap(topic)} is one of them — watch till the very end and tell us what you felt.`}\n\n${ctas[0]}`,
    seo: `${cap(topic)} | ${input.platform} ${input.tone} video for ${input.audience || "everyone"} — watch the full story, ending explained in comments. ${desc}`,
  };
}

// --- Hashtags ----------------------------------------------------------------
export interface HashtagInput {
  platform: string; niche: string; topic: string; audience: string;
  country: string; language: string;
}
export interface HashtagPack {
  broad: string[]; nicheTags: string[]; longTail: string[]; community: string[];
  keywords: string[]; all: string[];
}
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim().replace(/\s+/g, "");

export function generateHashtags(input: HashtagInput): HashtagPack {
  const p = nicheProfile(input.niche);
  const topicSlug = slug(input.topic) || slug(input.niche);
  const nicheSlug = slug(input.niche);
  const broad = ["viral", "trending", "reels", "explorepage", "fyp", "viralvideo"].map((t) => `#${t}`);
  const nicheTags = [...new Set([nicheSlug, ...p.tags])].map((t) => `#${t}`);
  const longTail = [
    `#${topicSlug}`, `#${topicSlug}tips`, `#${nicheSlug}forbeginners`,
    `#${nicheSlug}india`, `#daily${nicheSlug}`, `#${topicSlug}story`,
  ];
  const community = [`#${nicheSlug}community`, `#${nicheSlug}lovers`, "#creatorsindia", "#smallcreator", `#${slug(input.platform)}creator`];
  const keywords = [
    `${input.topic || input.niche} ${input.platform}`.trim(),
    `best ${input.niche.toLowerCase()} content`,
    `${input.niche.toLowerCase()} for ${input.audience || "beginners"}`,
    `${input.topic || input.niche} explained`,
    `viral ${input.niche.toLowerCase()} ideas`,
  ];
  const all = [...new Set([...nicheTags, ...longTail, ...community, ...broad])];
  return { broad, nicheTags, longTail, community, keywords, all };
}

// --- Script generator ---------------------------------------------------------
export interface ScriptInput {
  topic: string; platform: string; duration: number; audience: string;
  language: string; style: string; goal: string; seed?: number;
}
export function generateScript(input: ScriptInput): string {
  const topic = input.topic.trim() || "your topic";
  const d = input.duration;
  const rows: [string, string, string][] = d <= 60
    ? [
        ["0–3s", `HOOK: "${cap(topic)} — wait for the end."`, "Bold opening frame, big captions, subject close-up"],
        ["3–10s", "Setup: introduce the problem/curiosity in one line.", "Fast cut, establish setting"],
        [`10–${Math.max(15, d - 15)}s`, "Main beats: 3 quick escalating moments, one new detail each.", "Cut on action every 2–3s, zoom-ins on reactions"],
        [`${Math.max(15, d - 15)}–${d - 5}s`, "Payoff: the twist/result lands.", "Hold the reaction shot, music peak"],
        [`${d - 5}–${d}s`, `CTA: comment question + follow for Part 2.`, "End frame loops to opening"],
      ]
    : [
        ["0:00–0:30", `HOOK + promise: what ${topic} will teach/show.`, "Face to camera, chapters teased"],
        ["0:30–2:00", "Context: why this matters now.", "B-roll + screen examples"],
        ["2:00–6:00", "Main sections (3 chapters, examples each).", "Pattern interrupts every 60–90s"],
        ["6:00–8:00", "Deep dive / mistakes to avoid.", "Close-ups, on-screen checklist"],
        ["8:00–end", "Recap + CTA + next video tease.", "End screen, pinned comment"],
      ];
  return [
    `TITLE: ${cap(topic)} (${input.platform}, ${d <= 60 ? d + "s" : Math.round(d / 60) + " min"}, ${input.style})`,
    `Audience: ${input.audience || "general"} | Language: ${input.language} | Goal: ${input.goal}`,
    ``,
    ...rows.flatMap(([t, vo, vis]) => [`[${t}] VOICEOVER/DIALOGUE: ${vo}`, `      VISUAL: ${vis}`]),
    ``,
    `EDITING: captions burned in, cut silences, music under voice at -18dB, hook frame as cover.`,
    `CTA: one clear action only — comment, save, or follow.`,
  ].join("\n");
}

// --- Thumbnail / post concepts ------------------------------------------------
export interface ThumbInput {
  topic: string; platform: string; contentType: string; audience: string; style: string; seed?: number;
}
export function generateThumbnail(input: ThumbInput): Record<string, string> {
  const topic = input.topic.trim() || "your video";
  const rand = rng(hashSeed(JSON.stringify(input)) + (input.seed ?? 0) * 17);
  const palettes = [
    "Deep purple #8B5CF6 + electric blue #38BDF8 on near-black",
    "Warm amber + teal contrast, dark background",
    "Hot pink #EC4899 accents on charcoal with white text",
    "Golden-hour orange + deep blue shadows",
  ];
  const expressions = ["shocked, eyes wide, looking at the subject", "emotional, teary but hopeful", "curious, one eyebrow raised", "joyful surprise, mid-laugh"];
  const mainText = pick(rand, [
    cap(topic.split(" ").slice(0, 4).join(" ")).toUpperCase(),
    "WAIT FOR END!", "PART 1 😨", "NOBODY EXPECTED THIS", "3 SECONDS LEFT…",
  ]);
  return {
    concept: `One dominant subject from "${topic}", oversized in frame, one clear emotion, one curiosity gap. Nothing else competes for attention.`,
    mainText: `"${mainText}" — max 4 words, bold condensed font, thick outline, readable at phone size.`,
    background: `Simplified, slightly blurred version of the video's key setting with a dark vignette so the subject pops on ${input.platform}.`,
    composition: "Subject on right third, text on left, face/subject looking toward the text. Rule of thirds, generous negative space.",
    colors: pick(rand, palettes),
    lighting: "Strong rim light separating subject from background; face/subject is the brightest element.",
    expression: cap(pick(rand, expressions)) + ".",
    imagePrompt: `${input.style} ${input.contentType} cover image: ${topic}, single dominant subject, ${pick(rand, expressions)}, dramatic rim lighting, dark moody background with purple and blue glow, bold empty space on left for text, ultra detailed, ${input.platform === "Pinterest" ? "2:3 vertical" : input.platform === "YouTube" ? "16:9" : "9:16 vertical"} composition -- no text, no watermark`,
    note: "This is a concept + AI image prompt only. No image was generated (image generation is a Phase-2 optional module).",
  };
}

// --- Video analyzer (text-only, honest) ---------------------------------------
export interface AnalysisInput { url: string; title: string; transcript: string; description: string }
export function analyzeVideoText(input: AnalysisInput): Record<string, string | string[]> {
  const text = [input.title, input.transcript, input.description].filter(Boolean).join("\n");
  const words = text.split(/\s+/).filter(Boolean);
  const firstLine = (input.transcript || input.title || input.description).split(/[.\n]/)[0]?.trim() || "";
  const hasQuestion = /\?/.test(text);
  const ctaMatch = text.match(/(follow|subscribe|comment|share|save|part 2|link in bio|check)/gi);
  const emotionWords = text.match(/(love|scared|happy|sad|shock|amazing|wait|secret|never|always|free|money|viral)/gi) ?? [];
  return {
    honesty: "This analysis uses ONLY the title/transcript/description you provided. ViralForge cannot watch the video from a URL alone in demo mode.",
    mainTopic: input.title || words.slice(0, 12).join(" ") || "Not enough text provided — paste a transcript or description.",
    openingHook: firstLine ? `"${firstLine}" — ${firstLine.length < 60 ? "short and punchy, good for retention." : "long; consider a shorter, sharper first line."}` : "No hook text provided.",
    structure: words.length > 120 ? "Long-form structure detected from transcript length: hook → build → payoff. Check pacing at each third." : "Short-form structure: hook → escalation → payoff/loop (based on provided text length).",
    emotionalTriggers: emotionWords.length ? `Detected trigger words: ${[...new Set(emotionWords.map((w) => w.toLowerCase()))].join(", ")}.` : "No strong emotion words detected in the provided text — add curiosity or emotion words to the hook.",
    cta: ctaMatch ? `CTA signals found: ${[...new Set(ctaMatch.map((w) => w.toLowerCase()))].join(", ")}.` : "No clear CTA found in the provided text. Add one: comment question, follow, or Part 2 tease.",
    questionHook: hasQuestion ? "Uses a question — good for comments." : "No question found — ending with a question usually lifts comments.",
    replication: "Do NOT copy. Take the structure (hook type, pacing, payoff placement) and rebuild it with your own subject, setting and twist in Prompt Studio.",
    variations: [
      "Same structure, opposite emotion (scary → emotional, funny → suspenseful).",
      "POV version of the same moment.",
      "Part 1 cliffhanger version with the payoff withheld.",
      "Before/after transformation version.",
      "Your niche's version: swap the subject, keep the beat timing.",
    ],
  };
}

// --- Trend explorer (brainstorm, not live data) -------------------------------
export function exploreTrends(keyword: string, niche: string, platform: string, seed = 0) {
  const kw = keyword.trim() || niche;
  const rand = rng(hashSeed(kw + niche + platform) + seed * 13);
  const modifiers = ["for beginners", "in Hindi", "part 1", "explained", "mistakes", "challenge", "vs", "real story", "at home", "in 30 seconds", "2026", "secrets"];
  const expansions = pickN(rand, modifiers, 8).map((m) => `${kw} ${m}`);
  const p = nicheProfile(niche);
  const angles = pickN(rand, IDEA_ANGLES, 5).map((a) => a.make(pick(rand, p.subjects), pick(rand, p.twists)).title);
  return {
    expansions,
    relatedTopics: [...new Set([`${niche} storytelling`, `${kw} hooks`, `${platform} ${niche.toLowerCase()} format`, `${kw} captions`, `${niche} series ideas`])],
    angles,
    note: "AI brainstorm / keyword expansion only — NOT live trend data. Connect YouTube Data API or a permitted trends provider in Phase 2 for real data (labeled REAL DATA).",
  };
}

// --- Competitor report (from user-entered data only) --------------------------
export interface CompetitorLike { username: string; platform: string; niche: string; notes: string }
export interface CompetitorPostLike { title: string; views?: number; likes?: number; comments?: number }
export function competitorReport(c: CompetitorLike, posts: CompetitorPostLike[]): string {
  const withViews = posts.filter((p) => typeof p.views === "number");
  const top = [...withViews].sort((a, b) => (b.views ?? 0) - (a.views ?? 0))[0];
  const avg = withViews.length ? Math.round(withViews.reduce((s, p) => s + (p.views ?? 0), 0) / withViews.length) : null;
  const lines = [
    `COMPETITOR REPORT — ${c.username} (${c.platform}, ${c.niche})`,
    `Data source: manually entered by you (${posts.length} posts tracked). No metrics were invented or scraped.`,
    ``,
    top ? `Top tracked post: "${top.title}" — ${top.views?.toLocaleString()} views (your entered number).` : "No view numbers entered yet — add posts with metrics you observed to unlock comparisons.",
    avg !== null ? `Average views across tracked posts: ${avg.toLocaleString()}.` : "",
    c.notes ? `Your notes: ${c.notes}` : "",
    ``,
    `Patterns to test (hypotheses, verify against their actual posts):`,
    `- Hook style: note their first-2-seconds pattern on the top post and test your own version.`,
    `- Series format: Part 1/Part 2 cliffhangers usually drive follows in ${c.niche}.`,
    `- Posting rhythm: track dates for 2 weeks before concluding frequency.`,
    ``,
    `7-DAY ORIGINAL STRATEGY (same audience, your own content):`,
    ...["Day 1: Story-arc Part 1 with cliffhanger", "Day 2: POV version of a relatable moment", "Day 3: Mistake/myth educational post", "Day 4: Emotional payoff story", "Day 5: Part 2 of Day 1 (if comments ask)", "Day 6: Before/after or challenge format", "Day 7: Best-performing format repeated with a new subject"]
      .map((d) => `- ${d}`),
    ``,
    `Content gaps to explore: Hindi/Hinglish versions, beginner-friendly angles, and formats they don't use (carousel/Pin/thread versions of the same idea).`,
  ];
  return lines.filter(Boolean).join("\n");
}

// --- 7-day calendar plan --------------------------------------------------------
export function calendarPlan(niche: string, platform: string, seed = 0) {
  const ideas = generateIdeas(
    { niche, keyword: "", platform, language: "English", country: "India", format: "Reels", audience: "general", seed },
    7,
  );
  return ideas.map((idea, i) => ({
    title: idea.title,
    content: `Hook: ${idea.hook}\nStructure: ${idea.structure}`,
    platform,
    status: "Idea" as const,
    dayOffset: i,
  }));
}
