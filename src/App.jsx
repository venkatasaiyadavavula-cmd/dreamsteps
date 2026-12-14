import { useState, useEffect } from 'react'
import { useStore, actions } from './store.js'
import { t, greetKey } from './i18n.js'
import { getCourse, isCourseTranslated, getGoal } from './content.js'
import Header from './components/Header.jsx'
import Onboarding from './components/Onboarding.jsx'
import Home from './components/Home.jsx'
import Lesson from './components/Lesson.jsx'
import Progress from './components/Progress.jsx'
import Skills from './components/Skills.jsx'
import Games from './components/Games.jsx'
import GoalPicker from './components/GoalPicker.jsx'

export default function App() {
  const store = useStore()
  const { profile } = store
  const [view, setView] = useState({ name: 'home' })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view.name, view.day])

  if (!profile.onboarded) {
    return <Onboarding />
  }

  const course = getCourse(profile.goalId, profile.ageGroup, profile.lang)
  const translated =
    course && isCourseTranslated(profile.goalId, profile.ageGroup, profile.lang)

  const courseKey = course ? `${course.goal}/${course.ageGroup}/${course.language}` : null
  const progress = courseKey ? store.courses[courseKey] : null
  const doneDays = progress ? progress.done : []
  const goal = getGoal(profile.goalId)

  const go = (name, extra = {}) => setView({ name, ...extra })

  let screen = null
  if (view.name === 'lesson' && course && view.day) {
    screen = (
      <Lesson
        course={course}
        dayNumber={view.day}
        done={doneDays.includes(view.day)}
        onFinish={(pct) => {
          actions.completeDay(courseKey, view.day, pct)
        }}
        onExit={() => go('home')}
        onGoNext={() => {
          const next = view.day + 1
          const available = course.days.some((d) => d.day === next)
          if (available) go('lesson', { day: next })
          else go('home')
        }}
      />
    )
  } else if (view.name === 'progress') {
    screen = <Progress course={course} doneDays={doneDays} progress={progress} onBack={() => go('home')} />
  } else if (view.name === 'skills') {
    screen = <Skills onBack={() => go('home')} />
  } else if (view.name === 'games') {
    screen = <Games course={course} doneDays={doneDays} onBack={() => go('home')} />
  } else if (view.name === 'goals') {
    screen = <GoalPicker onBack={() => go('home')} />
  } else {
    screen = (
      <Home
        course={course}
        goal={goal}
        doneDays={doneDays}
        translated={translated}
        onStartDay={(day) => go('lesson', { day })}
        onProgress={() => go('progress')}
        onSkills={() => go('skills')}
        onGoals={() => go('goals')}
      />
    )
  }

  const hour = new Date().getHours()
  const greet = t(profile.lang, greetKey(hour))

  return (
    <div className="app">
      <Header current={view.name} onNavigate={go} greet={greet} />
      {!translated && profile.goalId && course && (
        <div className="banner">{t(profile.lang, 'home.courseBanner')}</div>
      )}
      <main className="main">{screen}</main>
      <footer className="footer">
        <span>
          DreamSteps · {t(profile.lang, 'brand.tagline')}
        </span>
      </footer>
    </div>
  )
}
