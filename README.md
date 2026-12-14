# DreamSteps 👣

> **Every dream starts with a step.**

DreamSteps is a personal growth platform that walks with kids, youth and adults
toward their goals — one small daily step at a time. Pick a dream (Police,
Doctor, Teacher, Engineer…), get a 365-day roadmap, and follow short daily
lessons with habits, activities and quizzes. Every Sunday, build one new skill.

## Live preview

Run the dev server:

```bash
npm install
npm run dev
```

Then open the printed URL (default `http://localhost:5173`).

Production build:

```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build
```

## What is inside

| Area | Status |
| --- | --- |
| Onboarding (language → age group → goal → daily time) | ✅ |
| English + Telugu + Hindi UI, language selector in top bar | ✅ |
| 16 goals in the catalog (every ambition has a path) | ✅ |
| Police course — School (**EN Day 1–365 🎓 COMPLETE! TE Day 1–245 (67%, Stage 4), HI Day 1–15 started**) | ✅ |
| Police course — Youth (Day 1–6, EN + TE) | ✅ |
| Police course — Adults (Day 1–6, EN + TE) | ✅ |
| Doctor course — School (Day 1–3, EN + TE) | ✅ |
| Teacher course — School (Day 1–3, EN + TE) | ✅ |
| Engineer course — School (Day 1–3, EN + TE) | ✅ |
| Army course — School (Day 1–3, EN + TE) | ✅ |
| Nurse course — School (Day 1–3, EN + TE) | ✅ |
| Daily lesson flow: habit → thought → lesson → activity → quiz | ✅ |
| **Games: Knowledge Ladder** (climb 5 levels with your own quiz questions) | ✅ |
| **Games: Memory Match** (flip & match words with meanings) | ✅ |
| Sunday Skills (Communication + First-Aid — 5 Sundays each, EN + TE) | ✅ |
| Progress map, badges, encouraging (no-guilt) messaging | ✅ |
| Translation fallback: missing days auto-fill from English (banner shown) | ✅ |
| Local progress saving (browser storage, no accounts) | ✅ |
| Remaining days, goals and translations | 🚧 being added |

## Project structure

```
content/                     # All course content — plain JSON, no AI APIs
  goals.json                 # Goal catalog (16 goals, names in en/te/hi)
  courses/<goal>/<age>/<lang>.json
      e.g. courses/police/school/en.json
  skills/<skill>/<lang>.json
src/
  App.jsx                    # Screen router + shell
  i18n.js                    # UI translations (en, te, hi)
  store.js                   # State + localStorage persistence
  content.js                 # Loads content JSON at build time
  components/                # Onboarding, Home, Lesson, Progress, Skills, GoalPicker
  styles.css                 # Design system
```

- **Age groups:** `school` (classes 6–10), `youth` (16–25), `adults` (26+).
- **Languages:** `en`, `te`, `hi` for UI; course content falls back to English
  when a translation is missing (the app shows a small banner).

## Adding content

### A new day for an existing course

Open `content/courses/<goal>/<age>/<lang>.json` and append to `days`:

```json
{
  "day": 8,
  "stage": 1,
  "title": "…",
  "minutes": 12,
  "welcome": "…",
  "habit": { "text": "…", "minutes": 2 },
  "thought": "…",
  "movement": "…",
  "lesson": { "intro": "…", "points": ["…", "…"] },
  "activity": "…",
  "quiz": [
    { "q": "…", "options": ["…", "…"], "answer": 0, "why": "…" }
  ],
  "closing": "…"
}
```

`answer` is the 0-based index of the correct option. Keep lessons short
(10–15 minutes), age-appropriate, and encouraging.

### A new goal

1. Add it to `content/goals.json` (id, emoji, category, `names`, `blurbs`).
2. Create `content/courses/<goal>/<age>/<lang>.json` with `stages` + `days`.
3. Until a course exists, the app shows a friendly "coming soon" card — so the
   goal can be listed immediately.

## Safety notes (important)

- Lessons must avoid unverified quotes, guarantees of employment, and medical,
  legal or health advice. Eligibility rules change — always point learners to
  **official recruitment notifications**.
- Children's progress stays on their own device; there are no accounts and no
  data collection.
- Certificates/badges (when added) recognise course completion only — never
  government or professional qualifications.

## Roadmap

1. **Phase 1:** working web app + pilot content ✅
2. **Phase 2 (current):** expand courses toward 365 days, add more goals ✅ in progress
   - done: Police School EN Day 1–365 COMPLETE + TE Day 1–245 (Stage 4), HI Day 1–15 started,
     Army + Nurse courses, games + Sunday skills, Youth/Adults Day 6
   - next: TE Stage 4 finish (246–270), Stage 5 TE (271–365), HI continue from Day 16,
     more goal courses, final Phase 2 QA
   - language strategy: English (main) + Telugu + Hindi — manual JSON files, no auto-translate widget
3. **Phase 3:** more languages (Tamil content, Bengali…), more games
4. **Phase 4:** pilot testing with students, parents and teachers
5. **Phase 5:** mobile app + growth
