import { useEffect, useRef, useState } from 'react'

const PATH_COLOR = '#4150b8'
const TRACK_COLOR = '#d3d4e8'

type Step = {
  n: string
  title: string
  body: string
  question: string
}

const steps: Step[] = [
  {
    n: '01',
    title: 'I get curious about the brief',
    body: 'Before I make anything, I want to know what’s behind the ask. A request usually carries a bigger need, and finding it early means we solve the right thing, not just the first thing.',
    question: 'What are we really trying to fix?',
  },
  {
    n: '02',
    title: 'I look at what’s already there',
    body: 'Often the answer already exists and just isn’t easy to find. Before reaching for something new, I look at what people already use and what data we already have.',
    question: 'Is this already here, somewhere?',
  },
  {
    n: '03',
    title: 'I read confusion as a clue',
    body: 'When someone hesitates, backtracks, or asks what something means, that’s the work talking. It tells me where to look next, and it isn’t their mistake.',
    question: 'Where does someone get stuck?',
  },
  {
    n: '04',
    title: 'I untangle before I make',
    body: 'Working with financial and humanitarian data taught me that clarity comes before polish. I sort what matters from what’s just there, then choose the format, whether that’s a dashboard, a poster, a screen, or a story.',
    question: 'What can we take away?',
  },
]

const STEP_HEIGHT = 200
const LEFT_X = 12
const RIGHT_X = 192
const pinX = (index: number) => (index % 2 === 0 ? LEFT_X : RIGHT_X)
const pinY = (index: number) => 20 + STEP_HEIGHT * index
const PATH = [
  `M${LEFT_X},${pinY(0)}`,
  `C${LEFT_X},${pinY(0) + 100} ${RIGHT_X},${pinY(0) + 100} ${RIGHT_X},${pinY(1)}`,
  `C${RIGHT_X},${pinY(1) + 100} ${LEFT_X},${pinY(1) + 100} ${LEFT_X},${pinY(2)}`,
  `C${LEFT_X},${pinY(2) + 100} ${RIGHT_X},${pinY(2) + 100} ${RIGHT_X},${pinY(3)}`,
  `C${RIGHT_X},${pinY(3) + 100} ${LEFT_X},${pinY(3) + 100} ${LEFT_X},${pinY(3) + 200}`,
].join(' ')
const VIEW_HEIGHT = pinY(3) + 220

type MiniSunProps = {
  x: number
  y: number
  size: number
  lit: boolean
  delay: number
}

function MiniSun({ x, y, size, lit, delay }: MiniSunProps) {
  return (
    <svg
      className={`mini-sun ${lit ? 'is-lit' : ''}`}
      style={{ left: x, top: y, width: size, height: size, animationDelay: `${delay}s` }}
      viewBox="-30 -30 60 60"
      aria-hidden="true"
    >
      <g className="mini-rays">
        {Array.from({ length: 8 }, (_, index) => (
          <line
            key={index}
            x1="0"
            y1="-19"
            x2="0"
            y2="-26"
            transform={`rotate(${index * 45})`}
          />
        ))}
      </g>
      <path d="M0,-14 C8,-15 15,-8 15,0 C15,8 8,15 0,15 C-8,15 -15,8 -15,0 C-15,-8 -8,-14 0,-14 Z" />
    </svg>
  )
}

export default function HowIThink() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const pathRef = useRef<SVGPathElement | null>(null)
  const [pathLength, setPathLength] = useState(1)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength())
    }
  }, [])

  useEffect(() => {
    let animationFrame = 0

    const update = () => {
      const section = sectionRef.current
      if (!section) return

      const rect = section.getBoundingClientRect()
      const focusLine = window.innerHeight * 0.55
      const firstStep = rect.top + 190
      const span = STEP_HEIGHT * (steps.length - 1)
      const nextProgress = (focusLine - firstStep) / span
      setProgress(Math.min(1, Math.max(0, nextProgress)))
    }

    const handleScroll = () => {
      cancelAnimationFrame(animationFrame)
      animationFrame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const drawn = (progress * 3) / 4
  const active = Math.min(steps.length - 1, Math.floor(progress * 3 + 0.02))

  return (
    <section className="hit" ref={sectionRef} id="how-i-think">
      <div className="hit-heading">
        <p className="hit-kicker">the questions in my head while I work</p>
        <h2 className="hit-title">
          How I think
        </h2>
      </div>

      <div className="hit-grid">
        <div className="hit-visual" style={{ height: VIEW_HEIGHT }}>
          <svg
            viewBox={`0 0 220 ${VIEW_HEIGHT}`}
            width="220"
            height={VIEW_HEIGHT}
            className="hit-svg"
            aria-hidden="true"
          >
            <path
              d={PATH}
              fill="none"
              stroke={TRACK_COLOR}
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              ref={pathRef}
              d={PATH}
              fill="none"
              stroke={PATH_COLOR}
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={pathLength}
              strokeDashoffset={pathLength * (1 - drawn)}
              className="hit-drawn-path"
            />
            {steps.map((step, index) => {
              const reached = index <= active

              return (
                <g className={`hit-pin ${reached ? 'is-reached' : ''}`} key={step.n}>
                  <line
                    x1={pinX(index)}
                    y1={pinY(index) + 4}
                    x2={pinX(index)}
                    y2={pinY(index) + 26}
                  />
                  <circle cx={pinX(index)} cy={pinY(index) - 6} r="9" />
                </g>
              )
            })}
          </svg>

          {steps.map((step, index) => (
            <span
              key={step.n}
              className={`hit-question ${index <= active ? 'is-visible' : ''}`}
              style={{
                left: index % 2 === 0 ? -105 : pinX(index) + 125,
                top: pinY(index) - 30,
              }}
            >
              {step.question}
            </span>
          ))}

          <MiniSun x={292} y={110} size={52} lit={active >= 0} delay={0} />
          <MiniSun x={-8} y={440} size={34} lit={active >= 2} delay={1.2} />
          <MiniSun x={330} y={690} size={44} lit={active >= 3} delay={2.1} />
        </div>

        <ol className="hit-steps">
          {steps.map((step, index) => {
            const isActive = index <= active

            return (
              <li
                key={step.n}
                className={`hit-step ${isActive ? 'is-active' : ''}`}
                style={{ minHeight: STEP_HEIGHT }}
              >
                <span className="hit-step-number">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
