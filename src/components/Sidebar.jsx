import { NavLink, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import {
  LayoutDashboard, Sparkles, Target, CalendarDays,
  NotebookPen, Image, ChevronRight, Flame
} from 'lucide-react'

const navItems = [
  { to: '/dashboard',   icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/habits',      icon: Flame,           label: 'Habits & Streaks' },
  { to: '/weekly',      icon: CalendarDays,    label: 'Wochenplan' },
  { to: '/goals',       icon: Target,          label: 'Ziele' },
  { to: '/notes',       icon: NotebookPen,     label: 'Coaching Notizen' },
  { to: '/vision',      icon: Image,           label: 'Vision Board' },
]

export default function Sidebar({ open, onClose }) {
  const { profile, habits, isDoneToday } = useApp()
  const doneTodayCount = habits.filter(isDoneToday).length

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-you-darkgray border-r border-you-gray z-30
        flex flex-col transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        {/* Logo */}
        <div className="p-6 border-b border-you-gray">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-yellow-pink flex items-center justify-center">
              <Sparkles size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black text-gradient">YOU!</h1>
              <p className="text-xs text-gray-500">Coaching App</p>
            </div>
          </div>
          {profile.name && (
            <div className="mt-4 bg-you-gray/50 rounded-xl p-3">
              <p className="text-xs text-gray-400">Willkommen zurück,</p>
              <p className="font-semibold text-you-yellow truncate">{profile.name}</p>
            </div>
          )}
        </div>

        {/* Today's progress */}
        {habits.length > 0 && (
          <div className="px-4 pt-4">
            <div className="bg-you-gray/40 rounded-xl p-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-gray-400">Heute erledigt</span>
                <span className="text-xs font-bold text-you-yellow">{doneTodayCount}/{habits.length}</span>
              </div>
              <div className="w-full bg-you-black rounded-full h-1.5">
                <div
                  className="h-1.5 rounded-full gradient-yellow-pink transition-all duration-500"
                  style={{ width: habits.length ? `${(doneTodayCount / habits.length) * 100}%` : '0%' }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                ${isActive
                  ? 'bg-you-yellow/15 text-you-yellow border border-you-yellow/20'
                  : 'text-gray-400 hover:text-white hover:bg-you-gray/60'
                }`
              }
            >
              <Icon size={18} />
              <span className="flex-1">{label}</span>
              <ChevronRight size={14} className="opacity-0 group-hover:opacity-50 transition-opacity" />
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-you-gray">
          <p className="text-xs text-gray-600 text-center">
            Made with ♥ for your growth
          </p>
        </div>
      </aside>
    </>
  )
}
