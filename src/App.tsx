import portrait from '@/imports/photo_2026-11-22_17-38-49.jpg'
import HowIThink from './HowIThink'
import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  WorkSection,
} from './PortfolioSections'

type NavItem = {
  label: string
  href: string
}

const navItems: NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Resume', href: '#resume' },
  { label: 'How I think', href: '#how-i-think' },
  { label: 'Contact', href: '#contact' },
]

const sunNote = ["hi, I'm", 'Melat!', "let's chat"]

function SunLogo() {
  const rays = Array.from({ length: 10 }, (_, index) => index * 36)

  return (
    <a className="logo" href="#top" aria-label="Melat, back to top">
      <span className="sun-track" aria-hidden="true">
        <span className="sun-scale">
          <svg className="sun-svg" viewBox="-50 -50 100 100">
            <g className="sun-rays">
              {rays.map((degrees) => (
                <line
                  key={degrees}
                  x1="0"
                  y1="-34"
                  x2="0"
                  y2={degrees % 72 === 0 ? '-46' : '-41'}
                  transform={`rotate(${degrees})`}
                />
              ))}
            </g>
            <path
              className="sun-body"
              d="M0,-27 C14,-28 27,-15 27,-1 C28,14 15,27 0,27 C-15,28 -27,14 -27,0 C-28,-15 -14,-26 0,-27 Z"
            />
            <g className="sun-note">
              {sunNote.map((line, index) => (
                <text key={line} x="0" y={-8 + index * 11} textAnchor="middle">
                  {line}
                </text>
              ))}
            </g>
          </svg>
        </span>
      </span>
      <span className="logo-name">melat</span>
    </a>
  )
}

export default function App() {
  return (
    <>
      <div className="page" id="top">
        <header className="header">
          <SunLogo />
          <nav className="nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        <main className="hero">
          <section className="copy" aria-labelledby="hero-title">
            <p className="eyebrow">Designer · data storyteller · builder</p>
            <h1 className="title" id="hero-title">
              I design <span className="accent">clarity</span>
              <br />
              for things that feel
              <br />
              complicated.
            </h1>

            <p className="lede">
              I’m Melat. I started in animation, studied computer science, and have worked across
              design, data, code, and communication. The tools change, but the question stays the
              same: <strong>what does someone need to understand, and how do I get them there?</strong>
            </p>

            <div className="actions">
              <a href="#work" className="button button-solid">
                See the work
              </a>
              <a href="#how-i-think" className="button button-outline">
                How I think
              </a>
            </div>
          </section>

          <section className="polaroid-wrap" aria-label="Portrait of Melat">
            <figure className="polaroid">
              <span className="tape">hehe</span>
              <div className="photo">
                <img src={portrait} alt="Melat smiling" />
              </div>
              <figcaption>sunny me, smiley me</figcaption>
            </figure>
            <span className="portrait-doodle" aria-hidden="true">
              always curious
            </span>
          </section>
        </main>
      </div>
      <WorkSection />
      <AboutSection />
      <ExperienceSection />
      <HowIThink />
      <ContactSection />
    </>
  )
}
