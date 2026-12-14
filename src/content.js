// Loads all JSON content from /content at build time (no AI APIs, no network).

const files = import.meta.glob('/content/**/*.json', {
  eager: true,
  import: 'default'
})

const catalog = files['/content/goals.json'] || []

const courses = {}
const skills = {}

for (const [path, data] of Object.entries(files)) {
  if (path === '/content/goals.json') continue

  const courseMatch = path.match(/^\/content\/courses\/([^/]+)\/([^/]+)\/([^/]+)\.json$/)
  if (courseMatch) {
    const [, goal, age, lang] = courseMatch
    courses[`${goal}/${age}/${lang}`] = { ...data, goal, ageGroup: age, language: lang }
    continue
  }

  const skillMatch = path.match(/^\/content\/skills\/([^/]+)\/([^/]+)\.json$/)
  if (skillMatch) {
    const [, skillId, lang] = skillMatch
    skills[`${skillId}/${lang}`] = { ...data, id: skillId, language: lang }
  }
}

export const goals = catalog

export function getGoal(goalId) {
  return catalog.find((g) => g.id === goalId) || null
}

export function getCourse(goalId, ageGroup, lang) {
  if (!goalId || !ageGroup) return null
  const localized = courses[`${goalId}/${ageGroup}/${lang}`]
  const base = courses[`${goalId}/${ageGroup}/en`]
  if (!localized) return base || null
  if (!base || lang === 'en') return localized

  // Merge: keep localized structure, fill days that are not yet translated
  // from the English base so learners never hit a dead end.
  const localizedDayNumbers = new Set(localized.days.map((d) => d.day))
  const missingDays = base.days.filter((d) => !localizedDayNumbers.has(d.day))
  const untranslated = missingDays.map((d) => d.day)
  return {
    ...localized,
    stages: localized.stages && localized.stages.length ? localized.stages : base.stages,
    days: [...localized.days, ...missingDays],
    untranslatedDays: untranslated
  }
}

export function isCourseTranslated(goalId, ageGroup, lang) {
  const localized = courses[`${goalId}/${ageGroup}/${lang}`]
  const base = courses[`${goalId}/${ageGroup}/en`]
  if (!localized) return Boolean(base) && lang === 'en' ? true : Boolean(base) && lang === 'en'
  if (!base || lang === 'en') return true
  return localized.days.length >= base.days.length
}

export function hasAnyCourse(goalId) {
  return Object.keys(courses).some((k) => k.startsWith(`${goalId}/`))
}

export function availableGoalIds() {
  return [...new Set(Object.keys(courses).map((k) => k.split('/')[0]))]
}

export function listSkills(lang) {
  const seen = new Set()
  const out = []
  for (const [key, data] of Object.entries(skills)) {
    const id = data.id
    if (seen.has(id)) continue
    seen.add(id)
    const chosen = skills[`${id}/${lang}`] || skills[`${id}/en`]
    if (chosen) out.push(chosen)
  }
  return out.sort((a, b) => (a.order || 0) - (b.order || 0))
}

export function stageForDay(course, day) {
  if (!course || !course.stages) return null
  const stages = course.stages
  for (let i = stages.length - 1; i >= 0; i--) {
    const range = String(stages[i].days || '')
    const m = range.match(/^(\d+)\s*[–-]\s*(\d+)$/)
    if (m) {
      const from = Number(m[1])
      const to = Number(m[2])
      if (day >= from && day <= to) return stages[i]
    }
  }
  return stages[0] || null
}

export function nextDayNumber(course, doneDays) {
  if (!course || !course.days || course.days.length === 0) return 1
  const maxAvailable = course.days.length
  for (let d = 1; d <= maxAvailable; d++) {
    if (!doneDays.includes(d)) return d
  }
  return maxAvailable
}
