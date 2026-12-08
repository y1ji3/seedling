import { useNav } from '../nav'
import { SECTIONS, SECTION_OF } from './sections'

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/** Bottom tab bar for jumping between the four main sections. */
export default function TabBar() {
  const { current, go } = useNav()
  const active = SECTION_OF[current]

  return (
    <nav
      aria-label="Main"
      className="shrink-0 border-t border-line-soft bg-white/95 px-3 pt-1.5 pb-[calc(var(--spacing-safe-bottom)-4px)] backdrop-blur"
    >
      <ul className="flex">
        {SECTIONS.map((s) => {
          const on = active === s.id
          return (
            <li key={s.id} className="flex-1">
              <button
                onClick={() => current !== s.id && go(s.id)}
                aria-current={on ? 'page' : undefined}
                className={cx(
                  'group flex h-12 w-full cursor-pointer flex-col items-center justify-center gap-0.5 text-caption transition-colors',
                  on ? 'text-olive' : 'text-muted hover:text-ink',
                )}
              >
                <span
                  className={cx(
                    'flex h-7 w-14 items-center justify-center rounded-full transition-colors',
                    on ? 'bg-olive-tint' : 'group-hover:bg-black/5',
                  )}
                >
                  {s.icon}
                </span>
                {s.label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
