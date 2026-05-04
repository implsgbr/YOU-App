import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Flame, Target, CalendarDays, NotebookPen, Image, TrendingUp, Sparkles, ChevronRight } from 'lucide-react'
import { format, differenceInDays } from 'date-fns'
import { de } from 'date-fns/locale'

function StatCard({ icon: Icon, label, value, color, to, onClick }) {
  return (
    <button
      onClick={onClick}
      className="card-hover text-left w-full group"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
        <Icon size={20} className="text-white" />
      </div>
      <div className="text-2xl font-black text-white mb-1">{value}</div>
      <div className="text-sm text-gray-400 flex items-center gap-1">
        {label}
        <ChevronRight size={12} className="opacity-0 group-hover:opacity-60 transition-opacity ml-auto" />
      </div>
    </button>
  )
}

function QuoteCard({ text }) {
  const quotes = [
    "Du bist nicht das Produkt deiner Vergangenheit. Du bist der Architekt deiner Zukunft.",
    "Jeder Schritt zählt. Auch der kleinste.",
    "Wachstum beginnt genau dort, wo deine Komfortzone endet.",
    "Du bist genau richtig. Genau jetzt. Genau hier.",
    "Fortschritt, kein Perfektionismus.",
  ]
  const today = new Date().getDay()
  const quote = quotes[today % quotes.length]
  return (
    <div className="card border-l-4 border-you-yellow relative overflow-hidden">
      <div className="absolute top-0 right-0 text-6xl text-you-yellow/5 font-serif leading-none pr-4 pt-1">"</div>
      <Sparkles size={16} className="text-you-yellow mb-2" />
      <p className="text-gray-200 text-sm leading-relaxed italic">{quote}</p>
    </div>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const { profile, habits, goals, coachingNotes, isDoneToday, getStreak } = useApp()

  const doneTodayCount = habits.filter(isDoneToday).length
  const totalGoals = (goals.session?.length || 0) + (goals.longTerm?.length || 0)
  const completedGoals = [
    ...(goals.session || []),
    ...(goals.longTerm || [])
  ].filter(g => g.done).length

  const maxStreak = habits.reduce((max, h) => Math.max(max, getStreak(h)), 0)

  const coachingDays = profile.coachingStart
    ? differenceInDays(new Date(), new Date(profile.coachingStart))
    : 0

  const todayFormatted = format(new Date(), "EEEE, d. MMMM", { locale: de })

  return (
    <div className="p-4 lg:p-8 max-w-5xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <p className="text-gray-400 text-sm capitalize">{todayFormatted}</p>
        <h1 className="text-3xl font-black text-white mt-1">
          Hey {profile.name || 'du'} 👋
        </h1>
        {profile.focusArea && (
          <p className="text-gray-400 mt-1">
            Fokus: <span className="text-you-yellow">{profile.focusArea}</span>
          </p>
        )}
      </div>

      {/* Today's habit progress */}
      {habits.length > 0 && (
        <div className="card mb-6 gradient-black-gray border-you-yellow/20">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-bold text-white">Heute</h3>
              <p className="text-sm text-gray-400">
                {doneTodayCount === habits.length
                  ? '🎉 Alle Habits erledigt!'
                  : `${habits.length - doneTodayCount} Habits noch offen`}
              </p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-black text-you-yellow">{doneTodayCount}</span>
              <span className="text-gray-400 text-lg">/{habits.length}</span>
            </div>
          </div>
          <div className="w-full bg-you-black rounded-full h-2.5">
            <div
              className="h-2.5 rounded-full gradient-yellow-pink transition-all duration-700"
              style={{ width: habits.length ? `${(doneTodayCount / habits.length) * 100}%` : '0%' }}
            />
          </div>
          <button
            onClick={() => navigate('/habits')}
            className="mt-4 text-sm text-you-yellow hover:text-you-yellow2 font-medium flex items-center gap-1"
          >
            Habits öffnen <ChevronRight size={14} />
          </button>
        </div>
      )}

      {/* Quote */}
      <QuoteCard />

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <StatCard
          icon={Flame}
          label="Längster Streak"
          value={maxStreak > 0 ? `${maxStreak} 🔥` : '0'}
          color="bg-you-yellow"
          onClick={() => navigate('/habits')}
        />
        <StatCard
          icon={Target}
          label="Ziele gesetzt"
          value={`${completedGoals}/${totalGoals}`}
          color="bg-you-blue"
          onClick={() => navigate('/goals')}
        />
        <StatCard
          icon={NotebookPen}
          label="Notizen"
          value={coachingNotes.length}
          color="bg-you-pink"
          onClick={() => navigate('/notes')}
        />
        <StatCard
          icon={TrendingUp}
          label="Coaching-Tage"
          value={coachingDays}
          color="bg-gradient-to-br from-you-blue to-you-pink"
          onClick={() => navigate('/goals')}
        />
      </div>

      {/* Recent goals */}
      {goals.longTerm?.length > 0 && (
        <div className="mt-6 card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Target size={16} className="text-you-blue" />
              Langfristige Ziele
            </h3>
            <button
              onClick={() => navigate('/goals')}
              className="text-xs text-gray-400 hover:text-you-yellow flex items-center gap-1"
            >
              Alle <ChevronRight size={12} />
            </button>
          </div>
          <div className="space-y-2">
            {goals.longTerm.slice(0, 3).map(goal => (
              <div key={goal.id} className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${
                  goal.done ? 'bg-you-yellow border-you-yellow' : 'border-you-gray'
                }`}>
                  {goal.done && <span className="text-you-black text-xs flex items-center justify-center">✓</span>}
                </div>
                <span className={`text-sm ${goal.done ? 'line-through text-gray-500' : 'text-gray-200'}`}>
                  {goal.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Big Why reminder */}
      {profile.bigWhy && (
        <div className="mt-6 card border border-you-pink/20 bg-you-pink/5">
          <p className="text-xs text-you-pink font-semibold uppercase tracking-wider mb-2">Dein Warum</p>
          <p className="text-gray-300 text-sm leading-relaxed italic">"{profile.bigWhy}"</p>
        </div>
      )}

      {/* Empty state if no habits */}
      {habits.length === 0 && (
        <div className="mt-6 card text-center border-dashed border-you-yellow/30">
          <Flame size={32} className="text-you-yellow/40 mx-auto mb-3" />
          <p className="text-gray-400 text-sm mb-4">Noch keine Habits angelegt.</p>
          <button onClick={() => navigate('/habits')} className="btn-primary text-sm">
            Ersten Habit erstellen
          </button>
        </div>
      )}
    </div>
  )
}
