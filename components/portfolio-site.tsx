'use client'

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Cloud,
  Code2,
  Copy,
  Cpu,
  Download,
  FolderKanban,
  GitBranch,
  Globe2,
  Home,
  Layers,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Route,
  Server,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type ThemeMode = 'dark' | 'light'

function readTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'dark'
  const attr = document.documentElement.getAttribute('data-theme')
  return attr === 'light' ? 'light' : 'dark'
}

function applyTheme(theme: ThemeMode) {
  document.documentElement.setAttribute('data-theme', theme)
  try {
    localStorage.setItem('theme', theme)
  } catch {
    /* ignore */
  }
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', theme === 'light' ? '#f6f5f2' : '#0b0d10')
}
import { ArchitectureExplorer } from '@/components/architecture-explorer'
import { CobratickDemo } from '@/components/cobratick-demo'
import { QatuHyperframe } from '@/components/qatu-hyperframe'
import {
  caseStudies,
  cobratick,
  cobratickArchitectureMap,
  contactIntents,
  education,
  experiences,
  infraCapabilities,
  mobileDockItems,
  navItems,
  profile,
  profileIndicators,
  qatu,
  qatuArchitectureMap,
  services,
  skillCategories,
} from '@/data/portfolio'

const serviceIcons = {
  fullstack: Layers,
  backend: Server,
  frontend: Code2,
  cloud: Cloud,
  architecture: Cpu,
  mvp: Sparkles,
} as const

const mobileDockIcons = {
  inicio: Home,
  proyectos: FolderKanban,
  trayectoria: Route,
  contacto: MessageCircle,
} as const

export function PortfolioSite() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)
  const [activeSection, setActiveSection] = useState('inicio')
  const [cvOpen, setCvOpen] = useState(false)
  const [archTarget, setArchTarget] = useState<'qatu' | 'cobratick' | null>(null)
  const [theme, setTheme] = useState<ThemeMode>('dark')
  const [dockHidden, setDockHidden] = useState(false)
  const lastScrollY = useRef(0)
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
  const cvHref = `${basePath}${profile.cvPath}`
  const dockVisible = !cvOpen && !archTarget && !menuOpen
  const archMap =
    archTarget === 'qatu'
      ? qatuArchitectureMap
      : archTarget === 'cobratick'
        ? cobratickArchitectureMap
        : null

  useEffect(() => {
    setTheme(readTheme())
  }, [])

  useEffect(() => {
    if (!cvOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCvOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [cvOpen])

  useEffect(() => {
    const sectionIds = ['inicio', 'sobre-mi', 'stack', 'proyectos', 'servicios', 'trayectoria', 'contacto']
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node))

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  async function copyValue(value: string, field: 'email' | 'phone', fallbackHref: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      window.setTimeout(() => setCopiedField((current) => (current === field ? null : current)), 2200)
    } catch {
      window.location.href = fallbackHref
    }
  }

  function navClass(href: string) {
    const id = href.replace('#', '')
    return activeSection === id ? 'is-active' : undefined
  }

  function toggleTheme() {
    const next: ThemeMode = readTheme() === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    setTheme(next)
  }

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen])

  useEffect(() => {
    lastScrollY.current = window.scrollY

    function onScroll() {
      const current = window.scrollY
      const delta = current - lastScrollY.current

      if (current < 24) {
        setDockHidden(false)
      } else if (delta > 8) {
        setDockHidden(true)
      } else if (delta < -8) {
        setDockHidden(false)
      }

      lastScrollY.current = current
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function dockItemActive(match: readonly string[]) {
    return match.includes(activeSection)
  }

  return (
    <main className="has-mobile-dock">
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label={`${profile.fullName}, inicio`}>
          {profile.initials}
          <span>.</span>
        </a>
        <a className="header-status" href="#contacto">
          <span className="status-light" /> {profile.availability}
        </a>
        <div className="header-tools">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
            title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegación principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={navClass(item.href)}
              onClick={() => setMenuOpen(false)}
            >
              <span>{item.index}</span>// {item.label}
            </a>
          ))}
          <a
            className={`nav-contact ${activeSection === 'contacto' ? 'is-active' : ''}`}
            href="#contacto"
            onClick={() => setMenuOpen(false)}
          >
            // contact <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-kicker">
          <span className="eyebrow">{profile.title}</span>
          <span className="hero-location">
            <Globe2 size={13} /> {profile.location}
          </span>
        </div>

        <div className="hero-content">
          <div className="hero-copy">
            <p className="hero-role">{profile.titleExtended}</p>
            <h1 className="hero-brand">
              {profile.heroBrand}
              <span className="lime-period">.</span>
            </h1>
            <p className="hero-headline">
              Diseño y construyo <span className="outline-text">productos digitales</span> de
              principio a fin.
            </p>
            <p className="hero-lede">{profile.heroLede}</p>
            <div className="hero-actions">
              <a className="btn-primary" href="#proyectos">
                Ver proyectos <ArrowRight size={15} />
              </a>
              <a className="btn-secondary" href="#contacto">
                Hablemos de tu proyecto
              </a>
              <button type="button" className="btn-ghost" onClick={() => setCvOpen(true)}>
                <Download size={14} /> Descargar CV
              </button>
            </div>
          </div>

          <div
            className="hero-art"
            aria-hidden="true"
          >
            <div className="art-orbit orbit-a" />
            <div className="art-orbit orbit-b" />
            <div className="art-sun" />
            <div className="art-grid" />
            <div className="terminal-card">
              <div className="terminal-bar">
                <span />
                <span />
                <span />
                <small>~/jean-pierre/product</small>
              </div>
              <div className="terminal-code">
                <span className="code-muted">01</span>{' '}
                <span className="code-purple">const</span>{' '}
                <span className="code-ident">product</span> ={' '}
                <span className="code-purple">new</span>{' '}
                <span className="code-lime">SoftwareProduct</span>()
                <br />
                <span className="code-muted">02</span>{' '}
                <span className="code-ident">product</span>.
                <span className="code-lime">defineArchitecture</span>()
                <br />
                <span className="code-muted">03</span>{' '}
                <span className="code-ident">product</span>.
                <span className="code-lime">buildBackend</span>()
                <br />
                <span className="code-muted">04</span>{' '}
                <span className="code-ident">product</span>.
                <span className="code-lime">developFrontend</span>()
                <br />
                <span className="code-muted">05</span>{' '}
                <span className="code-ident">product</span>.
                <span className="code-lime">deployToCloud</span>()
                <span className="cursor">_</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-footer">
          <span>DESLIZA PARA EXPLORAR</span>
          <span className="scroll-line" />
          <a className="round-link" href="#sobre-mi" aria-label="Ir al perfil profesional">
            <ArrowDownRight size={22} />
          </a>
        </div>
      </section>

      <section className="intro-section" id="sobre-mi">
        <div className="section-label">
          <span>01</span>
          <span>PERFIL PROFESIONAL</span>
        </div>
        <div className="intro-main">
          <h2>
            {profile.aboutHeadline}
            <span>{profile.aboutHeadlineMuted}</span>
          </h2>
          <div className="intro-aside">
            <p>{profile.aboutDescription}</p>
            <a className="text-link" href="#trayectoria">
              Ver experiencia y educación <ArrowRight size={15} />
            </a>
          </div>
        </div>

        <div className="indicator-grid">
          {profileIndicators.map((item) => (
            <article className="indicator-card" key={item.label}>
              <strong>{item.label}</strong>
              <span>{item.detail}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="stack-section" id="stack">
        <div className="stack-block">
          <div className="stack-header">
            <div className="section-label">
              <span>02</span>
              <span>COMPETENCIAS TÉCNICAS</span>
            </div>
            <p className="stack-lead">
              Core con respaldo laboral, y un bloque explícito de tecnologías en práctica / producto.
            </p>
          </div>

          <div className="stack-rows">
            {skillCategories.map((category) => (
              <article className={`stack-row tier-${category.tier}`} key={category.id}>
                <div className="stack-row-label">
                  <h3>{category.label}</h3>
                  <span>{category.tier === 'core' ? 'Core' : 'Práctica'}</span>
                </div>
                <div className="stack-tags">
                  {category.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-projects" id="proyectos">
        <div className="section-heading">
          <div className="section-label">
            <span>03</span>
            <span>PROYECTOS DESTACADOS</span>
          </div>
          <p>
            Tres perspectivas: producto integral, arquitectura backend y capacidades de infraestructura respaldadas por
            experiencia real.
          </p>
        </div>

        <div className="project-group-label">
          <span>A</span>
          <strong>Product Development</strong>
        </div>

        <article className="featured-project">
          <div className="featured-copy">
            <span className="featured-status">{cobratick.status}</span>
            <h3>{cobratick.name}</h3>
            <p>{cobratick.description}</p>
            <p className="featured-problem">
              <strong>Problema.</strong> {cobratick.problem}
            </p>
            <ul className="featured-list">
              {cobratick.features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="featured-architecture">
              <strong>Arquitectura.</strong> {cobratick.architecture}
            </p>
            <div className="tag-list">
              {cobratick.stack.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="featured-links">
              <button
                type="button"
                className="text-link"
                onClick={() => setArchTarget('cobratick')}
              >
                Ver arquitectura <ArrowRight size={14} />
              </button>
              <a className="text-link" href="#contacto">
                Hablemos del producto <ArrowRight size={14} />
              </a>
            </div>
          </div>
          <CobratickDemo />
        </article>

        <article className="featured-project is-qatu">
          <div className="featured-copy">
            <span className="featured-status">{qatu.status}</span>
            <h3>{qatu.name}</h3>
            <p>{qatu.description}</p>
            <p className="featured-problem">
              <strong>Problema.</strong> {qatu.problem}
            </p>
            <ul className="featured-list">
              {qatu.features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="featured-architecture">
              <strong>Arquitectura.</strong> {qatu.architecture}
            </p>
            <div className="tag-list">
              {qatu.stack.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="featured-links">
              <button
                type="button"
                className="text-link"
                onClick={() => setArchTarget('qatu')}
              >
                Ver arquitectura <ArrowRight size={14} />
              </button>
              <a
                className="text-link"
                href={qatu.demoUrl}
                target="_blank"
                rel="noreferrer"
              >
                Abrir demo Q&apos;atu <ArrowUpRight size={14} />
              </a>
              <a className="text-link" href="#contacto">
                Hablemos del producto <ArrowRight size={14} />
              </a>
            </div>
            <p className="featured-note">{qatu.demoNote}</p>
          </div>
          <QatuHyperframe />
        </article>

        <div className="project-group-label">
          <span>B</span>
          <strong>Backend & Software Architecture</strong>
        </div>

        <div className="case-list">
          {caseStudies.map((project) => (
            <article className="case-row" key={project.number}>
              <div className="case-row-meta">
                <span>{project.organization}</span>
                <span>{project.type}</span>
              </div>
              <div className="case-row-body">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ul className="case-highlights">
                  {project.highlights.slice(0, 2).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="case-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="project-group-label">
          <span>C</span>
          <strong>Infrastructure & DevOps</strong>
        </div>
        <p className="infra-intro">
          Capacidades de infraestructura extraídas de implementaciones reales en los proyectos anteriores — sin casos
          inventados.
        </p>
        <div className="infra-grid">
          {infraCapabilities.map((item) => (
            <article className="infra-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <small>{item.evidence}</small>
            </article>
          ))}
        </div>

        <p className="github-line">
          Código público en{' '}
          <a href={profile.githubUrl} target="_blank" rel="noreferrer">
            {profile.githubLabel} <ArrowUpRight size={13} />
          </a>
        </p>
      </section>

      <section className="services-section" id="servicios">
        <div className="section-heading">
          <div className="section-label">
            <span>04</span>
            <span>SERVICIOS PROFESIONALES</span>
          </div>
          <p>Del concepto al producto en producción.</p>
        </div>
        <div className="services-list">
          {services.map((service) => {
            const Icon = serviceIcons[service.id as keyof typeof serviceIcons] ?? Layers
            return (
              <article className="service-row" key={service.id}>
                <Icon size={16} aria-hidden="true" />
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            )
          })}
        </div>
        <a className="btn-secondary services-cta" href="#contacto">
          Hablemos de tu proyecto <ArrowRight size={15} />
        </a>
      </section>

      <section className="experience-section" id="trayectoria">
        <div className="section-label">
          <span>05</span>
          <span>TRAYECTORIA PROFESIONAL</span>
        </div>

        <div className="experience-layout">
          <div className="experience-sticky">
            <h2>
              +5 años
              <br />
              <span>construyendo software.</span>
            </h2>
            <p className="experience-lead">
              Evolución desde backend junior hasta ownership de dominios en banca, con ampliación hacia producto,
              frontend e infraestructura.
            </p>
          </div>

          <div className="experience-list">
            {experiences.map((item) => (
              <article className="experience-item" key={`${item.company}-${item.years}`}>
                <span className="experience-years">{item.years}</span>
                <div>
                  <h3>
                    {item.role}
                    <span className="experience-company"> · {item.company}</span>
                  </h3>
                  <p>{item.summary}</p>
                  <ul className="experience-bullets">
                    {item.achievements.slice(0, 2).map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                  <p className="experience-stack">
                    {item.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="education-block">
          <div className="section-label">
            <span>05.B</span>
            <span>EDUCACIÓN</span>
          </div>
          <div className="education-rows">
            {education.map((item) => (
              <article className="education-row" key={`${item.institution}-${item.years}`}>
                <span className="education-years">{item.years}</span>
                <div>
                  <h3>
                    {item.degree}
                    {item.status ? <em>{item.status}</em> : null}
                  </h3>
                  <p>{item.institution}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="contact-section" id="contacto">
        <div className="section-label">
          <span>06</span>
          <span>CONTACTO</span>
        </div>

        <div className="contact-main">
          <div>
            <span className="contact-overline">¿TENÉS UNA IDEA O UN PROYECTO EN MENTE?</span>
            <h2>
              Construyamos
              <br />
              <span>el siguiente paso.</span>
            </h2>
            <p className="contact-pitch">
              Si necesitás desarrollar un producto digital, mejorar un sistema existente o llevar una aplicación a
              producción, podemos conversar.
            </p>
            <div className="contact-intents">
              {contactIntents.map((intent) => (
                <span key={intent}>{intent}</span>
              ))}
            </div>
            <div className="contact-cta-row">
              <a className="contact-cta" href={`mailto:${profile.email}`}>
                Escribirme por email <ArrowUpRight size={16} />
              </a>
              <a className="btn-secondary" href={profile.whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle size={15} /> Contactar por WhatsApp
              </a>
            </div>
          </div>

          <div className="contact-details">
            <button
              type="button"
              className="email-copy"
              onClick={() => copyValue(profile.email, 'email', `mailto:${profile.email}`)}
            >
              <span>
                {copiedField === 'email' ? <Check size={15} /> : <Copy size={15} />}
                {copiedField === 'email' ? 'Email copiado al portapapeles' : profile.email}
              </span>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              className="email-copy"
              onClick={() => copyValue(profile.phoneDisplay, 'phone', profile.phoneHref)}
            >
              <span>
                {copiedField === 'phone' ? <Check size={15} /> : <Phone size={15} />}
                {copiedField === 'phone' ? 'Teléfono copiado al portapapeles' : profile.phoneDisplay}
              </span>
              <ArrowRight size={16} />
            </button>

            <div className="social-links">
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                <GitBranch size={15} /> Ver GitHub <ArrowUpRight size={12} />
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                <BriefcaseBusiness size={15} /> Ver LinkedIn <ArrowUpRight size={12} />
              </a>
              <button
                type="button"
                className="cv-download-link"
                onClick={() => setCvOpen(true)}
              >
                <Download size={15} /> Descargar CV
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <a className="wordmark footer-mark" href="#inicio">
            {profile.initials}
            <span>.</span>
          </a>
          <span>
            {profile.locationFull.toUpperCase()} · {profile.title.toUpperCase()}
          </span>
          <span>© 2026 {profile.fullName.toUpperCase()}</span>
          <a href="#inicio">VOLVER ARRIBA ↑</a>
        </div>
      </footer>

      <nav
        className={[
          'mobile-dock',
          dockHidden ? 'is-hidden' : '',
          !dockVisible ? 'is-concealed' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-label="Navegación rápida"
        aria-hidden={!dockVisible}
      >
        {mobileDockItems.map((item) => {
          const Icon = mobileDockIcons[item.id]
          const active = dockItemActive(item.match)
          return (
            <a
              key={item.href}
              href={item.href}
              className={active ? 'is-active' : undefined}
              aria-current={active ? 'true' : undefined}
              tabIndex={dockVisible ? undefined : -1}
              onClick={() => setMenuOpen(false)}
            >
              <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
              <span>{item.label}</span>
            </a>
          )
        })}
      </nav>

      {archMap ? (
        <ArchitectureExplorer
          open
          map={archMap}
          defaultSelectedId={archTarget === 'cobratick' ? 'app' : 'client'}
          onClose={() => setArchTarget(null)}
        />
      ) : null}

      {cvOpen ? (
        <div
          className="cv-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          onClick={() => setCvOpen(false)}
        >
          <div className="cv-modal-panel" onClick={(event) => event.stopPropagation()}>
            <div className="cv-modal-head">
              <div>
                <p id="cv-modal-title">Currículum</p>
                <span>{profile.fullName}</span>
              </div>
              <div className="cv-modal-actions">
                <a className="btn-secondary" href={cvHref} download="Jean-Pierre-Crespin-CV.pdf">
                  <Download size={14} /> Descargar
                </a>
                <a className="btn-ghost" href={cvHref} target="_blank" rel="noreferrer">
                  Abrir <ArrowUpRight size={14} />
                </a>
                <button
                  type="button"
                  className="cv-modal-close"
                  aria-label="Cerrar vista previa del CV"
                  onClick={() => setCvOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <div className="cv-modal-frame">
              <iframe
                title={`Vista previa del CV de ${profile.fullName}`}
                src={`${cvHref}#toolbar=0&navpanes=0&view=FitH`}
              />
            </div>
            <p className="cv-modal-mobile">
              En este dispositivo conviene descargar o abrir el PDF.
              <a href={cvHref} download="Jean-Pierre-Crespin-CV.pdf">
                Descargar CV
              </a>
            </p>
          </div>
        </div>
      ) : null}
    </main>
  )
}
