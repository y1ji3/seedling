import { useState, type ReactNode } from 'react'
import { useNav, type ScreenId } from '../nav'
import { Button, Check, CloseButton, Disclosure, Field, Input, PageTitle, Screen, Segmented, Sprouts, TextArea } from '../components/ui'
import {
  CategoryField,
  DrainersField,
  EnergizersField,
  EnergyCostField,
  EnergyField,
  FirstStepField,
  LocationField,
  NotesField,
  RecoveryField,
  TitleField,
} from '../components/fields'

type Kind = 'Task' | 'Event' | 'Journal'
const KIND_SCREEN: Record<Kind, ScreenId> = { Task: 'newTask', Event: 'newEvent', Journal: 'newJournal' }
const KINDS = Object.keys(KIND_SCREEN) as Kind[]

/** Shared shell for the New Task / New Event / New Journal Entry sheets. */
function CreateSheet({
  title,
  subtitle,
  kind,
  action,
  onAction,
  children,
}: {
  title: string
  subtitle?: string
  kind: Kind
  action: string
  /** Defaults to submitting (→ Created). Multi-step sheets override it. */
  onAction?: () => void
  children: ReactNode
}) {
  const { go, back } = useNav()
  return (
    <Screen
      top={
        <div className="-mr-2 flex min-h-11 items-center justify-between">
          <div>
            <PageTitle>{title}</PageTitle>
            {subtitle && <p className="text-label font-medium text-muted">{subtitle}</p>}
          </div>
          <CloseButton onClick={back} />
        </div>
      }
      bottom={<Button onClick={onAction ?? (() => go('created'))}>{action}</Button>}
    >
      <div className="mt-3">
        <Segmented options={KINDS} value={kind} onChange={(k) => go(KIND_SCREEN[k])} />
      </div>
      <div className="mt-6 flex flex-col gap-5">{children}</div>
    </Screen>
  )
}

/** Only the title and date are needed up front; the rest is optional. */
export function NewTask() {
  return (
    <CreateSheet title="New Task" kind="Task" action="Submit">
      <TitleField placeholder="What do you need to do?" />
      <Field label="Due date">
        <Input type="date" className="text-label" />
      </Field>
      <Disclosure label="Add more details">
        <EnergyCostField />
        <FirstStepField />
        <CategoryField />
        <NotesField />
      </Disclosure>
    </CreateSheet>
  )
}

export function NewEvent() {
  return (
    <CreateSheet title="New Event" kind="Event" action="Submit">
      <TitleField placeholder="What’s happening?" />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Date">
          <Input type="date" className="text-label" />
        </Field>
        <Field label="Time">
          <Input type="time" className="text-label" />
        </Field>
      </div>
      <Disclosure label="Add more details">
        <LocationField />
        <RecoveryField />
        <CategoryField />
        <NotesField />
      </Disclosure>
    </CreateSheet>
  )
}

/** A two-step check-in: rate energy first, then write — one question per screen. */
export function NewJournalEntry() {
  const { go } = useNav()
  const [step, setStep] = useState<1 | 2>(1)
  const [sprouts, setSprouts] = useState(3)
  return (
    <CreateSheet
      title="New Journal Entry"
      subtitle={`date · Step ${step} of 2`}
      kind="Journal"
      action={step === 1 ? 'Next' : 'Complete'}
      onAction={step === 1 ? () => setStep(2) : () => go('created')}
    >
      {step === 1 ? (
        <div className="flex flex-col items-center gap-4 py-10 text-center">
          <div>
            <h2 className="text-section text-ink">How’s your energy today?</h2>
            <p className="mt-1 text-label font-medium text-muted">Tap a sprout: 1 is running on empty, 5 is a full tank.</p>
          </div>
          <Sprouts count={sprouts} total={5} onSelect={setSprouts} size="lg" />
          <p className="text-label font-medium text-muted">{sprouts} of 5 sprouts</p>
        </div>
      ) : (
        <>
          <EnergyField value={sprouts} onChange={setSprouts} />
          <Field label="Journal entry">
            <TextArea rows={6} placeholder="How did today go? A few lines is plenty." autoFocus />
          </Field>
          <Disclosure label="Add more details">
            <EnergizersField />
            <DrainersField />
          </Disclosure>
        </>
      )}
    </CreateSheet>
  )
}

/* ---------- Confirmation ---------- */

function Confirmation({ verb }: { verb: string }) {
  const { go } = useNav()
  return (
    <Screen
      top={
        <div className="-mr-2 flex h-11 justify-end">
          <CloseButton onClick={() => go('home')} />
        </div>
      }
      bottom={<Button onClick={() => go('home')}>Dismiss</Button>}
    >
      <div className="flex min-h-full flex-col items-center justify-center pb-12 text-center">
        <div className="flex size-24 items-center justify-center rounded-full bg-olive-tint text-olive motion-safe:animate-dialog">
          <Check className="size-12" />
        </div>
        <h1 className="mt-6 text-title text-ink">Done</h1>
        <p className="mt-2 text-body text-muted">
          Your task event journal
          <br />
          was {verb}
        </p>
      </div>
    </Screen>
  )
}

export const Created = () => <Confirmation verb="created" />
export const Saved = () => <Confirmation verb="saved" />
