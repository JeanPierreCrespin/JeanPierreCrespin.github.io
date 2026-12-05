'use client'

import { X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { ArchitectureMap } from '@/data/portfolio'

type ArchitectureExplorerProps = {
  open: boolean
  onClose: () => void
  map: ArchitectureMap
  defaultSelectedId?: string
}

export function ArchitectureExplorer({
  open,
  onClose,
  map,
  defaultSelectedId,
}: ArchitectureExplorerProps) {
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const initialId = defaultSelectedId ?? map.nodes[0]?.id ?? ''
  const [selectedId, setSelectedId] = useState<string>(initialId)

  useEffect(() => {
    if (!open) return
    setSelectedId(defaultSelectedId ?? map.nodes[0]?.id ?? '')
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    window.requestAnimationFrame(() => closeRef.current?.focus())
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, map, defaultSelectedId])

  useEffect(() => {
    if (!open) return
    const panel = panelRef.current
    if (!panel) return
    const onTab = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const focusable = panel.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    panel.addEventListener('keydown', onTab)
    return () => panel.removeEventListener('keydown', onTab)
  }, [open])

  if (!open) return null

  const selected = map.nodes.find((node) => node.id === selectedId) ?? map.nodes[0]
  const person = map.nodes.filter((node) => node.lane === 'person')
  const entry = map.nodes.filter((node) => node.lane === 'entry')
  const app = map.nodes.filter((node) => node.lane === 'app')
  const hasEntry = entry.length > 0

  function renderNode(node: (typeof map.nodes)[number]) {
    return (
      <button
        key={node.id}
        type="button"
        className={`arch-node tone-${node.tone}${selectedId === node.id ? ' is-selected' : ''}`}
        onClick={() => setSelectedId(node.id)}
      >
        <strong>{node.label}</strong>
        <span>{node.detail}</span>
      </button>
    )
  }

  return (
    <div
      className="arch-explorer"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="arch-explorer-panel is-map"
        ref={panelRef}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="arch-explorer-head">
          <div>
            <p id={titleId}>{map.title}</p>
            <span>{map.subtitle}</span>
          </div>
          <button
            type="button"
            className="arch-explorer-close"
            aria-label="Cerrar diagrama de arquitectura"
            ref={closeRef}
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </header>

        <div className="arch-map-layout">
          <div className="arch-map-main">
            <p className="arch-map-hint">{map.readOrder}</p>

            <div
              className={`arch-story${hasEntry ? '' : ' is-compact'}`}
              aria-label={`Diagrama de arquitectura ${map.title}`}
            >
              <section className="arch-lane">
                <p className="arch-lane-title">Persona</p>
                {person.map(renderNode)}
              </section>

              <div className="arch-arrow" aria-hidden="true">
                <span />
              </div>

              {hasEntry ? (
                <>
                  <section className="arch-lane">
                    <p className="arch-lane-title">Entrada</p>
                    {entry.map(renderNode)}
                  </section>
                  <div className="arch-arrow" aria-hidden="true">
                    <span />
                  </div>
                </>
              ) : null}

              <section className="arch-lane is-wide">
                <div className="arch-platform">
                  <div className="arch-platform-label">{map.platformLabel}</div>
                  <div className="arch-app-stack">{app.map(renderNode)}</div>
                </div>
              </section>

              <div className="arch-arrow" aria-hidden="true">
                <span />
              </div>

              <section className="arch-lane is-services">
                <p className="arch-lane-title">Servicios</p>
                {map.serviceGroups.map((group) => {
                  const groupNodes = map.nodes.filter(
                    (node) => node.lane === 'services' && node.group === group.id,
                  )
                  if (!groupNodes.length) return null
                  return (
                    <div className="arch-service-group" key={group.id}>
                      <span>{group.label}</span>
                      {groupNodes.map(renderNode)}
                    </div>
                  )
                })}
              </section>
            </div>

            <ul className="arch-legend">
              {map.legend.map((item) => (
                <li key={item.tone}>
                  <i className={`tone-${item.tone}`} />
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          <aside className="arch-map-detail" aria-live="polite">
            <p className="arch-explorer-kicker">{map.toneLabels[selected.tone]}</p>
            <h3>{selected.label}</h3>
            <p className="arch-detail-tech">{selected.detail}</p>
            <p className="arch-explorer-summary">{selected.role}</p>
          </aside>
        </div>

        <footer className="arch-explorer-foot">
          <p className="arch-foot-note">Clic en un bloque para ver su rol</p>
          <button type="button" className="btn-primary" onClick={onClose}>
            Cerrar
          </button>
        </footer>
      </div>
    </div>
  )
}
