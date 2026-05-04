import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Target, Plus, Trash2, Check, X, Sparkles, TrendingUp } from 'lucide-react'

function GoalItem({ goal, onToggle, onDelete }) {
  return (
    <div className={`flex items-start gap-3 p-4 rounded-xl border transition-all group
      ${goal.done
        ? 'border-you-yellow/20 bg-you-yellow/5'
        : 'border-you-gray bg-you-gray/20 hover:border-you-yellow/20'
      }`}
    >
      <button
        onClick={() => onToggle(goal.id)}
        className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all
          ${goal.done ? 'bg-you-yellow border-you-yellow' : 'border-you-gray hover:border-you-yellow'}`}
      >
        {goal.done && <Check size={10} className="text-you-black" />}
      </button>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium ${goal.done ? 'line-through text-gray-500' : 'text-gray-100'}`}>
          {goal.text}
        </p>
        {goal.note && (
          <p className="text-xs text-gray-500 mt-1">{goal.note}</p>
        )}
        {goal.dueDate && (
          <p className="text-xs text-you-blue mt-1">📅 {goal.dueDate}</p>
        )}
      </div>
      <button
        onClick={() => onDelete(goal.id)}
        className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/20 hover:text-red-400 text-gray-600 rounded-lg transition-all"
      >
        <Trash2 size={13} />
      </button>
    </div>
  )
}

function AddGoalModal({ type, onClose, onAdd }) {
  const [text, setText] = useState('')
  const [note, setNote] = useState('')
  const [dueDate, setDueDate] = useState('')

  const handleAdd = () => {
    if (!text.trim()) return
    onAdd({ id: Date.now().toString(), text: text.trim(), note: note.trim(), dueDate, done: false })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-you-darkgray border border-you-gray rounded-2xl p-6 w-full max-w-md animate-slide-up">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-white">
            {type === 'session' ? 'Session-Ziel hinzufügen' : 'Langfristiges Ziel hinzufügen'}
          </h3>
          <button onClick={onClose} className="p-1.5 hover:bg-you-gray rounded-lg">
            <X size={16} />
          </button>
        </div>
        <div className="space-y-4">
          <input
            type="text"
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Beschreibe dein Ziel..."
            className="input"
            autoFocus
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
          />
          <input
            type="text"
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="Notiz (optional)"
            className="input"
          />
          <div>
            <label className="block text-xs text-gray-400 mb-1">Zieldatum (optional)</label>
            <input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className="input"
            />
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="btn-secondary flex-1">Abbrechen</button>
          <button
            onClick={handleAdd}
            disabled={!text.trim()}
            className={`flex-1 font-bold px-4 py-2.5 rounded-xl transition-all
              ${text.trim() ? 'gradient-blue-pink text-white' : 'bg-you-gray text-gray-500 cursor-not-allowed'}`}
          >
            Ziel speichern
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Goals() {
  const { goals, setGoals } = useApp()
  const [tab, setTab] = useState('longTerm')
  const [showModal, setShowModal] = useState(false)

  const sessionGoals = goals.session || []
  const longTermGoals = goals.longTerm || []

  const addGoal = (type, goal) => {
    setGoals({ ...goals, [type]: [...(goals[type] || []), goal] })
  }

  const toggleGoal = (type, id) => {
    setGoals({
      ...goals,
      [type]: goals[type].map(g => g.id === id ? { ...g, done: !g.done } : g)
    })
  }

  const deleteGoal = (type, id) => {
    setGoals({ ...goals, [type]: goals[type].filter(g => g.id !== id) })
  }

  const activeList = tab === 'session' ? sessionGoals : longTermGoals
  const donePct = activeList.length
    ? Math.round(activeList.filter(g => g.done).length / activeList.length * 100)
    : 0

  return (
    <div className="p-4 lg:p-8 max-w-3xl mx-auto animate-fade-in">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center gap-3">
            <Target size={28} className="text-you-blue" />
            Meine Ziele
          </h1>
          <p className="text-gray-400 mt-1">Formuliere klar, was du erreichen willst.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={16} />
          Ziel
        </button>
      </div>

      {/* Overview stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="card">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles size={14} className="text-you-yellow" />
            <span className="text-xs text-gray-400">Session-Ziele</span>
          </div>
          <div className="text-2xl font-black text-white">
            {sessionGoals.filter(g => g.done).length}/{sessionGoals.length}
          </div>
          <div className="w-full bg-you-black rounded-full h-1 mt-2">
            <div
              className="h-1 rounded-full bg-you-yellow"
              style={{ width: sessionGoals.length ? `${sessionGoals.filter(g => g.done).length / sessionGoals.length * 100}%` : '0%' }}
            />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp size={14} className="text-you-blue" />
            <span className="text-xs text-gray-400">Langfristige Ziele</span>
          </div>
          <div className="text-2xl font-black text-white">
            {longTermGoals.filter(g => g.done).length}/{longTermGoals.length}
          </div>
          <div className="w-full bg-you-black rounded-full h-1 mt-2">
            <div
              className="h-1 rounded-full bg-you-blue"
              style={{ width: longTermGoals.length ? `${longTermGoals.filter(g => g.done).length / longTermGoals.length * 100}%` : '0%' }}
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setTab('longTerm')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border
            ${tab === 'longTerm' ? 'bg-you-blue/15 border-you-blue text-you-blue' : 'border-you-gray text-gray-400 hover:border-you-gray/80'}`}
        >
          🎯 Langfristige Ziele
        </button>
        <button
          onClick={() => setTab('session')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border
            ${tab === 'session' ? 'bg-you-yellow/15 border-you-yellow text-you-yellow' : 'border-you-gray text-gray-400 hover:border-you-gray/80'}`}
        >
          ✨ Session-Ziele
        </button>
      </div>

      {/* Goal list */}
      {activeList.length === 0 ? (
        <div className="card text-center py-10 border-dashed border-you-blue/20">
          <Target size={36} className="text-you-blue/30 mx-auto mb-3" />
          <p className="text-gray-400 text-sm mb-4">
            {tab === 'session'
              ? 'Noch keine Session-Ziele. Was möchtest du in dieser Coaching-Phase erreichen?'
              : 'Noch keine langfristigen Ziele. Wo siehst du dich in einem Jahr?'
            }
          </p>
          <button onClick={() => setShowModal(true)} className="btn-primary text-sm">
            Erstes Ziel hinzufügen
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {[...activeList]
            .sort((a, b) => (a.done ? 1 : 0) - (b.done ? 1 : 0))
            .map(goal => (
              <GoalItem
                key={goal.id}
                goal={goal}
                onToggle={(id) => toggleGoal(tab, id)}
                onDelete={(id) => deleteGoal(tab, id)}
              />
            ))}
        </div>
      )}

      {showModal && (
        <AddGoalModal
          type={tab}
          onClose={() => setShowModal(false)}
          onAdd={(goal) => { addGoal(tab, goal); setShowModal(false) }}
        />
      )}
    </div>
  )
}
