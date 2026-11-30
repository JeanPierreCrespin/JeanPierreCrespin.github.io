import { ArrowUpRight } from 'lucide-react'
import type { CaseStudy } from '@/data/portfolio'

export function CaseStudyVisual({ theme }: { theme: CaseStudy['theme'] }) {
  switch (theme) {
    case 'gateway':
      return (
        <div className="gateway-ui">
          <div className="mock-top">
            <span>
              insurtech<span className="mock-dot">.</span>core
            </span>
            <span className="mock-pill">KONG GATEWAY · RSA/JWE</span>
          </div>
          <div className="gateway-nodes" aria-hidden="true">
            <div className="node-box">
              <small>CLIENT / APP</small>
              <strong>BFF Kotlin</strong>
            </div>
            <span className="node-line" />
            <div className="node-box is-accent">
              <small>API GATEWAY</small>
              <strong>Kong + Auth</strong>
            </div>
            <span className="node-line" />
            <div className="node-box">
              <small>DOMAIN CORE</small>
              <strong>Pólizas & Pagos</strong>
            </div>
          </div>
          <div className="gateway-card">
            <span>FLUJO UNIFICADO</span>
            <strong>
              Cotización, emisión
              <br />y renovación.
            </strong>
            <span className="map-cta">
              New Relic · 99.9% tracing <ArrowUpRight size={13} />
            </span>
          </div>
        </div>
      )

    case 'sdd':
      return (
        <div className="sdd-ui">
          <div className="sdd-side">
            <span>◈ spec-kit</span>
            <div className="side-lines">
              <i />
              <i />
              <i />
              <i />
            </div>
            <small>SDD WORKFLOW</small>
          </div>
          <div className="sdd-content">
            <div className="sdd-heading">
              <span>PRD → SPEC → CODE → E2E</span>
              <span className="date-chip">Cursor AI · Copilot CLI</span>
            </div>
            <strong>
              De PRD a producción,
              <br />
              con trazabilidad.
            </strong>
            <div className="sdd-pipeline" aria-hidden="true">
              <div>
                <span>01</span>
                <b>Spec & Impacto</b>
              </div>
              <div>
                <span>02</span>
                <b>Implementación</b>
              </div>
              <div>
                <span>03</span>
                <b>JUnit 5 & E2E</b>
              </div>
            </div>
          </div>
        </div>
      )

    case 'quarkus':
      return (
        <div className="forma-ui">
          <div className="forma-side">
            <span>◈ quarkus</span>
            <div className="side-lines">
              <i />
              <i />
              <i />
              <i />
            </div>
            <small>CLOUD TASKS</small>
          </div>
          <div className="forma-content">
            <div className="forma-heading">
              <span>DEUDA TÉCNICA & THROUGHPUT</span>
              <span className="date-chip">-15% deuda técnica ↘</span>
            </div>
            <strong>
              Colas asíncronas,
              <br />
              código limpio.
            </strong>
            <div className="chart">
              <div className="chart-labels">
                <span>100%</span>
                <span>50%</span>
                <span>15%</span>
              </div>
              <svg viewBox="0 0 360 92" preserveAspectRatio="none" aria-label="Curva de optimización">
                <path d="M0 78 C36 74 58 46 92 50 S145 58 182 34 S242 42 278 19 S322 26 360 9" />
              </svg>
            </div>
          </div>
        </div>
      )

    case 'insurtech':
      return (
        <div className="claro-ui">
          <div className="claro-top">
            <span>spring boot / SQL SERVER · ORACLE</span>
            <span>OMNICANAL</span>
          </div>
          <div className="claro-shape shape-one" />
          <div className="claro-shape shape-two" />
          <div className="claro-title">
            Pólizas en
            <br />
            <em>escala retail.</em>
          </div>
          <div className="claro-bottom">
            <span>La Anónima · Carrefour · Mercado Libre</span>
            <span className="circle-arrow">
              <ArrowUpRight size={18} />
            </span>
          </div>
        </div>
      )
  }
}
