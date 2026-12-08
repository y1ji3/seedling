import { useState } from 'react'
import { Field, Input, Sprouts, TextArea } from './ui'

/**
 * Field copy shared by the New / Edit screens, so labels, placeholders and
 * explanations stay identical wherever a field appears. Fields that are
 * Seedling-specific carry a `hint` (always visible) and `info` (behind ⓘ).
 */
export const COPY = {
  energyCost: {
    label: 'Energy cost',
    hint: 'How many sprouts this will take',
    info: 'Sprouts are Seedling’s way of measuring energy. Rate how draining this feels, from 1 sprout (easy) to 5 (exhausting), so you can plan a day that fits the energy you actually have.',
  },
  energy: {
    label: 'Energy',
    hint: 'How much energy you have today',
    info: 'Sprouts are Seedling’s energy scale: 1 sprout means running on empty, 5 means a full tank. Checking in daily helps you spot patterns over time.',
  },
  firstStep: {
    label: 'First step',
    hint: 'The smallest action that gets you started',
    info: 'Big tasks are easier to begin when the first move is tiny and concrete, like “open the doc” or “write one sentence.” Starting is often the hardest part.',
    placeholder: 'e.g. Open the assignment and read the prompt',
  },
  recovery: {
    label: 'Recovery time',
    hint: 'Downtime to recharge afterward',
    info: 'Busy or social events can keep draining energy after they end. Blocking off time to rest afterward keeps you from booking something right on top of it.',
    placeholder: 'e.g. 30 min',
  },
  energizers: {
    label: 'What gave you energy?',
    hint: 'People, places or activities that recharged you',
    info: 'Noticing what restores you makes it easier to plan more of it. Over time, your entries show what reliably lifts you up.',
    placeholder: 'e.g. A walk outside, lunch with a friend',
  },
  drainers: {
    label: 'What drained you?',
    hint: 'Anything that wore you down today',
    info: 'Spotting what drains you helps you prepare for it, space it out, or plan recovery time afterward.',
    placeholder: 'e.g. A long lecture, not enough sleep',
  },
} as const

export function EnergyCostField({ initial = 3 }: { initial?: number }) {
  const [n, setN] = useState(initial)
  return (
    <Field {...COPY.energyCost}>
      <Sprouts count={n} total={5} onSelect={setN} />
    </Field>
  )
}

export function EnergyField({ value, onChange, size }: { value: number; onChange: (n: number) => void; size?: 'sm' | 'md' }) {
  return (
    <Field {...COPY.energy}>
      <Sprouts count={value} total={5} onSelect={onChange} size={size} />
    </Field>
  )
}

export const TitleField = ({ placeholder, defaultValue }: { placeholder: string; defaultValue?: string }) => (
  <Field label="Title">
    <Input placeholder={placeholder} defaultValue={defaultValue} autoFocus={!defaultValue} />
  </Field>
)

export const CategoryField = () => (
  <Field label="Category">
    <Input placeholder="e.g. School, Work, Health" />
  </Field>
)

export const LocationField = ({ defaultValue }: { defaultValue?: string }) => (
  <Field label="Location">
    <Input placeholder="Where is it?" defaultValue={defaultValue} />
  </Field>
)

export const NotesField = ({ defaultValue, rows = 3 }: { defaultValue?: string; rows?: number }) => (
  <Field label="Notes">
    <TextArea rows={rows} placeholder="Anything else to remember" defaultValue={defaultValue} />
  </Field>
)

export const FirstStepField = ({ defaultValue }: { defaultValue?: string }) => (
  <Field label={COPY.firstStep.label} hint={COPY.firstStep.hint} info={COPY.firstStep.info}>
    <Input placeholder={COPY.firstStep.placeholder} defaultValue={defaultValue} />
  </Field>
)

export const RecoveryField = ({ defaultValue }: { defaultValue?: string }) => (
  <Field label={COPY.recovery.label} hint={COPY.recovery.hint} info={COPY.recovery.info}>
    <Input placeholder={COPY.recovery.placeholder} defaultValue={defaultValue} />
  </Field>
)

export const EnergizersField = ({ defaultValue }: { defaultValue?: string }) => (
  <Field label={COPY.energizers.label} hint={COPY.energizers.hint} info={COPY.energizers.info}>
    <TextArea rows={2} placeholder={COPY.energizers.placeholder} defaultValue={defaultValue} />
  </Field>
)

export const DrainersField = ({ defaultValue }: { defaultValue?: string }) => (
  <Field label={COPY.drainers.label} hint={COPY.drainers.hint} info={COPY.drainers.info}>
    <TextArea rows={2} placeholder={COPY.drainers.placeholder} defaultValue={defaultValue} />
  </Field>
)

/** Reminder + Repeats side by side — familiar fields, so no extra explanation. */
export const ReminderRepeatFields = ({ reminder, repeats }: { reminder?: string; repeats?: string }) => (
  <div className="grid grid-cols-2 gap-3">
    <Field label="Reminder">
      <Input placeholder="e.g. 1 hour before" defaultValue={reminder} />
    </Field>
    <Field label="Repeats">
      <Input placeholder="e.g. Weekly" defaultValue={repeats} />
    </Field>
  </div>
)
