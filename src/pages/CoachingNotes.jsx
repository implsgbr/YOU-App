import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { NotebookPen, Plus, Trash2, X, Search, Tag } from 'lucide-react'
import { format } from 'date-fns'
import { de } from 'date-fns/locale'

const TAGS = ['Anliegen', 'Erkenntnis', 'Aufgabe', 'Ressource', 'Feedback', 'Reflexion']
const TAG_COLORS = {
  'Anliegen':   'you-pink',
  'Erkenntnis': 'you-yellow',
  'Aufgabe':    'you-blue',
  'Ressource':  'green-400',
  'Feedback':   'purple-400',
  'Reflexion':  'orange-400',
}

function NoteCard({ note, onDelete }) {
  const [expanded, setExpanded] = useState(false)
  const color = TAG_COLORS[note.tag] || 'you-gray'

  return (
    <div
      className="card-hover cursor-pointer"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            {note.tag && (
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full bg-${color}/15 text-${color} border border-${color}/20`}>
                {note.tag}
              </span>
            )}
            <span className="text-xs text-gray-500">
              {format(new Date(note.createdAt), "d. MMM yyyy", { locale: de })}
            </span>
            {note.sessionNumber && (
              <span className="text-xs text-gray-500">· Session {note.sessionNumber}</span>
            )}
          </div>
          <h3 className="font-semibold text-white text-sm mb-1">{note.title}</h3>
          <p className={`text-sm text-gray-400 ${expanded ? '' : 'line-clamp-2'}`}>
            {note.content}
          </p>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(note.id) }}
          className="p-1.5 hover:bg-red-500/20 hover:text-red-400 text-gray-600 rounded-lg transition-all flex-shrink-0"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  )
}

function NewNoteModal({ onClose, onAdd }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tag, setTag] = useState('Erkenntnis')
  const [sessionNumber, setSessionNumber] = useState('')

  const handleAdd = () => {
    if (!title.trim() || !content.trim()) return
    onAdd({
      id: Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      tag,
      sessionNumber: sessionNumber || null,
      createdAt: new Date().toISOString(),
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-you-darkgray border border-you-gray rounded-2xl p-6 w-full max-w-lg animate-slide-up">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-white text-lg">Neue Notiz</h3>
          <button onClick={onClose} className="p-1.5 hover:bg-you-gray rounded-lg">
            <X size={16} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Kategorie</label>
              <div className="flex flex-wrap gap-1.5">
                {TAGS.map(t => (
                  <button
                    key={t}
                    onClick={() => setTag(t)}
                    className={`text-xs px-2.5 py-1 rounded-full border transition-all
                      ${tag === t
                        ? `bg-${TAG_COLORS[t]}/20 border-${TAG_COLORS[t]} text-${TAG_COLORS[t]}`
                        : 'border-you-gray text-gray-400 hover:border-you-gray/80'
                      }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Session Nr. (optional)</label>
              <input
                type="number"
                value={sessionNumber}
                onChange={e => setSessionNumber(e.target.value)}
                placeholder="z.B. 3"
                className="input text-sm"
                min="1"
              />
            </div>
          </div>

          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Titel der Notiz"
            className="input"
            autoFocus
          />

          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Was wurde besprochen? Was hast du erkannt? Was nimmst du mit?"
            rows={5}
            className="input resize-none"
          />
        </div>

        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="btn-secondary flex-1">Abbrechen</button>
          <button
            onClick={handleAdd}
            disabled={!title.trim() || !content.trim()}
            className={`flex-1 font-bold px-4 py-2.5 rounded-xl transition-all
              ${title.trim() && content.trim()
                ? 'bg-you-pink text-white hover:bg-you-pink2'
                : 'bg-you-gray text-gray-500 cursor-not-allowed'}`}
          >
            Notiz speichern
          </button>
        </div>
      </div>
    </div>
  )
}

export default function CoachingNotes() {
  const { coachingNotes, setCoachingNotes } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [search, setSearch] = useState('')
  const [filterTag, setFilterTag] = useState(null)

  const addNote = (note) => {
    setCoachingNotes([note, ...coachingNotes])
  }

  const deleteNote = (id) => {
    setCoachingNotes(coachingNotes.filter(n => n.id !== id))
  }

  const filtered = coachingNotes.filter(n => {
    const matchSearch = !search ||
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
    const matchTag = !filterTag || n.tag === filterTag
    return matchSearch && matchTag
  })

  return (
    <div className="p-4 lg:p-8 max-w-3xl mx-auto animate-fade-in">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center gap-3">
            <NotebookPen size={28} className="text-you-pink" />
            Coaching Notizen
          </h1>
          <p className="text-gray-400 mt-1">Erkenntnisse, Anliegen und Aufgaben aus deinen Sessions.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-pink flex items-center gap-2"
        >
          <Plus size={16} />
          Notiz
        </button>
      </div>

      {/* Search + filter */}
      {coachingNotes.length > 0 && (
        <div className="space-y-3 mb-6">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Notizen durchsuchen..."
              className="input pl-9"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterTag(null)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all
                ${!filterTag ? 'bg-you-gray border-you-gray text-white' : 'border-you-gray/50 text-gray-500 hover:border-you-gray'}`}
            >
              Alle
            </button>
            {TAGS.map(t => (
              <button
                key={t}
                onClick={() => setFilterTag(filterTag === t ? null : t)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all
                  ${filterTag === t
                    ? `bg-${TAG_COLORS[t]}/15 border-${TAG_COLORS[t]} text-${TAG_COLORS[t]}`
                    : 'border-you-gray/50 text-gray-500 hover:border-you-gray'
                  }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Notes */}
      {filtered.length === 0 ? (
        <div className="card text-center py-12 border-dashed border-you-pink/20">
          <NotebookPen size={40} className="text-you-pink/30 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-white mb-2">
            {coachingNotes.length === 0 ? 'Noch keine Notizen' : 'Keine Treffer'}
          </h3>
          <p className="text-gray-400 text-sm mb-6">
            {coachingNotes.length === 0
              ? 'Halte hier fest, was in deinen Coaching-Sessions besprochen wurde.'
              : 'Versuche einen anderen Suchbegriff.'
            }
          </p>
          {coachingNotes.length === 0 && (
            <button onClick={() => setShowModal(true)} className="btn-pink text-sm">
              Erste Notiz erstellen
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(note => (
            <NoteCard key={note.id} note={note} onDelete={deleteNote} />
          ))}
        </div>
      )}

      {showModal && (
        <NewNoteModal onClose={() => setShowModal(false)} onAdd={addNote} />
      )}
    </div>
  )
}
