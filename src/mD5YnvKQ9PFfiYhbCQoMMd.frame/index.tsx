import React, { useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  Search,
  PenTool,
  Layers,
  Users,
  BarChart3,
  MessageSquare,
} from 'lucide-react'

type Props = Partial<typeof args>

export default function Homepage(props: Props) {
  const { designerName, headline, subheading, email, location } = { ...args, ...props }
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-full bg-canvas font-sans text-ink">
      {/* Skip link for keyboard users */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>

      {/* ================================================================
          1. TOP NAVIGATION — sticky, name left, links right,
             hamburger toggle below the md breakpoint
          ================================================================ */}
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
        <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="/" className="whitespace-nowrap text-base font-semibold tracking-tight">
            {designerName}
          </a>

          <ul className="hidden items-center gap-8 text-sm md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-body transition-colors duration-150 hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="-mr-2 flex h-10 w-10 items-center justify-center rounded-md md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </nav>

        {/* Mobile menu panel */}
        <div id="mobile-menu" hidden={!menuOpen} className="border-t border-line md:hidden">
          <ul className="flex flex-col px-5 py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-base text-body hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <main id="main">
        {/* ================================================================
            2. HERO — fills the first viewport, scroll cue at the bottom
            ================================================================ */}
        <section
          aria-labelledby="hero-heading"
          className="relative mx-auto flex min-h-[calc(100dvh-4rem)] max-w-6xl flex-col justify-center px-5 py-24 sm:px-8"
        >
          <p className="mb-6 text-sm text-subtle">UX / Product Designer · {location}</p>
          <h1
            id="hero-heading"
            className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {headline}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-body sm:text-xl">{subheading}</p>

          <a
            href="#projects"
            className="group absolute bottom-10 left-5 flex items-center gap-3 text-sm text-subtle transition-colors duration-150 hover:text-ink sm:left-8"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line group-hover:border-line-strong">
              <ArrowDown size={16} className="animate-nudge" aria-hidden />
            </span>
            Scroll to explore
          </a>
        </section>

        {/* ================================================================
            3. PROJECTS — 1-2-1 bento grid
            ================================================================ */}
        <section id="projects" aria-labelledby="projects-heading" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHeading id="projects-heading" title="Selected projects" lede="Four case studies from coursework, a design sprint and an internship." />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            <PrimaryCard project={PROJECTS[0]} eager />
            <SecondaryCard project={PROJECTS[1]} />
            <SecondaryCard project={PROJECTS[2]} />
            <PrimaryCard project={PROJECTS[3]} />
          </div>
        </section>

        {/* ================================================================
            4. STRENGTHS — 3×2 grid (2 cols tablet, 1 col mobile)
            ================================================================ */}
        <section aria-labelledby="strengths-heading" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <SectionHeading id="strengths-heading" title="What I bring" lede="The parts of the process I'm strongest in, and keep practising." />
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {STRENGTHS.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex flex-col rounded-xl border border-line bg-surface p-6 sm:p-7">
                  <Icon size={22} strokeWidth={1.5} aria-hidden className="text-ink" />
                  <h3 className="mt-5 text-base font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================================================================
            5. RECOMMENDATIONS — 3 text-only quote cards
            ================================================================ */}
        <section aria-labelledby="recs-heading" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <SectionHeading id="recs-heading" title="Kind words" lede="From people I've worked and studied with." />
            <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {RECOMMENDATIONS.map((rec) => (
                <li key={rec.name} className="flex">
                  <figure className="flex w-full flex-col rounded-xl border border-line bg-surface p-6 sm:p-7">
                    <blockquote className="text-base leading-relaxed text-ink">“{rec.quote}”</blockquote>
                    <figcaption className="mt-auto border-t border-line pt-5 text-sm">
                      <span className="block font-semibold">{rec.name}</span>
                      <span className="block text-subtle">
                        {rec.role}, {rec.company}
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      {/* ================================================================
          6. FOOTER — contact left, links right, copyright bar
          ================================================================ */}
      <footer className="border-t border-line bg-surface">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 py-16 sm:px-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Let's work together</h2>
            <address className="mt-6 space-y-2 not-italic">
              <a href={`mailto:${email}`} className="block text-lg underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                {email}
              </a>
              <p className="text-sm text-subtle">{location}</p>
            </address>
          </div>

          <nav aria-label="External links" className="md:justify-self-end">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm md:grid-cols-1">
              {EXTERNAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : { download: true })}
                    className="group inline-flex items-center gap-1.5 whitespace-nowrap text-body hover:text-ink"
                  >
                    {link.label}
                    <ArrowUpRight size={14} aria-hidden className="text-subtle group-hover:text-ink" />
                    {link.external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="border-t border-line">
          <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-subtle sm:px-8">
            © {new Date().getFullYear()} {designerName}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

/* ==================================================================
   SHARED PIECES
   ================================================================== */

function SectionHeading({ id, title, lede }: { id: string; title: string; lede: string }) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-14">
      <h2 id={id} className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-base text-body">{lede}</p>
    </div>
  )
}

/** Fixed-ratio image with shimmer skeleton until it loads; lazy below the fold. */
function ProjectImage({ src, alt, eager, className = '' }: { src: string; alt: string; eager?: boolean; className?: string }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={`relative aspect-[4/3] overflow-hidden bg-muted ${loaded ? '' : 'skeleton'} ${className}`}>
      <img
        src={src}
        alt={alt}
        width={1200}
        height={900}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-[transform,opacity] duration-300 ease-[var(--ease-out-strong)] group-hover:scale-[1.03] ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Project details">
      {tags.map((t) => (
        <li key={t} className="whitespace-nowrap rounded-full border border-line bg-muted px-3 py-1 text-xs text-body">
          {t}
        </li>
      ))}
    </ul>
  )
}

const CARD_BASE =
  'group flex overflow-hidden rounded-2xl border border-line bg-surface transition-[transform,border-color,box-shadow] duration-200 ease-[var(--ease-out-strong)] hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.15)]'

/* Primary card: image left / text right on desktop, stacked below lg */
function PrimaryCard({ project, eager }: { project: Project; eager?: boolean }) {
  return (
    <a href={project.href} className={`${CARD_BASE} flex-col md:col-span-2 lg:flex-row`}>
      <ProjectImage src={project.image} alt={project.alt} eager={eager} className="lg:w-[58%] lg:shrink-0" />
      <div className="flex flex-1 flex-col p-6 sm:p-8 lg:p-10">
        <p className="text-sm text-subtle">{project.kicker}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{project.title}</h3>
        <p className="mt-4 text-base leading-relaxed text-body">{project.summary}</p>
        <div className="mt-auto pt-8">
          <Tags tags={project.tags} />
          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
            Read case study <ArrowUpRight size={16} aria-hidden />
          </span>
        </div>
      </div>
    </a>
  )
}

/* Secondary card: image on top, text below */
function SecondaryCard({ project }: { project: Project }) {
  return (
    <a href={project.href} className={`${CARD_BASE} flex-col`}>
      <ProjectImage src={project.image} alt={project.alt} />
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-sm text-subtle">{project.kicker}</p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{project.title}</h3>
        <p className="mt-3 text-base leading-relaxed text-body">{project.summary}</p>
        <div className="mt-auto pt-6">
          <Tags tags={project.tags} />
        </div>
      </div>
    </a>
  )
}

/* ==================================================================
   CONTROLS — copy you can edit from the canvas
   ================================================================== */

export const args = {
  designerName: 'Maya Lindqvist',
  headline: 'I design calm, clear products for moments that feel complicated.',
  subheading:
    'Recent MSc Human–Computer Interaction graduate. I turn messy research into simple flows, and test them until they hold up.',
  email: 'hello@mayalindqvist.design',
  location: 'Edinburgh, UK',
}

export const argTypes = {
  designerName: { control: 'text' },
  headline: { control: 'text' },
  subheading: { control: 'text' },
  email: { control: 'text' },
  location: { control: 'text' },
}

/* ==================================================================
   CONTENT — edit project, strength and quote copy here
   ================================================================== */

type Project = {
  href: string
  kicker: string
  title: string
  summary: string
  tags: string[]
  image: string
  alt: string
}

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'About Me', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const PROJECTS: Project[] = [
  {
    href: '/project-1',
    kicker: 'Fintech · Mobile onboarding',
    title: 'Halving drop-off in a banking app’s first five minutes',
    summary:
      'Redesigned identity checks and account setup for a challenger bank. Usability tests with 14 first-time users shaped a flow that cut abandonment from 41% to 19% in the prototype.',
    tags: ['Role: UX Designer', 'Internship', '2024'],
    image: 'https://cdn.magicpatterns.com/patterns/generated-images/f4cdb9f8-49b4-4133-8d6b-c59dc5e8bea8.jpg',
    alt: 'Three phone screens showing the redesigned onboarding: welcome, biometric setup and account dashboard.',
  },
  {
    href: '/project-2',
    kicker: 'Healthcare · Web dashboard',
    title: 'Clinic scheduling for front-desk staff',
    summary: 'A booking view that lets receptionists rebook a cancelled slot in three clicks instead of nine.',
    tags: ['Role: Product Designer', '2024'],
    image: 'https://cdn.magicpatterns.com/patterns/generated-images/19e612b9-9397-43d6-98ee-b41833cae2a8.jpg',
    alt: 'Laptop showing a clinic scheduling dashboard with a weekly calendar and patient queue.',
  },
  {
    href: '/project-3',
    kicker: 'Research · Design sprint',
    title: 'Why students skip the library app',
    summary: 'Twelve interviews and a diary study that reframed a feature request into a study-space finder.',
    tags: ['Role: UX Researcher', '2023'],
    image: 'https://cdn.magicpatterns.com/patterns/generated-images/b1abffa2-8e10-416c-98dc-5b06fe5ce211.jpg',
    alt: 'Affinity map of sticky notes on a wall, with wireframe sketches on the desk below.',
  },
  {
    href: '/project-4',
    kicker: 'Mobility · Thesis project',
    title: 'A trip planner that plans for delays',
    summary:
      'My MSc thesis: a transit app that surfaces backup routes before a connection is missed. Co-designed with commuters and validated in a two-week field study with 22 participants.',
    tags: ['Role: Lead Designer', 'MSc Thesis', '2025'],
    image: 'https://cdn.magicpatterns.com/patterns/generated-images/c345116a-1458-43e0-9604-1d48f5475079.jpg',
    alt: 'Phone showing a trip planner with a route map and a step-by-step journey timeline.',
  },
]

const STRENGTHS = [
  {
    icon: Search,
    title: 'User research',
    body: 'Interviews, diary studies and contextual inquiry, planned around the decision the team actually needs to make.',
  },
  {
    icon: PenTool,
    title: 'Interaction design',
    body: 'Flows and states thought through end to end, including the empty, error and edge cases.',
  },
  {
    icon: Layers,
    title: 'Prototyping',
    body: 'From paper to high-fidelity Figma prototypes, at whatever fidelity answers the question fastest.',
  },
  {
    icon: Users,
    title: 'Usability testing',
    body: 'Moderated and unmoderated sessions, with findings turned into prioritised, actionable changes.',
  },
  {
    icon: BarChart3,
    title: 'Data-informed design',
    body: 'Comfortable reading funnels and survey data to find where people struggle, then designing for it.',
  },
  {
    icon: MessageSquare,
    title: 'Collaboration',
    body: 'Clear handoffs and design critiques that keep engineers and product managers in the loop early.',
  },
]

const RECOMMENDATIONS = [
  {
    quote:
      'Maya asked the questions nobody else on the team thought to ask. Her onboarding research changed our roadmap for the quarter.',
    name: 'Daniel Okafor',
    role: 'Senior Product Manager',
    company: 'Northlight Bank',
  },
  {
    quote:
      'Rare for a graduate: she runs a usability session calmly, synthesises quickly, and presents findings engineers actually act on.',
    name: 'Priya Raman',
    role: 'Lead UX Designer',
    company: 'Northlight Bank',
  },
  {
    quote:
      'Her thesis was one of the most rigorous I have supervised, and the prototype was genuinely a pleasure to use.',
    name: 'Dr. Ewan MacLeod',
    role: 'Lecturer in HCI',
    company: 'University of Edinburgh',
  },
]

const EXTERNAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', external: true },
  { label: 'Dribbble', href: 'https://dribbble.com/', external: true },
  { label: 'GitHub', href: 'https://github.com/', external: true },
  { label: 'Download CV', href: '/cv.pdf', external: false },
]
