import type { ReactNode } from 'react'
import type { ScreenId } from '../nav'

/** Top-level app sections, shared by the side menu and the bottom tab bar. */

const icon = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24', className: 'size-5' } as const
export const Icons = {
  home: <svg {...icon}><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" /></svg>,
  tasks: <svg {...icon}><circle cx="12" cy="12" r="9" /><path d="m8 12.5 2.5 2.5L16 9.5" /></svg>,
  calendar: <svg {...icon}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>,
  journal: <svg {...icon}><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M5 17a3 3 0 0 1 3-3h11M9 8h6" /></svg>,
  plus: <svg {...icon}><path d="M12 5v14M5 12h14" /></svg>,
  logout: <svg {...icon}><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4" /></svg>,
}

export type Section = 'home' | 'tasks' | 'calendar' | 'journal'

export const SECTIONS: { id: Section; label: string; icon: ReactNode }[] = [
  { id: 'home', label: 'Home', icon: Icons.home },
  { id: 'tasks', label: 'Tasks', icon: Icons.tasks },
  { id: 'calendar', label: 'Calendar', icon: Icons.calendar },
  { id: 'journal', label: 'Journal', icon: Icons.journal },
]

/** Which top-level section a screen belongs to, for highlighting. */
export const SECTION_OF: Partial<Record<ScreenId, Section>> = {
  home: 'home',
  tasks: 'tasks',
  taskDetails: 'tasks',
  editTask: 'tasks',
  calendar: 'calendar',
  eventDetails: 'calendar',
  editEvent: 'calendar',
  journal: 'journal',
  entryDetails: 'journal',
  editEntry: 'journal',
}
