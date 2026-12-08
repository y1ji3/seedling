import { useNav } from '../nav'
import { AppHeader, Button, Card, EventRow, PageTitle, Screen, SectionHeader, Sprouts, TaskRow } from '../components/ui'

function ProgressRing({ value, size = 72 }: { value: number; size?: number }) {
  const stroke = 7
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-line-soft)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--color-olive)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value / 100)}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-label text-ink tabular-nums">{value}%</span>
    </div>
  )
}

/**
 * Home answers one question — "what does today look like?" — and links out
 * for everything else, rather than showing every list at once.
 */
export function Home() {
  const { go } = useNav()
  const task = () => go('taskDetails')
  const event = () => go('eventDetails')

  return (
    <Screen tone="canvas" top={<AppHeader />} fab="newTask">
      <PageTitle className="mt-2">Today</PageTitle>

      {/* One summary card instead of three separate stats. */}
      <Card variant="outline" className="mt-4 flex items-center gap-4">
        <ProgressRing value={75} />
        <div>
          <p className="text-section text-ink">3 of 4 tasks done</p>
          <p className="text-label font-medium text-muted">70% this week</p>
        </div>
      </Card>

      <Card className="mt-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-caption text-muted">Today’s energy</p>
          <div className="mt-1">
            <Sprouts count={3} />
          </div>
        </div>
        <Button size="sm" className="!w-auto" onClick={() => go('newJournal')}>
          Check in
        </Button>
      </Card>

      <section className="mt-6">
        <SectionHeader title="Up next" action="All tasks" onAction={() => go('tasks')} />
        <Card variant="outline" className="py-2">
          {[0, 1, 2].map((i) => <TaskRow key={i} onOpen={task} />)}
        </Card>
      </section>

      <section className="mt-6">
        <SectionHeader title="Today’s events" action="Calendar" onAction={() => go('calendar')} />
        <Card variant="outline" className="py-2">
          {['9:00 AM', '12:30 PM', '4:00 PM'].map((t) => <EventRow key={t} meta={t} onOpen={event} />)}
        </Card>
      </section>
    </Screen>
  )
}
