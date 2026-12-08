import { useState, type ReactNode } from 'react'
import { useNav } from '../nav'
import { Button, Card, Screen, Sprouts, TextLink, cx } from '../components/ui'
import seedPacket from '../assets/seed-packet.png'

const ENERGY_HINTS = [
  'Running on empty — keep today light.',
  'Low energy — pick one or two things.',
  'A steady day — room for the essentials.',
  'Good energy — take on a bit more.',
  'Full tank — a great day to tackle big things.',
]

function Slide({ art, title, children }: { art: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center px-3 pb-6 text-center motion-safe:animate-screen">
      <div className="flex h-44 w-full items-center justify-center">{art}</div>
      <h1 className="mt-8 text-display text-ink">{title}</h1>
      <div className="mt-3 text-body text-muted">{children}</div>
    </div>
  )
}

/** Mini preview of the two-step daily check-in. */
function CheckInPreview() {
  return (
    <div className="flex w-full flex-col gap-2 text-left">
      {[
        { n: 1, label: 'Record your sprouts', extra: <Sprouts count={3} total={5} size="sm" /> },
        { n: 2, label: 'Write your journal entry', extra: <span className="text-caption text-muted">A few lines</span> },
      ].map(({ n, label, extra }) => (
        <Card key={n} variant="outline" className="flex items-center gap-3 !py-3">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-olive-tint text-label text-olive">{n}</span>
          <span className="flex-1 text-label text-ink">{label}</span>
          {extra}
        </Card>
      ))}
    </div>
  )
}

/**
 * Three-slide intro shown after sign-up (and from the Help button): what a
 * daily check-in is, what sprouts mean, then a nudge into the first check-in.
 */
export function Onboarding() {
  const { reset, go } = useNav()
  const [step, setStep] = useState(0)
  const [sprouts, setSprouts] = useState(3)

  const finish = () => reset('home')
  const firstCheckIn = () => {
    reset('home')
    go('newJournal')
  }

  const slides = [
    <Slide key="welcome" art={<img src={seedPacket} alt="" className="size-32" />} title="Welcome to Seedling">
      A gentle way to plan around how you actually feel. It takes one quick check-in a day.
    </Slide>,
    <Slide
      key="sprouts"
      title="Sprouts are your energy"
      art={
        <div className="flex flex-col items-center gap-3">
          <Sprouts count={sprouts} total={5} onSelect={setSprouts} size="lg" />
          <p className="text-label text-olive">{ENERGY_HINTS[sprouts - 1]}</p>
        </div>
      }
    >
      Sprouts show how much energy you have today for tasks, events and everything else on your plate.
      <span className="mt-2 block text-label text-ink">Tap the sprouts to try it.</span>
    </Slide>,
    <Slide key="daily" art={<CheckInPreview />} title="Check in once a day">
      Each day, record your sprouts and write one journal entry. Over time, you’ll see what gives you energy and
      what drains it.
    </Slide>,
  ]
  const last = step === slides.length - 1

  return (
    <Screen
      tone="canvas"
      top={
        <div className="-mr-2 flex h-11 items-center justify-end">
          {!last && <TextLink onClick={finish}>Skip</TextLink>}
        </div>
      }
      bottom={
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-2" aria-label={`Step ${step + 1} of ${slides.length}`}>
            {slides.map((_, i) => (
              <span
                key={i}
                className={cx('h-2 rounded-full transition-all', i === step ? 'w-6 bg-olive' : 'w-2 bg-line')}
              />
            ))}
          </div>
          {last ? (
            <>
              <Button onClick={firstCheckIn}>Do my first check-in</Button>
              <div className="-my-2">
                <TextLink onClick={finish}>Maybe later</TextLink>
              </div>
            </>
          ) : (
            <div className="grid w-full grid-cols-[auto_1fr] gap-3">
              {step > 0 && (
                <Button variant="secondary" className="!w-auto" onClick={() => setStep(step - 1)}>
                  Back
                </Button>
              )}
              <Button className={cx(step === 0 && 'col-span-2')} onClick={() => setStep(step + 1)}>
                Next
              </Button>
            </div>
          )}
        </div>
      }
    >
      {slides[step]}
    </Screen>
  )
}
