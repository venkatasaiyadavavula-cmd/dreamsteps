import { useSyncExternalStore } from 'react'

const KEY = 'dreamsteps:v1'

const initial = {
  profile: {
    onboarded: false,
    lang: 'en',
    ageGroup: null, // 'school' | 'youth' | 'adults'
    goalId: null,
    dailyMinutes: 15
  },
  courses: {},   // courseKey -> { done: [dayNumbers], quizBest: { day: pct } }
  skills: {},    // skillId -> { done: [sundayNumbers] }
  interests: [], // goalIds the user asked for
  games: { ladder: {}, memory: {} } // courseKey -> best level (1..5) / best moves
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj))
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      return {
        ...clone(initial),
        ...parsed,
        profile: { ...initial.profile, ...(parsed.profile || {}) }
      }
    }
  } catch (e) {
    /* ignore corrupt storage */
  }
  return clone(initial)
}

let state = load()
const listeners = new Set()

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch (e) {
    /* storage may be unavailable */
  }
}

function emit() {
  persist()
  listeners.forEach((l) => l())
}

export function setState(patch) {
  state = { ...state, ...patch }
  emit()
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getState() {
  return state
}

export function useStore() {
  return useSyncExternalStore(subscribe, getState)
}

export const actions = {
  setProfile(patch) {
    setState({ profile: { ...state.profile, ...patch } })
  },

  completeDay(courseKey, day, quizPct) {
    const course = state.courses[courseKey] || { done: [], quizBest: {} }
    const done = course.done.includes(day)
      ? course.done
      : [...course.done, day].sort((a, b) => a - b)
    const quizBest = { ...course.quizBest }
    quizBest[day] = Math.max(quizBest[day] || 0, quizPct)
    setState({
      courses: { ...state.courses, [courseKey]: { done, quizBest } }
    })
  },

  toggleSkillSunday(skillId, sunday) {
    const current = state.skills[skillId] || { done: [] }
    const done = current.done.includes(sunday)
      ? current.done.filter((n) => n !== sunday)
      : [...current.done, sunday].sort((a, b) => a - b)
    setState({ skills: { ...state.skills, [skillId]: { done } } })
  },

  addInterest(goalId) {
    if (state.interests.includes(goalId)) return
    setState({ interests: [...state.interests, goalId] })
  },

  recordLadder(courseKey, level) {
    if (!courseKey) return
    const ladder = { ...(state.games && state.games.ladder) }
    ladder[courseKey] = Math.max(ladder[courseKey] || 0, level)
    setState({ games: { ...(state.games || {}), ladder } })
  },

  recordMemory(courseKey, moves) {
    if (!courseKey) return
    const memory = { ...(state.games && state.games.memory) }
    const prev = memory[courseKey]
    memory[courseKey] = prev == null ? moves : Math.min(prev, moves)
    setState({ games: { ...(state.games || {}), memory } })
  },

  resetAll() {
    state = clone(initial)
    emit()
  }
}
