import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

const defaultProfile = {
  name: '',
  focusArea: '',
  coachingStart: '',
  bigWhy: '',
  onboardingDone: false,
}

const defaultHabits = []
const defaultGoals = { session: [], longTerm: [] }
const defaultWeeklyPlan = {}
const defaultCoachingNotes = []
const defaultVisionBoard = []

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function AppProvider({ children }) {
  const [profile, setProfileRaw] = useState(() => load('you_profile', defaultProfile))
  const [habits, setHabitsRaw] = useState(() => load('you_habits', defaultHabits))
  const [goals, setGoalsRaw] = useState(() => load('you_goals', defaultGoals))
  const [weeklyPlan, setWeeklyPlanRaw] = useState(() => load('you_weekly', defaultWeeklyPlan))
  const [coachingNotes, setCoachingNotesRaw] = useState(() => load('you_notes', defaultCoachingNotes))
  const [visionBoard, setVisionBoardRaw] = useState(() => load('you_vision', defaultVisionBoard))

  const setProfile = (val) => { setProfileRaw(val); save('you_profile', val) }
  const setHabits = (val) => { setHabitsRaw(val); save('you_habits', val) }
  const setGoals = (val) => { setGoalsRaw(val); save('you_goals', val) }
  const setWeeklyPlan = (val) => { setWeeklyPlanRaw(val); save('you_weekly', val) }
  const setCoachingNotes = (val) => { setCoachingNotesRaw(val); save('you_notes', val) }
  const setVisionBoard = (val) => { setVisionBoardRaw(val); save('you_vision', val) }

  // Streak logic: mark a habit done for today
  const markHabitDone = (habitId) => {
    const today = new Date().toISOString().split('T')[0]
    setHabits(habits.map(h => {
      if (h.id !== habitId) return h
      const completedDates = h.completedDates || []
      if (completedDates.includes(today)) {
        // Unmark
        return { ...h, completedDates: completedDates.filter(d => d !== today) }
      }
      return { ...h, completedDates: [...completedDates, today] }
    }))
  }

  const getStreak = (habit) => {
    const dates = [...(habit.completedDates || [])].sort().reverse()
    if (dates.length === 0) return 0
    let streak = 0
    let check = new Date()
    for (let i = 0; i < 365; i++) {
      const dateStr = check.toISOString().split('T')[0]
      if (dates.includes(dateStr)) {
        streak++
        check.setDate(check.getDate() - 1)
      } else if (i === 0) {
        // Today not done yet — check from yesterday
        check.setDate(check.getDate() - 1)
      } else {
        break
      }
    }
    return streak
  }

  const isDoneToday = (habit) => {
    const today = new Date().toISOString().split('T')[0]
    return (habit.completedDates || []).includes(today)
  }

  return (
    <AppContext.Provider value={{
      profile, setProfile,
      habits, setHabits, markHabitDone, getStreak, isDoneToday,
      goals, setGoals,
      weeklyPlan, setWeeklyPlan,
      coachingNotes, setCoachingNotes,
      visionBoard, setVisionBoard,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
