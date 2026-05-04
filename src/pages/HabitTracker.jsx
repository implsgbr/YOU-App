import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Flame, Plus, Trash2, Check, X, Trophy, Star } from 'lucide-react'

const EMOJIS = ['🏃', '💪', '🧘', '📚', '💧', '🥗', '🛌', '✍️', '🎨', '🧠', '🌿', '☀️', '🎯', '💰', '🧹', '🙏']
const COLORS = [
  { name: 'Gelb', value: 'you-yellow' },
  { name: 'Pink', value: 'you-pink' },
  { name: 'Blau', value: 'you-blue' },
  { name: 'Grün', value: 'green-500' },
]

function HabitCard({ habit, onToggle, onDelete, streak, doneToday }) {
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return d.toISOString().split('T')[0]
  })

  return (
    <div className={`card-hover group transition-all duration-300 ${doneToday ? 'border-you-yellow/30 bg-you-yellow/5' : ''}`}>
      <div className="flex items-start gap-4">
        {/* Emoji + Done button */}
        <button
          onClick={() => onToggle(habit.id)}
          className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 transition-all duration-200 border-2
            ${doneToday
              ? 'bg-you-yellow/20 border-you-yellow scale-105'
              : 'bg-you-gray/50 border-you-gray hover:border-you-yellow/50'
            }`}
        >
          {doneToday ? <Check size={20} className="text-you-yellow" /> : habit.emoji}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-bold text-white truncate">{habit.name}</h3>
            {streak >= 3 && (
              <span className="flex items-center gap-1 text-xs bg-you-yellow/15 text-you-yellow px-2 py-0.5 rounded-full font-medium">
                <Flame size={10} className="streak-fire" />
                {streak}
              </span>
            )}
            {streak >= 7 && (
              <Trophy size={14} className="text-you-yellow" />
            )}
          </div>
          {habit.note && (
            <p className="text-xs text-gray-500 mb-2 truncate">{habit.note}</p>
          )}

          {/* 7-day dots */}
          <div className="flex gap-1">
            {last7.map((date, i) => {
              const done = (habit.completedDates || []).includes(date)
              const isToday = i === 6
              return (
                <div
                  key={date}
                  title={date}
                  className={`w-5 h-5 rounded-md transition-all ${
                    done
                      ? 'bg-you-yellow'
                      : isToday
                      ? 'bg-you-gray border border-you-yellow/30'
                      : 'bg-you-gray/40'
                  }`}
                />
              )
            })}
          </div>
        </div>

        {/* Delete */}
        <button
          onClick={() => onDelete(habit.id)}
          className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-500/20 hover:text-red-400 text-gray-600 transition-all"
        >
          <Trash2 size={14} />
        </button>
      </div>

      {doneToday && (
        <div className="mt-3 pt-3 border-t border-you-yellow/10 flex items-center gap-2">
          <Check size={12} className="text-you-yellow" />
          <span className="text-xs text-you-yellow/70">Heute erledigt ✓</span>
        </div>
      )}
    </div>
  )
}

function NewHabitModal({ onClose, onAdd }) {
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState('🎯')
  const [note, setNote] = useState('')

  const handleAdd = () => {
    if (!name.trim()) return
    onAdd({
      id: Date.now().toString(),
      name: name.trim(),
      emoji,
      note: note.trim(),
      completedDates: [],
      createdAt: new Date().toISOString(),
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-you-darkgray border border-you-gray rounded-2xl p-6 w-full max-w-md animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Neuer Habit</h2>
          <button onClick={onClose} className="p-2 hover:bg-you-gray rounded-lg transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Habit Name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="z.B. 30 Min. spazieren gehen"
              className="input"
              autoFocus
              onKeyDown={e => e.key === 'Enter' && handleAdd()}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Icon wählen</label>
            <div className="grid grid-cols-8 gap-2">
              {EMOJIS.map(e => (
                <button
                  key={e}
                  onClick={() => setEmoji(e)}
                  className={`w-9 h-9 rounded-lg text-xl flex items-center justify-center transition-all
                    ${emoji === e ? 'bg-you-yellow/20 border-2 border-you-yellow' : 'bg-you-gray/50 hover:bg-you-gray'}`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Notiz (optional)</label>
            <input
              type="text"
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Warum ist dieser Habit wichtig?"
              className="input"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="btn-secondary flex-1">Abbrechen</button>
          <button
            onClick={handleAdd}
            disabled={!name.trim()}
            className={`flex-1 font-bold px-6 py-3 rounded-xl transition-all duration-200
              ${name.trim() ? 'gradient-yellow-pink text-white hover:opacity-90' : 'bg-you-gray text-gray-500 cursor-not-allowed'}`}
          >
            Habit hinzufügen
          </button>
        </div>
      </div>
    </div>
  )
}

export default function HabitTracker() {
  const { habits, setHabits, markHabitDone, getStreak, isDoneToday } = useApp()
  const [showModal, setShowModal] = useState(false)

  const addHabit = (habit) => {
    setHabits([...habits, habit])
  }

  const deleteHabit = (id) => {
    setHabits(habits.filter(h => h.id !== id))
  }

  const doneTodayCount = habits.filter(isDoneToday).length
  const totalStreak = habits.reduce((sum, h) => sum + getStreak(h), 0)

  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center gap-3">
            <Flame size={28} className="text-you-yellow streak-fire" />
            Habits & Streaks
          </h1>
          <p className="text-gray-400 mt-1">Täglich dran bleiben – das macht den Unterschied.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={16} />
          Neuer Habit
        </button>
      </div>

      {/* Summary bar */}
      {habits.length > 0 && (
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="card text-center">
            <div className="text-2xl font-black text-you-yellow">{doneTodayCount}/{habits.length}</div>
            <div className="text-xs text-gray-400 mt-1">Heute erledigt</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-black text-you-pink">{totalStreak}</div>
            <div className="text-xs text-gray-400 mt-1">Gesamt-Streak</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-black text-you-blue">{habits.length}</div>
            <div className="text-xs text-gray-400 mt-1">Aktive Habits</div>
          </div>
        </div>
      )}

      {/* Habit list */}
      {habits.length === 0 ? (
        <div className="card text-center py-12 border-dashed border-you-yellow/20">
          <Flame size={48} className="text-you-yellow/30 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-white mb-2">Noch keine Habits</h3>
          <p className="text-gray-400 text-sm mb-6">
            Starte mit einem Habit, den du täglich machen möchtest.
          </p>
          <button onClick={() => setShowModal(true)} className="btn-primary">
            Ersten Habit erstellen
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Done habits at bottom */}
          {[...habits].sort((a, b) => {
            const aDone = isDoneToday(a) ? 1 : 0
            const bDone = isDoneToday(b) ? 1 : 0
            return aDone - bDone
          }).map(habit => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onToggle={markHabitDone}
              onDelete={deleteHabit}
              streak={getStreak(habit)}
              doneToday={isDoneToday(habit)}
            />
          ))}
        </div>
      )}

      {/* Achievements */}
      {habits.some(h => getStreak(h) >= 7) && (
        <div className="mt-8 card border-you-yellow/20 bg-you-yellow/5">
          <h3 className="font-bold text-you-yellow flex items-center gap-2 mb-3">
            <Trophy size={16} /> Erfolge
          </h3>
          <div className="flex flex-wrap gap-2">
            {habits.filter(h => getStreak(h) >= 7).map(h => (
              <div key={h.id} className="flex items-center gap-2 bg-you-yellow/10 border border-you-yellow/20 rounded-full px-3 py-1.5 text-sm">
                <span>{h.emoji}</span>
                <span className="text-you-yellow font-medium">{h.name}</span>
                <Flame size={12} className="text-you-yellow" />
                <span className="text-you-yellow/70">{getStreak(h)} Tage</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {showModal && (
        <NewHabitModal onClose={() => setShowModal(false)} onAdd={addHabit} />
      )}
    </div>
  )
}
