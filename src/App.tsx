import { useId, useRef, useState, type FormEvent } from 'react'

const PHONE_DISPLAY = '(253) 848-3517'
const PHONE_HREF = 'tel:+12538483517'
const EMAIL = 'service@valleyfurnace.com'
const EMAIL_HREF = 'mailto:service@valleyfurnace.com'
const ADDRESS = '7818 River Rd E, Puyallup, WA 98371'

const SERVICES = [
  {
    title: 'Furnace repair',
    body: 'If the furnace is not heating, is cycling on and off, or is making unusual noise, Valley Furnace can diagnose the problem and repair residential heating equipment.',
  },
  {
    title: 'Furnace maintenance',
    body: 'Routine maintenance helps keep a home furnace running through the heating season. Call to schedule a visit for inspection and upkeep.',
  },
  {
    title: 'Furnace replacement',
    body: 'When a furnace is no longer practical to repair, Valley Furnace can replace it. Call to talk through the equipment in the house and what replacement involves.',
  },
] as const

const SERVICE_OPTIONS = [
  { value: 'repair', label: 'Furnace repair' },
  { value: 'maintenance', label: 'Furnace maintenance' },
  { value: 'replacement', label: 'Furnace replacement' },
  { value: 'other', label: 'Something else' },
] as const

type FormStatus = 'idle' | 'submitted'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Services />
        <TrustLocation />
        <RequestForm />
      </main>
      <Footer />
      <div className="mobile-call-bar">
        <a className="call-btn w-full" href={PHONE_HREF}>
          Call {PHONE_DISPLAY}
        </a>
      </div>
    </>
  )
}

function Header() {
  return (
    <header className="site-header">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between md:gap-8 md:px-8">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#main"
            className="font-serif text-[1.2rem] font-semibold tracking-tight text-hearth no-underline"
          >
            Valley Furnace
          </a>
        </div>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a className="nav-link" href="#services">
            Services
          </a>
          <a className="nav-link" href="#location">
            Location
          </a>
          <a className="nav-link" href="#request">
            Request service
          </a>
          <a className="call-btn hidden md:inline-flex" href={PHONE_HREF}>
            Call {PHONE_DISPLAY}
          </a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-copy mx-auto max-w-6xl px-5 py-9 md:px-8 md:py-24">
        <p className="preview-note hero-preview-note mb-6 text-[0.95rem] md:mb-8">
          Working website preview prepared for Valley Furnace.
        </p>
        <h1
          id="hero-heading"
          className="max-w-3xl text-[2rem] text-linen md:text-[3.35rem]"
        >
          Furnace repair, maintenance, and replacement in Puyallup
        </h1>
        <p className="mt-5 max-w-xl text-[1.125rem] leading-relaxed text-[color-mix(in_srgb,var(--color-linen)_88%,transparent)] md:mt-6">
          Valley Furnace is a heating contractor at {ADDRESS}, serving Puyallup,
          Sumner, Tacoma, and surrounding Pierce County communities.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
          <a className="call-btn" href={PHONE_HREF}>
            Call {PHONE_DISPLAY}
          </a>
          <a className="ghost-btn" href="#request">
            Request service
          </a>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="bg-linen" aria-labelledby="services-heading">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="max-w-2xl">
          <h2 id="services-heading" className="section-title text-[2rem] md:text-[2.5rem]">
            Heating services
          </h2>
          <p className="mt-4 text-muted">
            Residential heating repair, maintenance, and furnace replacement for
            homes in the Puyallup area.
          </p>
        </div>
        <div className="mt-10">
          {SERVICES.map((service) => (
            <article key={service.title} className="service-row">
              <h3 className="font-serif text-[1.45rem] font-semibold text-hearth">
                {service.title}
              </h3>
              <p className="max-w-2xl text-ink">{service.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function TrustLocation() {
  return (
    <section
      id="location"
      className="trust-panel"
      aria-labelledby="location-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-end md:gap-16 md:px-8 md:py-24">
        <div>
          <p className="rating-figure text-[5.5rem] md:text-[7.5rem]">4.8</p>
          <p className="mt-4 max-w-sm text-[1.125rem] text-ink">
            Stars across 156 Google Maps reviews.
          </p>
        </div>
        <div>
          <h2 id="location-heading" className="section-title text-[2rem] md:text-[2.5rem]">
            Shop on River Road East
          </h2>
          <p className="mt-5 text-[1.125rem]">{ADDRESS}</p>
          <p className="mt-3 max-w-lg text-muted">
            Serving Puyallup, Sumner, Tacoma, and surrounding Pierce County
            communities.
          </p>
          <p className="mt-6 flex flex-col gap-2 sm:flex-row sm:gap-6">
            <a className="font-semibold text-ember-dark underline-offset-4 hover:underline" href={PHONE_HREF}>
              {PHONE_DISPLAY}
            </a>
            <a
              className="font-semibold text-ember-dark underline-offset-4 hover:underline"
              href={EMAIL_HREF}
            >
              {EMAIL}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

function RequestForm() {
  const formId = useId()
  const headingId = `${formId}-heading`
  const statusRef = useRef<HTMLHeadingElement>(null)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [submittedName, setSubmittedName] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      const firstInvalid = form.querySelector<HTMLElement>(':invalid')
      firstInvalid?.focus()
      return
    }

    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    setSubmittedName(name)
    setStatus('submitted')
    queueMicrotask(() => statusRef.current?.focus())
  }

  return (
    <section id="request" className="bg-paper" aria-labelledby={headingId}>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-16 md:px-8 md:py-24">
        <div>
          <h2 id={headingId} className="section-title text-[2rem] md:text-[2.5rem]">
            Request service
          </h2>
          <p className="mt-4 max-w-md text-muted">
            Use this preview form to see how a service request could look. To
            reach Valley Furnace now, call {PHONE_DISPLAY} or email {EMAIL}.
          </p>
        </div>

        {status === 'submitted' ? (
          <div className="bg-linen p-6 md:p-8" role="status">
            <h3
              ref={statusRef}
              tabIndex={-1}
              className="font-serif text-[1.6rem] font-semibold text-hearth"
            >
              Preview request recorded
            </h3>
            <p className="mt-4">
              {submittedName ? `${submittedName}, this` : 'This'} form is a
              client-side preview and did not send a message. Call{' '}
              <a className="font-semibold text-ember-dark underline-offset-4 hover:underline" href={PHONE_HREF}>
                {PHONE_DISPLAY}
              </a>{' '}
              or email{' '}
              <a
                className="font-semibold text-ember-dark underline-offset-4 hover:underline"
                href={EMAIL_HREF}
              >
                {EMAIL}
              </a>{' '}
              to contact Valley Furnace directly.
            </p>
            <button
              type="button"
              className="call-btn mt-6"
              onClick={() => {
                setStatus('idle')
                setSubmittedName('')
              }}
            >
              Start another preview
            </button>
          </div>
        ) : (
          <form
            className="grid gap-5"
            aria-labelledby={headingId}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="field">
              <label htmlFor={`${formId}-name`}>
                Name <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${formId}-name`}
                name="name"
                type="text"
                autoComplete="name"
                required
                enterKeyHint="next"
              />
            </div>
            <div className="field">
              <label htmlFor={`${formId}-phone`}>
                Phone <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${formId}-phone`}
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                required
                enterKeyHint="next"
              />
            </div>
            <div className="field">
              <label htmlFor={`${formId}-email`}>
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${formId}-email`}
                name="email"
                type="email"
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                required
                enterKeyHint="next"
              />
            </div>
            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-2 font-semibold">
                Service needed <span aria-hidden="true">*</span>
              </legend>
              <div className="grid gap-1">
                {SERVICE_OPTIONS.map((option, index) => (
                  <label key={option.value} className="choice">
                    <input
                      type="radio"
                      name="service"
                      value={option.value}
                      required={index === 0}
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="field">
              <label htmlFor={`${formId}-message`}>How can we help?</label>
              <textarea
                id={`${formId}-message`}
                name="message"
                rows={5}
                enterKeyHint="done"
              />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
              <button className="call-btn" type="submit">
                Preview Request
              </button>
              <p className="preview-note max-w-sm sm:pt-2">
                This form is a client-side preview. Call {PHONE_DISPLAY} or
                email {EMAIL} to reach Valley Furnace directly.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-hearth text-linen">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1.2fr_1fr] md:px-8 md:py-16">
        <div>
          <p className="font-serif text-[1.35rem] font-semibold">Valley Furnace</p>
          <p className="mt-3 max-w-md text-[color-mix(in_srgb,var(--color-linen)_82%,transparent)]">
            Heating and furnace contractor at {ADDRESS}.
          </p>
          <p className="preview-note mt-6 text-[color-mix(in_srgb,var(--color-linen)_68%,transparent)]">
            Working website preview prepared for Valley Furnace.
          </p>
        </div>
        <div className="grid gap-3">
          <a className="text-linen underline-offset-4 hover:underline" href={PHONE_HREF}>
            {PHONE_DISPLAY}
          </a>
          <a className="text-linen underline-offset-4 hover:underline" href={EMAIL_HREF}>
            {EMAIL}
          </a>
          <p className="text-[color-mix(in_srgb,var(--color-linen)_82%,transparent)]">
            {ADDRESS}
          </p>
        </div>
      </div>
    </footer>
  )
}
