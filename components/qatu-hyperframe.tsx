'use client'

import { createElement, useEffect, useRef, useState } from 'react'

const COMPOSITION_SRC = '/compositions/qatu-tour/index.html?v=3'

export function QatuHyperframe() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [playerReady, setPlayerReady] = useState(false)
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
  const src = `${basePath}${COMPOSITION_SRC}`

  useEffect(() => {
    let cancelled = false

    void import('@hyperframes/player').then(() => {
      if (!cancelled) setPlayerReady(true)
    })

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!playerReady) return
    const stage = stageRef.current
    if (!stage) return

    const player = stage.querySelector('hyperframes-player') as
      | (HTMLElement & { play?: () => Promise<void> | void })
      | null
    if (!player) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    function onReady() {
      void player?.play?.()
    }

    player.addEventListener('ready', onReady)
    return () => player.removeEventListener('ready', onReady)
  }, [playerReady])

  return (
    <section className="qatu-tour" aria-label="Simulación Q'atu">
      <div className="qatu-browser">
        <div className="qatu-browser-bar" aria-hidden="true">
          <span className="qatu-dot is-red" />
          <span className="qatu-dot is-amber" />
          <span className="qatu-dot is-green" />
          <div className="qatu-url">dev-error404.devops.jala.edu</div>
        </div>
        <div className="qatu-browser-stage" ref={stageRef}>
          {playerReady ? (
            createElement('hyperframes-player', {
              src,
              width: 1440,
              height: 900,
              controls: true,
              muted: true,
              'audio-locked': true,
              loop: true,
              'assets-loading-ui': 'none',
            })
          ) : (
            <div className="qatu-browser-fallback" aria-hidden="true">
              Cargando simulación…
            </div>
          )}
        </div>
      </div>
      <p className="qatu-scroll-hint">
        Play / scrub · Home → Catálogo → Ficha → Carrito → Checkout → Chat
      </p>
    </section>
  )
}
