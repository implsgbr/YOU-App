import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { CalendarDays, Plus, Trash2, Check, X } from 'lucide-react'
import { format, startOfWeek, addDays } from 'date-fns'
import { de } from 'date-fns/locale'

const DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']
const DAY_NAMES = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag']

const CATEGORIES = [
  { id: 'coaching', label: 'Coaching', color: 'you-yellow' },
  { id: 'health',   label: 'Gesundheit', color: 'green-500' },
  { id: 'work',     label: 'Arbeit', color: 'you-blue' },
  { id: 'personal', label: 'Persönlich', color: 'you-pink' },
  { id: 'social',   label: 'Soziales', color: 'purple-400' },
]

function getCategoryColor(catId) {
  return CATEGORIES.find(c => c.id === catId)?.color || 'you-gray'
}

function TaskItem({ task, onToggle, onDelete }) {
  const color = getCategoryColor(task.category)
  return (
    <div className={`flex items-center gap-2 p-2 rounded-lg group hover:bg-you-gray/30 transition-all ${task.done ? 'opacity-60' : ''}`}>
      <button
        onClick={() => onToggle(task.id)}
        className={`w-5 h-5 rounded-md border flex-shrink-0 flex items-center justify-center transition-all
          ${task.done ? `bg-${color} border-${color}` : `border-you-gray hover:border-${color}`}`}
      >
        {task.done && <Check size={10} className="text-white" />}
      </button>
      <span className={`flex-1 text-sm ${task.done ? 'line-through text-gray-500' : 'text-gray-200'}`}>
        {task.text}
      </span>
      {task.time && (
        <span className="text-xs text-gray-500">{task.time}</span>
      )}
      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 text-gray-600 transition-all"
      >
        <Trash2 size={12} />
      </button>
    </div>
  )
}

function AddTaskModal({ day, onClose, onAdd }) {
  const [text, setText] = useState('')
  const [time, setTime] = useState('')
  const [category, setCategory] = useState('personal')

  const handleAdd = () => {
    if (!text.trim()) return
    onAdd({
      id: Date.now().toString(),
      text: text.trim(),
      time,
      category,
      done: false,
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-you-darkgray border border-you-gray rounded-2xl p-6 w-full max-w-md animate-slide-up">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-white">Aufgabe für {DAY_NAMES[day]}</h3>
          <button onClick={onClose} className="p-1.5 hover:bg-you-gray rounded-lg">
            <X size={16} />
          </button>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Was möchtest du tun?"
            className="input"
            autoFocus
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
          />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Uhrzeit (optional)</label>
              <input
                type="time"
                value={time}
                onChange={e => setTime(e.target.value)}
                className="input text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Kategorie</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="input text-sm"
              >
                {CATEGORIES.map(c => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-4">
          <button onClick={onClose} className="btn-secondary flex-1">Abbrechen</button>
          <button
            onClick={handleAdd}
            disabled={!text.trim()}
            className={`flex-1 font-bold px-4 py-2.5 rounded-xl transition-all
              ${text.trim() ? 'gradient-yellow-pink text-white' : 'bg-you-gray text-gray-500 cursor-not-allowed'}`}
          >
            Hinzufügen
          </button>
        </div>
      </div>
    </div>
  )
}

export default function WeeklyPlan() {
  const { weeklyPlan, setWeeklyPlan } = useApp()
  const [activeDay, setActiveDay] = useState(new Date().getDay() === 0 ? 6 : new Date().getDay() - 1)
  const [addingFor, setAddingFor] = useState(null)

  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 })

  const getDayTasks = (dayIdx) => weeklyPlan[dayIdx] || []

  const addTask = (dayIdx, task) => {
    setWeeklyPlan({ ...weeklyPlan, [dayIdx]: [...getDayTasks(dayIdx), task] })
  }

  const toggleTask = (dayIdx, taskId) => {
    const tasks = getDayTasks(dayIdx).map(t =>
      t.id === taskId ? { ...t, done: !t.done } : t
    )
    setWeeklyPlan({ ...weeklyPlan, [dayIdx]: tasks })
  }

  const deleteTask = (dayIdx, taskId) => {
    setWeeklyPlan({ ...weeklyPlan, [dayIdx]: getDayTasks(dayIdx).filter(t => t.id !== taskId) })
  }

  const todayIdx = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1

  return (
    <div className="p-4 lg:p-8 max-w-5xl mx-auto animate-fade-in">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-white flex items-center gap-3">
          <CalendarDays size={28} className="text-you-blue" />
          Wochenplan
        </h1>
        <p className="text-gray-400 mt-1">
          KW {format(weekStart, 'w')} · {format(weekStart, 'd. MMM', { locale: de })} – {format(addDays(weekStart, 6), 'd. MMM yyyy', { locale: de })}
        </p>
      </div>

      {/* Day selector tabs */}
      <div className="flex gap-1.5 mb-6 overflow-x-auto pb-1">
        {DAYS.map((day, i) => {
          const tasks = getDayTasks(i)
          const done = tasks.filter(t => t.done).length
          const isToday = i === todayIdx
          return (
            <button
              key={day}
              onClick={() => setActiveDay(i)}
              className={`flex-shrink-0 flex flex-col items-center gap-1 px-4 py-3 rounded-xl transition-all duration-200 border min-w-[60px]
                ${activeDay === i
                  ? 'bg-you-yellow/15 border-you-yellow text-you-yellow'
                  : isToday
                  ? 'border-you-yellow/30 text-gray-300 hover:border-you-yellow/50'
                  : 'border-you-gray text-gray-500 hover:border-you-gray/80 hover:text-gray-300'
                }`}
            >
              <span className="text-xs font-medium">{day}</span>
              <span className={`text-lg font-black ${isToday && activeDay !== i ? 'text-you-yellow' : ''}`}>
                {format(addDays(weekStart, i), 'd')}
              </span>
              {tasks.length > 0 && (
                <span className="text-xs opacity-60">{done}/{tasks.length}</span>
              )}
            </button>
          )
        })}
      </div>

      {/* Active day content */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-bold text-white text-lg">{DAY_NAMES[activeDay]}</h2>
            <p className="text-xs text-gray-400">
              {format(addDays(weekStart, activeDay), 'd. MMMM', { locale: de })}
              {activeDay === todayIdx && <span className="ml-2 text-you-yellow">• Heute</span>}
            </p>
          </div>
          <button
            onClick={() => setAddingFor(activeDay)}
            className="flex items-center gap-2 text-sm bg-you-yellow/10 text-you-yellow border border-you-yellow/20 px-3 py-2 rounded-xl hover:bg-you-yellow/20 transition-colors"
          >
            <Plus size={14} />
            Aufgabe
          </button>
        </div>

        {getDayTasks(activeDay).length === 0 ? (
          <div className="text-center py-8">
            <CalendarDays size={32} className="text-gray-600 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">Noch nichts geplant.</p>
          </div>
        ) : (
          <div className="space-y-1">
            {/* Group by time */}
            {[...getDayTasks(activeDay)]
              .sort((a, b) => (a.time || '99:99').localeCompare(b.time || '99:99'))
              .map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={(id) => toggleTask(activeDay, id)}
                  onDelete={(id) => deleteTask(activeDay, id)}
                />
              ))}
          </div>
        )}

        {/* Categories legend */}
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-you-gray">
          {CATEGORIES.map(c => (
            <span key={c.id} className="text-xs text-gray-500 flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full bg-${c.color} inline-block`} />
              {c.label}
            </span>
          ))}
        </div>
      </div>

      {/* Weekly overview (mini) */}
      <div className="mt-6 grid grid-cols-7 gap-2">
        {DAYS.map((day, i) => {
          const tasks = getDayTasks(i)
          const done = tasks.filter(t => t.done).length
          const pct = tasks.length ? done / tasks.length : 0
          return (
            <div key={day} className="flex flex-col items-center gap-1">
              <div className="text-xs text-gray-500">{day}</div>
              <div className="w-full h-16 bg-you-gray/30 rounded-lg relative overflow-hidden">
                <div
                  className="absolute bottom-0 w-full gradient-yellow-pink transition-all duration-500 rounded-lg"
                  style={{ height: `${pct * 100}%` }}
                />
              </div>
              <div className="text-xs text-gray-500">{tasks.length}</div>
            </div>
          )
        })}
      </div>

      {addingFor !== null && (
        <AddTaskModal
          day={addingFor}
          onClose={() => setAddingFor(null)}
          onAdd={(task) => { addTask(addingFor, task); setAddingFor(null) }}
        />
      )}
    </div>
  )
}
