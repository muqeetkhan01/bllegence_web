export const palette = {
  brown: "#A76B3C",
  brownDark: "#99633A",
  tan: "#D1A372",
  cream: "#F8EFE8",
  soft: "#FFF9F3",
  ink: "#19162F",
  muted: "#969AA8",
};

export const moods = [
  { emoji: "😊", label: "Great", color: "#55B88A", score: 5 },
  { emoji: "🙂", label: "Good", color: "#8FCB72", score: 4 },
  { emoji: "😐", label: "Okay", color: "#F1C75B", score: 3 },
  { emoji: "😟", label: "Stressed", color: "#F29A68", score: 2 },
  { emoji: "😢", label: "Sad", color: "#78A9D6", score: 2 },
  { emoji: "😠", label: "Frustrated", color: "#E77770", score: 2 },
  { emoji: "😴", label: "Tired", color: "#B49B83", score: 2 },
  { emoji: "😰", label: "Anxious", color: "#72BFC0", score: 2 },
  { emoji: "😎", label: "Confident", color: "#C98A4A", score: 5 },
];

export const reasons = [
  "School",
  "Work",
  "Family",
  "Friends",
  "Health",
  "Sleep",
  "Exams",
  "Social media",
  "Personal goals",
  "Other",
];

export const reflectionPrompts = [
  "What made today better?",
  "What’s one challenge you’re facing?",
  "What’s one thing you’re proud of today?",
  "What’s one thing you’d like to improve tomorrow?",
];

const ENTRIES_KEY = "bllegance-wellbeing-entries";
const EXCELLENCE_KEY = "bllegance-excellence-items";

const dayKey = (date) => {
  const value = new Date(date);
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}`;
};

function seedEntries() {
  const now = new Date();
  const moodIndexes = [1, 0, 3, 1, 8, 0];
  const seedReasons = ["School", "Friends", "Exams", "Sleep", "Personal goals", "Family"];
  const energy = [6, 8, 4, 6, 9, 8];
  const confidence = [7, 8, 5, 7, 9, 8];

  return moodIndexes.map((moodIndex, index) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (6 - index));
    return {
      date: date.toISOString(),
      mood: moods[moodIndex],
      reason: seedReasons[index],
      energy: energy[index],
      confidence: confidence[index],
      reflectionPrompt: reflectionPrompts[index % reflectionPrompts.length],
      reflection: "",
      gratitude: [],
    };
  });
}

export function readEntries() {
  if (typeof window === "undefined") return seedEntries();
  const stored = window.localStorage.getItem(ENTRIES_KEY);
  if (!stored) return seedEntries();
  try {
    return JSON.parse(stored);
  } catch {
    return seedEntries();
  }
}

export function saveCheckIn(entry) {
  if (typeof window === "undefined") return;
  const entries = readEntries().filter((item) => dayKey(item.date) !== dayKey(entry.date));
  entries.push(entry);
  entries.sort((a, b) => new Date(a.date) - new Date(b.date));
  window.localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
  window.dispatchEvent(new Event("bllegance-wellbeing-updated"));
}

export function todayEntry(entries = readEntries()) {
  const today = dayKey(new Date());
  return entries.find((entry) => dayKey(entry.date) === today) ?? null;
}

export function recentEntries(entries, days = 7) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - (days - 1));
  return entries.filter((entry) => new Date(entry.date) >= start);
}

export function feedbackFor(entry) {
  const opening =
    entry.mood.label === "Confident"
      ? "You’re feeling confident today—use that momentum."
      : entry.mood.score >= 4
        ? `It’s good to hear that you’re feeling ${entry.mood.label.toLowerCase()} today.`
        : `Thank you for checking in. Feeling ${entry.mood.label.toLowerCase()} can be difficult.`;

  const suggestions = {
    Exams: "Try one topic at a time, then take a short break and three slow breaths before continuing.",
    School: "Choose one small priority you can finish first, and give it ten distraction-free minutes.",
    Work: "Choose one small priority you can finish first, and give it ten distraction-free minutes.",
    Sleep: "Keep today gentle where you can, hydrate, and protect a calm wind-down routine tonight.",
    Family: "Pause before responding and consider sharing how you feel with someone you trust.",
    Friends: "Pause before responding and consider sharing how you feel with someone you trust.",
    "Personal goals": "Turn that energy into one small action toward your goal while it feels achievable.",
  };

  const fallback =
    entry.energy <= 4
      ? "A short screen-free pause, some water, or gentle movement may help you reset."
      : "Notice what you need most, then choose one kind and practical next step.";

  return `${opening} ${suggestions[entry.reason] ?? fallback}`;
}

export function growthScores(entries) {
  const week = recentEntries(entries);
  const average = (field, fallback) =>
    week.length
      ? week.reduce((total, entry) => total + Number(entry[field]), 0) / week.length
      : fallback;
  const mood = week.length
    ? (week.reduce((total, entry) => total + entry.mood.score, 0) / week.length) * 20
    : 76;

  return {
    Mood: Math.round(mood),
    Confidence: Math.round(average("confidence", 7.2) * 10),
    Energy: Math.round(average("energy", 7) * 10),
    Communication: 74,
    "Emotional Intelligence": 81,
    Kindness: 86,
    Leadership: 68,
    Resilience: 77,
  };
}

export function readExcellenceItems() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(EXCELLENCE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function writeExcellenceItems(items) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(EXCELLENCE_KEY, JSON.stringify(items));
}

export const excellenceCategories = [
  {
    id: "cognitive",
    title: "Cognitive Performance",
    subtitle: "Attention, learning, and reflection",
    emoji: "🧠",
    items: [
      "Started the day without immediately checking social media",
      "Completed 10 minutes of intentional reading",
      "Learned one new concept",
      "Completed one mentally challenging activity",
      "Took one screen-free break",
      "Protected my attention during focused work",
      "Practiced mindfulness",
      "Wrote one valuable insight",
      "Reflected on today’s biggest lesson",
    ],
  },
  {
    id: "emotional",
    title: "Emotional Mastery",
    subtitle: "Respond with awareness and care",
    emoji: "♥",
    items: [
      "Paused before responding during a stressful moment",
      "Took three slow breaths before an important conversation",
      "Named my emotion before acting",
      "Practiced active listening",
      "Expressed appreciation",
      "Reframed one negative thought",
      "Let go of one unnecessary worry",
      "Reflected instead of reacting",
      "Finished the day with gratitude",
    ],
  },
  {
    id: "physical",
    title: "Physical Performance",
    subtitle: "Energy, movement, and recovery",
    emoji: "🏃",
    items: [
      "Met my hydration goal",
      "Moved my body intentionally",
      "Ate meals that fueled energy",
      "Improved posture",
      "Took movement breaks",
      "Prioritized recovery",
      "Limited processed foods",
      "Spent time outdoors",
      "Protected tonight’s sleep",
    ],
  },
  {
    id: "presence",
    title: "Executive Presence",
    subtitle: "How you carry and represent yourself",
    emoji: "✦",
    items: [
      "Completed my personal care routine",
      "Dressed appropriately",
      "Maintained confident posture",
      "Maintained open body language",
      "Made eye contact",
      "Smiled intentionally",
      "Organized my workspace",
      "Left every environment better than I found it",
      "Represented myself professionally",
    ],
  },
  {
    id: "learning",
    title: "Lifelong Learning",
    subtitle: "Stay curious and keep stretching",
    emoji: "📖",
    items: [
      "Read for 15 minutes",
      "Reviewed previous learning",
      "Learned one new idea",
      "Asked one meaningful question",
      "Shared knowledge",
      "Worked on one personal skill",
      "Stepped outside my comfort zone",
      "Captured one valuable idea",
    ],
  },
  {
    id: "execution",
    title: "Execution & Discipline",
    subtitle: "Focus on what matters and follow through",
    emoji: "✓",
    items: [
      "Identified today’s top 3 priorities",
      "Completed the hardest task first",
      "Protected uninterrupted focus time",
      "Finished what I started",
      "Reduced distractions",
      "Managed time intentionally",
      "Reviewed tomorrow’s priorities",
      "Ended organized",
      "Took one action toward a long-term goal",
    ],
  },
  {
    id: "social",
    title: "Social Intelligence & Etiquette",
    subtitle: "Help people feel respected and included",
    emoji: "🤝",
    items: [
      "Greeted people warmly",
      "Used someone’s name",
      "Listened without preparing my response",
      "Offered a sincere compliment",
      "Expressed appreciation",
      "Put my phone away during conversations",
      "Made someone feel included",
      "Practiced excellent table etiquette",
      "Followed professional digital etiquette",
      "Performed one act of kindness",
    ],
  },
  {
    id: "character",
    title: "Character",
    subtitle: "Live your values when it counts",
    emoji: "◆",
    items: [
      "Chose honesty",
      "Took responsibility",
      "Followed through on a commitment",
      "Demonstrated patience",
      "Practiced humility",
      "Stayed true to my values",
      "Did something difficult",
      "Showed courage",
      "Improved one habit",
    ],
  },
  {
    id: "peace",
    title: "Purpose & Inner Peace",
    subtitle: "Quiet, meaning, and connection",
    emoji: "🌱",
    items: [
      "Reflected quietly",
      "Practiced gratitude",
      "Connected with my beliefs",
      "Helped someone",
      "Forgave a mistake",
      "Connected with nature",
      "Reduced mental noise",
      "Remembered my purpose",
      "Ended the day peacefully",
    ],
  },
  {
    id: "financial",
    title: "Financial Awareness",
    subtitle: "Build thoughtful money habits",
    emoji: "◉",
    items: [
      "Reviewed spending",
      "Saved toward a goal",
      "Avoided an impulse purchase",
      "Learned one financial concept",
      "Took one action for future financial security",
    ],
  },
  {
    id: "digital",
    title: "Digital Discipline",
    subtitle: "Use technology with intention",
    emoji: "◫",
    items: [
      "Delayed social media after waking",
      "Stayed within screen-time goal",
      "Turned off unnecessary notifications",
      "Protected focused work time",
      "Ate one meal without my phone",
      "Avoided scrolling before bed",
      "Consumed growth-oriented content",
      "Disconnected intentionally",
    ],
  },
];
