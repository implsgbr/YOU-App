import { useState, useRef } from 'react'
import { useApp } from '../context/AppContext'
import { Image, Plus, Trash2, X, Edit3, Move, Sparkles } from 'lucide-react'

const CARD_STYLES = [
  { id: 'yellow', label: 'Gold', bg: 'bg-you-yellow/15 border-you-yellow/30', text: 'text-you-yellow', accent: '#F5C518' },
  { id: 'pink',   label: 'Rosa', bg: 'bg-you-pink/15 border-you-pink/30',   text: 'text-you-pink',   accent: '#FF2D78' },
  { id: 'blue',   label: 'Blau', bg: 'bg-you-blue/15 border-you-blue/30',   text: 'text-you-blue',   accent: '#2D6EFF' },
  { id: 'white',  label: 'Weiß', bg: 'bg-gray-800/80 border-gray-700',      text: 'text-white',      accent: '#ffffff' },
  { id: 'dark',   label: 'Nacht', bg: 'bg-you-gray border-you-gray/80',     text: 'text-gray-200',   accent: '#888' },
]

const CARD_SIZES = [
  { id: 'small',  label: 'Klein',  cls: 'col-span-1 row-span-1' },
  { id: 'wide',   label: 'Breit',  cls: 'col-span-2 row-span-1' },
  { id: 'tall',   label: 'Hoch',   cls: 'col-span-1 row-span-2' },
  { id: 'large',  label: 'Groß',   cls: 'col-span-2 row-span-2' },
]

const EMOJIS_VISION = ['✨', '🌟', '🚀', '💫', '🌈', '🦋', '🌸', '🔥', '💎', '🏆', '🌿', '💪', '🎯', '❤️', '🌊', '🏔️', '☀️', '🎨', '🎶', '🌙']

function VisionCard({ card, onDelete, onEdit }) {
  const style = CARD_STYLES.find(s => s.id === card.style) || CARD_STYLES[0]
  const size = CARD_SIZES.find(s => s.id === card.size) || CARD_SIZES[0]

  return (
    <div className={`${size.cls} ${style.bg} border rounded-2xl p-4 relative group flex flex-col gap-2 min-h-[120px] overflow-hidden transition-all duration-200 hover:scale-[1.01]`}>
      {/* Subtle glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ boxShadow: `inset 0 0 30px ${style.accent}10` }}
      />

      <div className="relative z-10 flex flex-col h-full">
        {card.emoji && (
          <span className="text-3xl mb-1">{card.emoji}</span>
        )}

        {card.title && (
          <h3 className={`font-black text-lg leading-tight ${style.text}`}>
            {card.title}
          </h3>
        )}

        {card.text && (
          <p className="text-sm text-gray-300 leading-relaxed flex-1 mt-1">
            {card.text}
          </p>
        )}

        {card.affirmation && (
          <p className={`text-xs italic mt-auto ${style.text} opacity-70`}>
            "{card.affirmation}"
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(card)}
          className="p-1.5 bg-you-darkgray/90 hover:bg-you-gray rounded-lg transition-colors"
        >
          <Edit3 size={12} />
        </button>
        <button
          onClick={() => onDelete(card.id)}
          className="p-1.5 bg-you-darkgray/90 hover:bg-red-500/30 hover:text-red-400 rounded-lg transition-colors"
        >
          <Trash2 size={12} />
        </button>
      </div>
    </div>
  )
}

function CardModal({ card, onClose, onSave }) {
  const [form, setForm] = useState(card || {
    id: Date.now().toString(),
    title: '',
    text: '',
    emoji: '✨',
    affirmation: '',
    style: 'yellow',
    size: 'small',
  })

  const update = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const handleSave = () => {
    if (!form.title && !form.text && !form.emoji) return
    onSave(form)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-you-darkgray border border-you-gray rounded-2xl p-6 w-full max-w-lg animate-slide-up overflow-y-auto max-h-[90vh]">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-white text-lg">
            {card ? 'Karte bearbeiten' : 'Neue Vision-Karte'}
          </h3>
          <button onClick={onClose} className="p-1.5 hover:bg-you-gray rounded-lg">
            <X size={16} />
          </button>
        </div>

        <div className="space-y-4">
          {/* Emoji picker */}
          <div>
            <label className="block text-xs text-gray-400 mb-2">Emoji</label>
            <div className="flex flex-wrap gap-1.5">
              {EMOJIS_VISION.map(e => (
                <button
                  key={e}
                  onClick={() => update('emoji', e)}
                  className={`w-9 h-9 rounded-lg text-xl flex items-center justify-center transition-all
                    ${form.emoji === e ? 'bg-you-yellow/20 border-2 border-you-yellow' : 'bg-you-gray/50 hover:bg-you-gray'}`}
                >
                  {e}
                </button>
              ))}
              <button
                onClick={() => update('emoji', '')}
                className={`w-9 h-9 rounded-lg text-xs flex items-center justify-center transition-all text-gray-400
                  ${!form.emoji ? 'bg-you-gray border-2 border-you-gray' : 'bg-you-gray/30 hover:bg-you-gray'}`}
              >
                Kein
              </button>
            </div>
          </div>

          <input
            type="text"
            value={form.title}
            onChange={e => update('title', e.target.value)}
            placeholder="Titel (z.B. Meine Traumreise)"
            className="input"
            autoFocus
          />

          <textarea
            value={form.text}
            onChange={e => update('text', e.target.value)}
            placeholder="Beschreibung oder Bild in Worten..."
            rows={3}
            className="input resize-none"
          />

          <input
            type="text"
            value={form.affirmation}
            onChange={e => update('affirmation', e.target.value)}
            placeholder='Affirmation (z.B. "Ich bin stark und frei")'
            className="input"
          />

          {/* Style */}
          <div>
            <label className="block text-xs text-gray-400 mb-2">Kartenfarbe</label>
            <div className="flex gap-2">
              {CARD_STYLES.map(s => (
                <button
                  key={s.id}
                  onClick={() => update('style', s.id)}
                  className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all ${s.bg}
                    ${form.style === s.id ? 'ring-2 ring-white/30' : 'opacity-60 hover:opacity-100'}`}
                >
                  <span className={s.text}>{s.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div>
            <label className="block text-xs text-gray-400 mb-2">Kartengröße</label>
            <div className="grid grid-cols-4 gap-2">
              {CARD_SIZES.map(s => (
                <button
                  key={s.id}
                  onClick={() => update('size', s.id)}
                  className={`py-2 rounded-xl text-xs font-medium border transition-all
                    ${form.size === s.id
                      ? 'bg-you-yellow/15 border-you-yellow text-you-yellow'
                      : 'border-you-gray text-gray-400 hover:border-you-gray/80'
                    }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="btn-secondary flex-1">Abbrechen</button>
          <button
            onClick={handleSave}
            className="flex-1 font-bold px-4 py-2.5 rounded-xl gradient-yellow-pink text-white hover:opacity-90 transition-all"
          >
            Speichern
          </button>
        </div>
      </div>
    </div>
  )
}

export default function VisionBoard() {
  const { visionBoard, setVisionBoard } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [editCard, setEditCard] = useState(null)

  const addCard = (card) => {
    setVisionBoard([...visionBoard, card])
  }

  const updateCard = (card) => {
    setVisionBoard(visionBoard.map(c => c.id === card.id ? card : c))
  }

  const deleteCard = (id) => {
    setVisionBoard(visionBoard.filter(c => c.id !== id))
  }

  const handleSave = (card) => {
    if (editCard) {
      updateCard(card)
    } else {
      addCard(card)
    }
  }

  return (
    <div className="p-4 lg:p-8 max-w-5xl mx-auto animate-fade-in">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center gap-3">
            <Image size={28} className="text-you-yellow" />
            Vision Board
          </h1>
          <p className="text-gray-400 mt-1">Visualisiere dein Leben, das du dir wünschst.</p>
        </div>
        <button
          onClick={() => { setEditCard(null); setShowModal(true) }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={16} />
          Karte
        </button>
      </div>

      {visionBoard.length === 0 ? (
        <div className="min-h-[60vh] flex flex-col items-center justify-center">
          <div className="card text-center py-16 px-8 border-dashed border-you-yellow/20 max-w-md">
            <Sparkles size={48} className="text-you-yellow/30 mx-auto mb-4" />
            <h3 className="text-xl font-black text-white mb-3">Dein Vision Board ist leer</h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Füge Karten mit deinen Träumen, Zielen und Affirmationen hinzu.
              Visualisiere, wer du werden möchtest.
            </p>
            <button
              onClick={() => { setEditCard(null); setShowModal(true) }}
              className="gradient-yellow-pink text-white font-bold px-6 py-3 rounded-xl hover:opacity-90 transition-all"
            >
              Erste Karte erstellen
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Masonry-style grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[120px]">
            {visionBoard.map(card => (
              <VisionCard
                key={card.id}
                card={card}
                onDelete={deleteCard}
                onEdit={(c) => { setEditCard(c); setShowModal(true) }}
              />
            ))}
            {/* Add placeholder */}
            <button
              onClick={() => { setEditCard(null); setShowModal(true) }}
              className="col-span-1 row-span-1 border-2 border-dashed border-you-gray/40 rounded-2xl flex items-center justify-center hover:border-you-yellow/40 hover:bg-you-yellow/5 transition-all group min-h-[120px]"
            >
              <Plus size={24} className="text-gray-600 group-hover:text-you-yellow transition-colors" />
            </button>
          </div>

          <p className="text-xs text-gray-600 text-center mt-6">
            {visionBoard.length} {visionBoard.length === 1 ? 'Karte' : 'Karten'} · Hover für Optionen
          </p>
        </>
      )}

      {showModal && (
        <CardModal
          card={editCard}
          onClose={() => { setShowModal(false); setEditCard(null) }}
          onSave={handleSave}
        />
      )}
    </div>
  )
}
