import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Sparkles, ArrowRight, ArrowLeft, Check, Heart, Target, Rocket } from 'lucide-react'

const steps = [
  {
    id: 1,
    icon: Sparkles,
    title: 'Willkommen bei YOU!',
    subtitle: 'Deine persönliche Coaching-App',
    color: 'you-yellow',
  },
  {
    id: 2,
    icon: Heart,
    title: 'Erzähl mir von dir',
    subtitle: 'Diese Infos bleiben nur auf deinem Gerät',
    color: 'you-pink',
  },
  {
    id: 3,
    icon: Target,
    title: 'Dein Coaching-Fokus',
    subtitle: 'Was bringt dich hierher?',
    color: 'you-blue',
  },
  {
    id: 4,
    icon: Rocket,
    title: 'Dein großes Warum',
    subtitle: 'Was treibt dich an?',
    color: 'you-yellow',
  },
]

const focusOptions = [
  'Persönlichkeitsentwicklung',
  'Karriere & Business',
  'Gesundheit & Energie',
  'Beziehungen & Kommunikation',
  'Mindset & Resilienz',
  'Work-Life-Balance',
  'Finanzen & Freiheit',
  'Kreativität & Selbstausdruck',
]

export default function Onboarding() {
  const navigate = useNavigate()
  const { setProfile } = useApp()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    name: '',
    focusArea: '',
    coachingStart: new Date().toISOString().split('T')[0],
    bigWhy: '',
  })

  const current = steps[step]
  const Icon = current.icon
  const isLast = step === steps.length - 1

  const canContinue = () => {
    if (step === 1) return form.name.trim().length > 0
    if (step === 2) return form.focusArea.length > 0
    if (step === 3) return form.bigWhy.trim().length > 0
    return true
  }

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(s => s + 1)
    } else {
      setProfile({ ...form, onboardingDone: true })
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-you-black flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-you-yellow/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-you-pink/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-you-blue/3 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-lg relative animate-fade-in">
        {/* Step dots */}
        <div className="flex justify-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div
              key={s.id}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === step ? 'w-8 bg-you-yellow' :
                i < step   ? 'w-4 bg-you-yellow/40' :
                             'w-4 bg-you-gray'
              }`}
            />
          ))}
        </div>

        <div className="card animate-slide-up">
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`w-16 h-16 rounded-2xl gradient-yellow-pink flex items-center justify-center mx-auto mb-4`}>
              <Icon size={32} className="text-white" />
            </div>
            <h2 className="text-2xl font-black text-white mb-1">{current.title}</h2>
            <p className="text-gray-400 text-sm">{current.subtitle}</p>
          </div>

          {/* Step content */}
          <div className="space-y-4 mb-8">
            {step === 0 && (
              <div className="text-center space-y-4">
                <p className="text-gray-300 leading-relaxed">
                  Hier trackt du deine <span className="text-you-yellow font-semibold">Gewohnheiten</span>,
                  pflegst deinen <span className="text-you-pink font-semibold">Wochenplan</span>,
                  hältst deine <span className="text-you-blue font-semibold">Ziele</span> fest
                  und erschaffst dein ganz persönliches <span className="text-you-yellow font-semibold">Vision Board</span>.
                </p>
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {['🔥 Streaks', '🎯 Ziele', '✨ Vision'].map(tag => (
                    <div key={tag} className="bg-you-gray/50 rounded-xl p-3 text-center text-sm font-medium">
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Wie heißt du?
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Dein Vorname"
                    className="input"
                    autoFocus
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Coaching gestartet am
                  </label>
                  <input
                    type="date"
                    value={form.coachingStart}
                    onChange={e => setForm(f => ({ ...f, coachingStart: e.target.value }))}
                    className="input"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <p className="text-sm text-gray-400 mb-3">Wähle deinen Hauptfokus:</p>
                <div className="grid grid-cols-2 gap-2">
                  {focusOptions.map(opt => (
                    <button
                      key={opt}
                      onClick={() => setForm(f => ({ ...f, focusArea: opt }))}
                      className={`p-3 rounded-xl text-sm font-medium text-left transition-all duration-200 border
                        ${form.focusArea === opt
                          ? 'bg-you-yellow/15 border-you-yellow text-you-yellow'
                          : 'bg-you-gray/30 border-you-gray/50 text-gray-300 hover:border-you-yellow/40'
                        }`}
                    >
                      {form.focusArea === opt && <Check size={12} className="inline mr-1" />}
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Was ist dein tiefstes Warum? Was motiviert dich?
                </label>
                <textarea
                  value={form.bigWhy}
                  onChange={e => setForm(f => ({ ...f, bigWhy: e.target.value }))}
                  placeholder="Ich möchte wachsen, weil..."
                  rows={5}
                  className="input resize-none"
                  autoFocus
                />
                <p className="text-xs text-gray-500 mt-2">
                  Das ist dein Anker. Komm immer wieder hierher zurück.
                </p>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex gap-3">
            {step > 0 && (
              <button
                onClick={() => setStep(s => s - 1)}
                className="btn-secondary flex items-center gap-2"
              >
                <ArrowLeft size={16} />
                Zurück
              </button>
            )}
            <button
              onClick={handleNext}
              disabled={!canContinue()}
              className={`flex-1 flex items-center justify-center gap-2 font-bold px-6 py-3 rounded-xl transition-all duration-200 active:scale-95
                ${canContinue()
                  ? 'gradient-yellow-pink text-white hover:opacity-90'
                  : 'bg-you-gray text-gray-500 cursor-not-allowed'
                }`}
            >
              {isLast ? (
                <>
                  <Sparkles size={16} />
                  Los geht's!
                </>
              ) : (
                <>
                  Weiter
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
