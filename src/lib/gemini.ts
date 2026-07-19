import { GoogleGenAI } from '@google/genai';
import type { Course, Question } from '../types';

export function hasApiKey(): boolean {
  return Boolean(process.env.GEMINI_API_KEY);
}

const COURSE_PROMPT = (topic: string) => `
You are a game designer building a story-driven learning quest. Create a complete,
accurate mini-course about: "${topic}".

Return ONLY valid JSON (no markdown fences) with exactly this shape:

{
  "title": "short course title",
  "emoji": "one emoji",
  "tagline": "one exciting sentence",
  "world": { "name": "fantasy world name themed to the topic", "heroRole": "the player's role", "narratorVoice": "narrator name" },
  "domains": [
    {
      "title": "major section name (like an exam domain)",
      "examWeight": "Domain N · rough importance",
      "storyIntro": "2 sentences of story setting up this domain",
      "bossName": "villain name",
      "bossIntro": "1-2 sentence boss taunt",
      "chapters": [
        {
          "title": "chapter name",
          "storyHook": "1-2 sentence story hook",
          "scenes": [
            {
              "narrative": "2-3 sentence story beat that frames the concept",
              "concept": {
                "tag": "kebab-case-tag",
                "title": "concept name",
                "explanation": "3-4 sentence accurate explanation",
                "eli10": "explain it like the player is 10, with a vivid analogy",
                "keyPoints": ["3-4 short key facts"]
              }
            }
          ],
          "questions": [ /* 4 questions, see formats below */ ]
        }
      ],
      "bossQuestions": [ /* 2-3 advanced questions, same formats */ ]
    }
  ]
}

Question formats (mix all four types across the course; each question needs
"difficulty" of "core" | "medium" | "advanced", a "conceptTag" matching a scene's
concept tag, an "explanation", and an "eli10" analogy; mark 1-2 tricky
misconception-traps per domain with "gotcha": true):

MCQ:      { "type": "mcq", "prompt": "...", "options": ["4 options"], "correctIndex": 0, ... }
Multi:    { "type": "multi", "prompt": "Which TWO ...", "options": ["4 options"], "correctIndices": [0, 2], ... }
Matching: { "type": "matching", "prompt": "Match ...", "pairs": [{"left": "...", "right": "..."}, ... 4 pairs], ... }
Ordering: { "type": "ordering", "prompt": "Put in order ...", "items": ["items in CORRECT order"], ... }

Requirements:
- Exactly 3 domains, each with 2 chapters; each chapter has 2 scenes and 4 questions; each domain has 2-3 bossQuestions.
- Content must be factually accurate and genuinely educational for "${topic}".
- Mix difficulties: chapter questions mostly core/medium, boss questions advanced.
- Weave one consistent storyline through the whole course.
`;

export async function generateCourse(topic: string): Promise<Course> {
  if (!hasApiKey()) {
    throw new Error(
      'No Gemini API key configured. Add GEMINI_API_KEY to .env.local to unlock AI-generated courses — or play the built-in course.',
    );
  }
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: COURSE_PROMPT(topic),
    config: { responseMimeType: 'application/json', temperature: 0.8 },
  });
  const text = response.text;
  if (!text) throw new Error('The AI returned an empty response. Please try again.');

  let raw: unknown;
  try {
    raw = JSON.parse(text.replace(/^```(?:json)?/m, '').replace(/```\s*$/m, ''));
  } catch {
    throw new Error('The AI returned malformed course data. Please try again.');
  }
  return normalizeCourse(raw, topic);
}

/** Defensively validate + normalize AI output into a playable Course. */
function normalizeCourse(raw: unknown, topic: string): Course {
  const r = raw as Record<string, any>;
  if (!r || !Array.isArray(r.domains) || r.domains.length === 0) {
    throw new Error('The AI course was missing its domains. Please try again.');
  }
  const courseId = `gen-${topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}-${Date.now().toString(36)}`;

  const course: Course = {
    id: courseId,
    title: str(r.title, topic),
    emoji: str(r.emoji, '🎓'),
    tagline: str(r.tagline, `Master ${topic} through an epic quest.`),
    world: {
      name: str(r.world?.name, 'The Realm of Knowledge'),
      heroRole: str(r.world?.heroRole, 'Apprentice'),
      narratorVoice: str(r.world?.narratorVoice, 'The Guide'),
    },
    generated: true,
    domains: r.domains.map((d: any, di: number) => ({
      id: `${courseId}-d${di}`,
      title: str(d.title, `Part ${di + 1}`),
      examWeight: str(d.examWeight, `Domain ${di + 1}`),
      storyIntro: str(d.storyIntro, ''),
      bossName: str(d.bossName, 'The Final Trial'),
      bossIntro: str(d.bossIntro, 'Prove what you have learned.'),
      chapters: arr(d.chapters).map((c: any, ci: number) => ({
        id: `${courseId}-d${di}c${ci}`,
        title: str(c.title, `Chapter ${ci + 1}`),
        storyHook: str(c.storyHook, ''),
        scenes: arr(c.scenes)
          .filter((s: any) => s?.concept)
          .map((s: any) => ({
            narrative: str(s.narrative, ''),
            concept: {
              tag: str(s.concept.tag, `concept-${di}-${ci}`),
              title: str(s.concept.title, 'Concept'),
              explanation: str(s.concept.explanation, ''),
              eli10: str(s.concept.eli10, ''),
              keyPoints: arr(s.concept.keyPoints).map((k: any) => str(k, '')).filter(Boolean),
            },
          })),
        questions: arr(c.questions)
          .map((q: any, qi: number) => normalizeQuestion(q, `${courseId}-d${di}c${ci}q${qi}`))
          .filter((q): q is Question => q !== null),
      })),
      bossQuestions: arr(d.bossQuestions)
        .map((q: any, qi: number) => normalizeQuestion(q, `${courseId}-d${di}b${qi}`))
        .filter((q): q is Question => q !== null),
    })),
  };

  // A playable course needs at least one chapter with a scene and a question.
  const playable = course.domains.some(
    (d) => d.chapters.some((c) => c.scenes.length > 0 && c.questions.length > 0),
  );
  if (!playable) throw new Error('The AI course had no playable chapters. Please try again.');
  // Drop empty chapters/domains so the game never hits a dead end.
  course.domains = course.domains
    .map((d) => ({ ...d, chapters: d.chapters.filter((c) => c.scenes.length > 0 && c.questions.length > 0) }))
    .filter((d) => d.chapters.length > 0);
  return course;
}

function normalizeQuestion(q: any, id: string): Question | null {
  if (!q || typeof q.prompt !== 'string') return null;
  const base = {
    id,
    difficulty: (['core', 'medium', 'advanced'] as const).includes(q.difficulty) ? q.difficulty : 'medium',
    gotcha: q.gotcha === true,
    prompt: q.prompt,
    conceptTag: str(q.conceptTag, 'general'),
    explanation: str(q.explanation, ''),
    eli10: str(q.eli10, ''),
  };
  switch (q.type) {
    case 'mcq': {
      const options = arr(q.options).map((o: any) => str(o, '')).filter(Boolean);
      const idx = Number(q.correctIndex);
      if (options.length < 2 || !(idx >= 0 && idx < options.length)) return null;
      return { ...base, type: 'mcq', options, correctIndex: idx };
    }
    case 'multi': {
      const options = arr(q.options).map((o: any) => str(o, '')).filter(Boolean);
      const indices = arr(q.correctIndices)
        .map(Number)
        .filter((i: number) => Number.isInteger(i) && i >= 0 && i < options.length);
      if (options.length < 3 || indices.length < 1) return null;
      return { ...base, type: 'multi', options, correctIndices: [...new Set<number>(indices)] };
    }
    case 'matching': {
      const pairs = arr(q.pairs)
        .filter((p: any) => p && typeof p.left === 'string' && typeof p.right === 'string')
        .map((p: any) => ({ left: p.left, right: p.right }));
      if (pairs.length < 3) return null;
      return { ...base, type: 'matching', pairs };
    }
    case 'ordering': {
      const items = arr(q.items).map((i: any) => str(i, '')).filter(Boolean);
      if (items.length < 3) return null;
      return { ...base, type: 'ordering', items };
    }
    default:
      return null;
  }
}

function str(v: unknown, fallback: string): string {
  return typeof v === 'string' && v.trim() ? v : fallback;
}

function arr(v: unknown): any[] {
  return Array.isArray(v) ? v : [];
}
