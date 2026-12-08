import { useState, type ReactNode } from 'react'
import { useNav, type ScreenId } from '../nav'
import {
  AppHeader,
  Button,
  Card,
  CloseButton,
  cx,
  DETAILS_LONG,
  Disclosure,
  EditButton,
  EventRow,
  Field,
  Input,
  MenuButton,
  PageTitle,
  Screen,
  SectionHeader,
  Segmented,
  ShowMore,
  Sprouts,
  SubBar,
  Tag,
  TaskRow,
  TextArea,
  UnsavedDialog,
} from '../components/ui'
import {
  DrainersField,
  EnergizersField,
  EnergyCostField,
  EnergyField,
  FirstStepField,
  LocationField,
  NotesField,
  RecoveryField,
  ReminderRepeatFields,
} from '../components/fields'

/* ---------- shared bits ---------- */

function DetailBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-caption tracking-wide text-muted uppercase">{label}</h3>
      <p className="mt-1 text-body text-ink">{children}</p>
    </div>
  )
}

type Detail = [label: string, value: ReactNode]

/**
 * Read-only sections under a detail screen's summary. `lead` stays visible;
 * the rest folds behind "More details". Journal entries already lead with the
 * entry text, so theirs fold away entirely.
 */
function DetailSections({ lead, more, pair }: { lead?: Detail; more: Detail[]; pair?: [Detail, Detail] }) {
  const extra = (
    <>
      {more.map(([l, v]) => <DetailBlock key={l} label={l}>{v}</DetailBlock>)}
      {pair && (
        <div className="grid grid-cols-2 gap-4">
          {pair.map(([l, v]) => <DetailBlock key={l} label={l}>{v}</DetailBlock>)}
        </div>
      )}
    </>
  )
  if (!lead) return <Disclosure className="mt-4">{extra}</Disclosure>
  return (
    <div className="mt-6 flex flex-col gap-3">
      <DetailBlock label={lead[0]}>{lead[1]}</DetailBlock>
      <Disclosure>{extra}</Disclosure>
    </div>
  )
}

/** Editable versions of the same sections: notes up front, the rest folded. */
function DetailFields({ more, reminder, repeats }: { more: ReactNode; reminder: string; repeats: string }) {
  return (
    <>
      <NotesField defaultValue={DETAILS_LONG} />
      <Disclosure>
        {more}
        <ReminderRepeatFields reminder={reminder} repeats={repeats} />
      </Disclosure>
    </>
  )
}

const TASK_MORE = { firstStep: 'Open the assignment and read the prompt', reminder: '1 day before', repeats: 'Never' }
const EVENT_MORE = { recovery: '30 min', reminder: '1 hour before', repeats: 'Weekly' }
const ENTRY_MORE = { energizers: 'A walk outside between classes, lunch with a friend', drainers: 'A long lecture, not enough sleep' }

/** Two-up summary strip under a detail title (Sprouts / Category, When / Category). */
function MetaStrip({ left, right }: { left: [string, ReactNode]; right: [string, ReactNode] }) {
  return (
    <div className="mt-5 grid grid-cols-2 divide-x divide-line-soft rounded-2xl border border-line-soft">
      {[left, right].map(([label, value]) => (
        <div key={label} className="flex flex-col gap-1.5 px-4 py-3">
          <span className="text-caption tracking-wide text-muted uppercase">{label}</span>
          <div className="flex min-h-7 items-center">{value}</div>
        </div>
      ))}
    </div>
  )
}

function DetailTop({ back, backTo, onEdit }: { back: string; backTo: ScreenId; onEdit: () => void }) {
  const { go } = useNav()
  return (
    <SubBar
      back={back}
      onBack={() => go(backTo)}
      action={
        <div className="-mr-1 flex">
          <EditButton onClick={onEdit} />
          <MenuButton />
        </div>
      }
    />
  )
}

/** Edit screens ask before leaving with unsaved changes. */
function useUnsavedGuard(leaveTo: ScreenId) {
  const { go } = useNav()
  const [open, setOpen] = useState(false)
  return {
    ask: () => setOpen(true),
    dialog: open ? <UnsavedDialog onSave={() => go('saved')} onDiscard={() => go(leaveTo)} /> : null,
  }
}

function EditTop({ back, onLeave }: { back: string; onLeave: () => void }) {
  return <SubBar back={back} onBack={onLeave} action={<CloseButton onClick={onLeave} />} />
}

/* ---------- Tasks ---------- */

const RANGES = ['Today', 'Tomorrow', 'This week'] as const
type Range = (typeof RANGES)[number]
const TASKS_IN: Record<Range, number> = { Today: 4, Tomorrow: 4, 'This week': 3 }
const PRIORITIES = 6
const PRIORITIES_SHOWN = 3

export function TaskLists() {
  const { go } = useNav()
  const open = () => go('taskDetails')
  const [range, setRange] = useState<Range>('Today')
  const [allPriorities, setAllPriorities] = useState(false)
  return (
    <Screen top={<AppHeader />} fab="newTask">
      <PageTitle className="mt-2">Tasks</PageTitle>

      <section className="mt-4">
        <SectionHeader title="Priorities" />
        <Card variant="outline" className="py-2">
          {Array.from({ length: allPriorities ? PRIORITIES : PRIORITIES_SHOWN }, (_, i) => (
            <TaskRow key={i} onOpen={open} />
          ))}
          <ShowMore hidden={PRIORITIES - PRIORITIES_SHOWN} open={allPriorities} onToggle={() => setAllPriorities((v) => !v)} />
        </Card>
      </section>

      <section className="mt-6">
        <SectionHeader title="Everything else" />
        <Segmented options={[...RANGES]} value={range} onChange={setRange} />
        <Card className="mt-3 py-2">
          {Array.from({ length: TASKS_IN[range] }, (_, i) => <TaskRow key={`${range}${i}`} onOpen={open} />)}
        </Card>
      </section>
    </Screen>
  )
}

export function TaskDetails() {
  const { go } = useNav()
  return (
    <Screen tabs top={<DetailTop back="All Tasks" backTo="tasks" onEdit={() => go('editTask')} />}>
      <div className="mt-2 flex items-baseline justify-between gap-4">
        <PageTitle>Title</PageTitle>
        <span className="text-label text-muted">Date</span>
      </div>
      <MetaStrip left={['Energy cost', <Sprouts count={3} />]} right={['Category', <Tag />]} />
      <DetailSections
        lead={['Notes', DETAILS_LONG]}
        more={[['First step', TASK_MORE.firstStep]]}
        pair={[['Reminder', TASK_MORE.reminder], ['Repeats', TASK_MORE.repeats]]}
      />
    </Screen>
  )
}

export function EditTask() {
  const { go } = useNav()
  const { ask, dialog } = useUnsavedGuard('taskDetails')
  return (
    <Screen
      top={<EditTop back="All Tasks" onLeave={ask} />}
      bottom={<Button onClick={() => go('saved')}>Done</Button>}
      overlay={dialog}
    >
      <div className="mt-2 flex flex-col gap-5">
        <div className="grid grid-cols-[1fr_120px] gap-3">
          <Field label="Title">
            <Input placeholder="What do you need to do?" defaultValue="Title" />
          </Field>
          <Field label="Due date">
            <Input placeholder="MM/DD" />
          </Field>
        </div>
        <EnergyCostField />
        <Field label="Category">
          <div>
            <Tag />
          </div>
        </Field>
        <DetailFields
          more={<FirstStepField defaultValue={TASK_MORE.firstStep} />}
          reminder={TASK_MORE.reminder}
          repeats={TASK_MORE.repeats}
        />
      </div>
    </Screen>
  )
}

/* ---------- Events ---------- */

const WEEK = [
  { short: 'M', name: 'Monday', date: 1, events: 2 },
  { short: 'T', name: 'Tuesday', date: 2, events: 3 },
  { short: 'W', name: 'Wednesday', date: 3, events: 0 },
  { short: 'T', name: 'Thursday', date: 4, events: 4 },
  { short: 'F', name: 'Friday', date: 5, events: 3 },
  { short: 'S', name: 'Saturday', date: 6, events: 1 },
  { short: 'S', name: 'Sunday', date: 7, events: 0 },
]
const TODAY = 3
const TIMES = ['9:00 AM', '10:30 AM', '12:30 PM', '2:00 PM', '4:00 PM', '6:30 PM']

export function Calendar() {
  const { go } = useNav()
  const open = () => go('eventDetails')
  const [day, setDay] = useState(TODAY)
  const d = WEEK[day]
  return (
    <Screen top={<AppHeader />} fab="newEvent">
      <PageTitle className="mt-2">Calendar</PageTitle>

      <div role="tablist" aria-label="Day" className="mt-4 grid grid-cols-7 gap-1">
        {WEEK.map((w, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === day}
            aria-label={`${w.name} ${w.date}`}
            onClick={() => setDay(i)}
            className={cx(
              'flex h-16 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl transition-colors',
              i === day ? 'bg-olive text-white' : 'text-ink hover:bg-black/5',
            )}
          >
            <span className={cx('text-caption', i === day ? 'text-white/80' : 'text-muted')}>{w.short}</span>
            <span className={cx('text-section tabular-nums', i === TODAY && i !== day && 'text-olive')}>{w.date}</span>
            <span className={cx('size-1 rounded-full', w.events ? (i === day ? 'bg-white' : 'bg-olive/70') : 'bg-transparent')} />
          </button>
        ))}
      </div>

      <section className="mt-6">
        <SectionHeader title={day === TODAY ? 'Today' : d.name} />
        {d.events ? (
          <Card variant="outline" className="py-2">
            {TIMES.slice(0, d.events).map((t) => <EventRow key={`${day}${t}`} meta={t} onOpen={open} />)}
          </Card>
        ) : (
          <Card className="py-8 text-center">
            <p className="text-label text-ink">Nothing scheduled</p>
            <p className="mt-1 text-label font-medium text-muted">A good day to rest and recharge.</p>
          </Card>
        )}
      </section>
    </Screen>
  )
}

export function EventDetails() {
  const { go } = useNav()
  return (
    <Screen tabs top={<DetailTop back="All Events" backTo="calendar" onEdit={() => go('editEvent')} />}>
      <PageTitle className="mt-2">Title</PageTitle>
      <p className="mt-1 text-label font-medium text-muted">Location</p>
      <MetaStrip
        left={['When', <span className="text-label text-ink">Date · Time</span>]}
        right={['Category', <Tag />]}
      />
      <DetailSections
        lead={['Notes', DETAILS_LONG]}
        more={[['Recovery time', EVENT_MORE.recovery]]}
        pair={[['Reminder', EVENT_MORE.reminder], ['Repeats', EVENT_MORE.repeats]]}
      />
    </Screen>
  )
}

export function EditEvent() {
  const { go } = useNav()
  const { ask, dialog } = useUnsavedGuard('eventDetails')
  return (
    <Screen
      top={<EditTop back="All Events" onLeave={ask} />}
      bottom={<Button onClick={() => go('saved')}>Done</Button>}
      overlay={dialog}
    >
      <div className="mt-2 flex flex-col gap-5">
        <Field label="Title">
          <Input placeholder="What’s happening?" defaultValue="Title" />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Date">
            <Input placeholder="MM/DD" />
          </Field>
          <Field label="Time">
            <Input placeholder="e.g. 2:00 PM" />
          </Field>
        </div>
        <div className="grid grid-cols-[1fr_auto] gap-4">
          <LocationField />
          <Field label="Category">
            <div className="flex h-12 items-center">
              <Tag />
            </div>
          </Field>
        </div>
        <DetailFields
          more={<RecoveryField defaultValue={EVENT_MORE.recovery} />}
          reminder={EVENT_MORE.reminder}
          repeats={EVENT_MORE.repeats}
        />
      </div>
    </Screen>
  )
}

/* ---------- Journal ---------- */

const SUMMARY =
  'summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary summary.....'

export function Journal() {
  const { go } = useNav()
  return (
    <Screen top={<AppHeader />} fab="newJournal">
      <PageTitle className="mt-2">Journal</PageTitle>
      <div className="mt-4 flex flex-col gap-3">
        {[2, 4, 3].map((sprouts, i) => (
          <button
            key={i}
            onClick={() => go('entryDetails')}
            className="cursor-pointer rounded-2xl border border-line-soft bg-white p-4 text-left transition-colors hover:border-line active:bg-black/[0.02]"
          >
            <div className="flex items-center justify-between">
              <p className="text-label text-ink">Date</p>
              <Sprouts count={sprouts} size="sm" />
            </div>
            <p className="mt-2 line-clamp-2 text-label font-medium text-ink-2">{SUMMARY}</p>
          </button>
        ))}
      </div>
    </Screen>
  )
}

const ENTRY_TEXT = Array(45).fill('Text').join(' ')

export function EntryDetails() {
  const { go } = useNav()
  return (
    <Screen tabs top={<DetailTop back="Journal" backTo="journal" onEdit={() => go('editEntry')} />}>
      <PageTitle className="mt-2">date</PageTitle>
      <MetaStrip left={['Energy', <Sprouts count={3} />]} right={['Category', <Tag>Journal</Tag>]} />
      <p className="mt-6 text-body text-ink">{ENTRY_TEXT}</p>
      <DetailSections
        more={[
          ['What gave you energy', ENTRY_MORE.energizers],
          ['What drained you', ENTRY_MORE.drainers],
        ]}
      />
    </Screen>
  )
}

export function EditEntry() {
  const { go } = useNav()
  const { ask, dialog } = useUnsavedGuard('entryDetails')
  const [sprouts, setSprouts] = useState(3)
  return (
    <Screen
      top={<EditTop back="Journal" onLeave={ask} />}
      bottom={<Button onClick={() => go('saved')}>Complete</Button>}
      overlay={dialog}
    >
      <div className="mt-2 flex flex-col gap-5">
        <PageTitle>date</PageTitle>
        <EnergyField value={sprouts} onChange={setSprouts} />
        <Field label="Journal entry">
          <TextArea rows={6} placeholder="How did today go? A few lines is plenty." defaultValue={ENTRY_TEXT} />
        </Field>
        <Disclosure>
          <EnergizersField defaultValue={ENTRY_MORE.energizers} />
          <DrainersField defaultValue={ENTRY_MORE.drainers} />
        </Disclosure>
      </div>
    </Screen>
  )
}
