import { useEffect, useRef, type ReactNode } from 'react'
import { useNav, type ScreenId } from '../nav'
import { CloseButton, cx } from './ui'
import seedPacket from '../assets/seed-packet.png'
import { Icons, SECTIONS, SECTION_OF } from './sections'

const CREATE: { to: ScreenId; label: string }[] = [
  { to: 'newTask', label: 'New Task' },
  { to: 'newEvent', label: 'New Event' },
  { to: 'newJournal', label: 'New Journal Entry' },
]

function MenuItem({ children, icon, active, onClick }: { children: ReactNode; icon: ReactNode; active?: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={cx(
        'flex h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-[15px] font-semibold transition-colors',
        active ? 'bg-olive-tint text-olive' : 'text-ink hover:bg-black/5',
      )}
    >
      <span className={active ? 'text-olive' : 'text-muted'}>{icon}</span>
      {children}
    </button>
  )
}

export default function SideMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { current, go, reset } = useNav()
  const panel = useRef<HTMLDivElement>(null)
  const active = SECTION_OF[current]

  useEffect(() => {
    if (open) panel.current?.querySelector<HTMLButtonElement>('[aria-current], button')?.focus()
  }, [open])

  const navigate = (to: ScreenId) => {
    onClose()
    if (to !== current) go(to)
  }

  return (
    // `invisible` (delayed by the transition) also removes the closed menu from the tab order.
    <div className={cx('absolute inset-0 z-30 transition-all duration-200', open ? 'visible' : 'invisible')}>
      <div
        onClick={onClose}
        className={cx('absolute inset-0 bg-black/35 transition-opacity duration-200', open ? 'opacity-100' : 'opacity-0')}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={cx(
          'absolute inset-y-0 right-0 flex w-[296px] flex-col bg-white pt-safe-top pr-4 pb-[calc(var(--spacing-safe-bottom)+8px)] pl-5 shadow-2xl transition-transform duration-200 ease-out motion-reduce:transition-none',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="-mr-1 flex h-11 items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={seedPacket} alt="" className="size-7" />
            <span className="text-[20px] font-bold italic tracking-tight text-olive">Seedling</span>
          </div>
          <CloseButton onClick={onClose} />
        </div>

        <nav className="mt-6 -ml-3 flex flex-col gap-1">
          {SECTIONS.map((s) => (
            <MenuItem key={s.id} icon={s.icon} active={active === s.id} onClick={() => navigate(s.id)}>
              {s.label}
            </MenuItem>
          ))}
        </nav>

        <p className="mt-8 mb-1 text-caption tracking-wide text-muted uppercase">Create</p>
        <div className="-ml-3 flex flex-col gap-1">
          {CREATE.map((c) => (
            <MenuItem key={c.to} icon={Icons.plus} onClick={() => navigate(c.to)}>
              {c.label}
            </MenuItem>
          ))}
        </div>

        <div className="mt-auto -ml-3 border-t border-line-soft pt-3">
          <MenuItem
            icon={Icons.logout}
            onClick={() => {
              onClose()
              reset('login')
            }}
          >
            Log out
          </MenuItem>
        </div>
      </div>
    </div>
  )
}
