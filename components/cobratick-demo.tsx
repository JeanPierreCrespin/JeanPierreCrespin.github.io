'use client'

import { Battery, CalendarDays, Check, Eye, EyeOff, Home, Lock, Mail, MessageCircle, Phone, Signal, Users, Wallet, Wifi, X } from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'

type Screen = 'cover' | 'login' | 'home' | 'new-loan' | 'loan-detail'
type Frequency = 'diaria' | 'semanal' | 'quincenal' | 'mensual'
type InstallmentStatus = 'pendiente' | 'cobrado' | 'vencido'

interface Installment {
  id: number
  amount: number
  dueDate: Date
  status: InstallmentStatus
}

interface Loan {
  id: string
  clientName: string
  capital: number
  interestRate: number
  frequency: Frequency
  installmentAmount: number
  totalReturn: number
  installments: Installment[]
  homeState?: 'vencido' | 'hoy' | 'aldia' | 'inicio'
  homeDateBadge?: string
  homeInstallmentLabel?: string
  homeAmountLabel?: string
}

interface ActivityItem {
  id: string
  label: string
  detail: string
  amount?: number
  at: number
  when?: string
}

const FREQUENCY_LABEL: Record<Frequency, string> = {
  diaria: 'Diaria',
  semanal: 'Semanal',
  quincenal: 'Quincenal',
  mensual: 'Mensual',
}

const FREQUENCY_UNIT: Record<Frequency, string> = {
  diaria: 'días',
  semanal: 'semanas',
  quincenal: 'quincenas',
  mensual: 'meses',
}

const FREQUENCY_PLAN: Record<Frequency, string> = {
  diaria: 'diarios',
  semanal: 'semanales',
  quincenal: 'quincenales',
  mensual: 'mensuales',
}

const LOAN_AMOUNT_MIN = 1_000
const LOAN_AMOUNT_INPUT_MAX = 999_999_999
const INSTALLMENT_MIN = 2
const INSTALLMENT_MAX = 24
const INTEREST_MIN = 0
const INTEREST_MAX = 100
const QUICK_INSTALLMENTS = [4, 8, 12, 24] as const
const QUICK_INTEREST = [10, 15, 20, 30] as const
const QUICK_CLIENTS = [
  { short: 'Carlos', full: 'Carlos Mendoza', alias: 'Carlitos del kiosco', phone: '+54 9 11 6542 8890' },
  { short: 'Julian', full: 'Julián Pérez', alias: 'Julián del barrio', phone: '+54 9 11 4221 0091' },
  { short: 'Pierre', full: 'Pierre Duarte', alias: 'Pierre taller', phone: '+54 9 11 5001 7788' },
  { short: 'Pedro', full: 'Pedro Salas', alias: 'Pedro ferretería', phone: '+54 9 11 6330 4412' },
  { short: 'María', full: 'María López', alias: 'María del centro', phone: '+54 9 11 7002 1188' },
  { short: 'Lucía', full: 'Lucía Ríos', alias: 'Lucía kiosco 2', phone: '+54 9 11 8112 3344' },
] as const

/** Fecha fija de demo para evitar mismatches de hidratación. */
const DEMO_TODAY = new Date(2026, 10, 28, 12, 0, 0)

function money(value: number) {
  return value.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  })
}

function moneyPlain(value: number) {
  return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function parseAmountInput(raw: string) {
  const digits = raw.replace(/\D/g, '')
  if (!digits) return null
  return Number(digits)
}

function formatAmountInput(value: number) {
  return value.toLocaleString('en-US')
}

function addDays(base: Date, days: number) {
  const next = new Date(base)
  next.setDate(base.getDate() + days)
  return next
}

const MONTH_SHORT = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'] as const

function dueLabel(date: Date) {
  const day = String(date.getDate()).padStart(2, '0')
  return `${day}-${MONTH_SHORT[date.getMonth()]}`
}

function dueSlashLabel(date: Date) {
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

function relativeTime(at: number) {
  const delta = Math.max(0, Date.now() - at)
  if (delta < 15_000) return 'hace un momento'
  if (delta < 60_000) return `hace ${Math.floor(delta / 1000)}s`
  if (delta < 3_600_000) return `hace ${Math.floor(delta / 60_000)} min`
  return 'hoy'
}

function installmentStatusLabel(item: Installment, today: Date) {
  if (item.status === 'cobrado') return 'Cobrado'
  if (isSameDay(item.dueDate, today)) return 'Vence hoy'
  if (item.dueDate < today) return 'Vencido'
  return 'Pendiente'
}

function installmentStatusClass(item: Installment, today: Date) {
  if (item.status === 'cobrado') return 'status-cobrado'
  if (isSameDay(item.dueDate, today) || item.dueDate < today) return 'status-urgente'
  return 'status-pendiente'
}

function buildInstallments(amount: number, count: number, frequency: Frequency, from = new Date()): Installment[] {
  const unit = frequency === 'diaria' ? 1 : frequency === 'semanal' ? 7 : frequency === 'quincenal' ? 15 : 30
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    amount,
    dueDate: addDays(from, unit * (index + 1)),
    status: 'pendiente' as const,
  }))
}

function createSeedLoans(today: Date): Loan[] {
  const carlosInstallments = buildInstallments(300, 10, 'semanal', addDays(today, -70)).map((item, index) => ({
    ...item,
    status: (index < 3 ? 'cobrado' : index === 3 ? 'vencido' : 'pendiente') as InstallmentStatus,
    dueDate: index === 3 ? addDays(today, -2) : item.dueDate,
  }))

  const mariaInstallments = buildInstallments(300, 6, 'quincenal', addDays(today, -45)).map((item, index) => ({
    ...item,
    status: (index < 1 ? 'cobrado' : 'pendiente') as InstallmentStatus,
    dueDate: index === 1 ? today : item.dueDate,
  }))

  const robertoInstallments = buildInstallments(300, 12, 'mensual', addDays(today, -210)).map((item, index) => ({
    ...item,
    status: (index < 7 ? 'cobrado' : index === 7 ? 'pendiente' : 'pendiente') as InstallmentStatus,
    dueDate: index === 7 ? addDays(today, 7) : item.dueDate,
  }))

  const sofiaInstallments = buildInstallments(300, 4, 'mensual', today)

  return [
    {
      id: 'loan-carlos',
      clientName: 'Carlos Mendoza',
      capital: 1_200,
      interestRate: 0,
      frequency: 'semanal',
      installmentAmount: 300,
      totalReturn: 1_200,
      installments: carlosInstallments,
      homeState: 'vencido',
      homeDateBadge: '02 OCT',
      homeInstallmentLabel: 'Cuota 4/10',
      homeAmountLabel: '$300.00',
    },
    {
      id: 'loan-maria',
      clientName: 'María Elena Rossi',
      capital: 1_800,
      interestRate: 0,
      frequency: 'quincenal',
      installmentAmount: 300,
      totalReturn: 1_800,
      installments: mariaInstallments,
      homeState: 'hoy',
      homeDateBadge: '05 Nov',
      homeInstallmentLabel: 'Cuota 2/6',
      homeAmountLabel: '$300.00',
    },
    {
      id: 'loan-roberto',
      clientName: 'Roberto Gómez',
      capital: 3_600,
      interestRate: 0,
      frequency: 'mensual',
      installmentAmount: 300,
      totalReturn: 3_600,
      installments: robertoInstallments,
      homeState: 'aldia',
      homeDateBadge: '05 Oct',
      homeInstallmentLabel: 'Cuota 8/12',
      homeAmountLabel: '$300.00',
    },
    {
      id: 'loan-sofia',
      clientName: 'Sofía Albarracín',
      capital: 1_200,
      interestRate: 0,
      frequency: 'mensual',
      installmentAmount: 300,
      totalReturn: 1_200,
      installments: sofiaInstallments,
      homeState: 'inicio',
      homeDateBadge: '05 Oct',
      homeInstallmentLabel: 'Cuota 1/4',
      homeAmountLabel: '$300.00',
    },
  ]
}

function createSeedActivity(today: Date): ActivityItem[] {
  return [
    {
      id: 'act-1',
      label: 'Cobranza registrada',
      detail: 'Roberto Gómez · Cuota #7',
      amount: 300,
      at: today.getTime() - 1000 * 60 * 95,
      when: 'hace 1 h',
    },
    {
      id: 'act-2',
      label: 'Cliente al día',
      detail: 'María Elena Rossi pagó a tiempo',
      at: today.getTime() - 1000 * 60 * 60 * 26,
      when: 'ayer',
    },
    {
      id: 'act-3',
      label: 'Próximo vencimiento',
      detail: 'María Elena Rossi · hoy',
      at: today.getTime() - 1000 * 60 * 60 * 5,
      when: 'hoy',
    },
  ]
}

function pendingBalanceOf(loan: Loan) {
  return loan.installments
    .filter((item) => item.status !== 'cobrado')
    .reduce((sum, item) => sum + item.amount, 0)
}

function nextPending(loan: Loan) {
  return loan.installments.find((item) => item.status !== 'cobrado')
}

function shortDueBadge(date: Date) {
  const day = String(date.getDate()).padStart(2, '0')
  return `${day} ${MONTH_SHORT[date.getMonth()]}`.toUpperCase()
}

function softDueBadge(date: Date) {
  const day = String(date.getDate()).padStart(2, '0')
  const month = MONTH_SHORT[date.getMonth()]
  return `${day} ${month.charAt(0).toUpperCase()}${month.slice(1)}`
}

function itemStatusText(item: Installment, today: Date) {
  if (item.status === 'cobrado') return 'Al día'
  if (isSameDay(item.dueDate, today)) return 'Vence hoy'
  if (item.dueDate < today) return `${Math.max(1, Math.round((today.getTime() - item.dueDate.getTime()) / 86400000))} días vencido`
  return 'Inicio de plan'
}

function loanCardState(loan: Loan, item: Installment, today: Date) {
  if (loan.homeState === 'vencido') return { className: 'status-neutral', text: '2 días vencido', toneClass: 'tone-danger' }
  if (loan.homeState === 'hoy') return { className: 'status-neutral', text: 'Vence hoy', toneClass: 'tone-warning' }
  if (loan.homeState === 'aldia') return { className: 'status-neutral', text: 'Al día', toneClass: 'tone-success' }
  if (loan.homeState === 'inicio') return { className: 'status-neutral', text: 'Inicio de plan', toneClass: 'tone-neutral' }
  return { className: 'status-neutral', text: itemStatusText(item, today), toneClass: 'tone-neutral' }
}

function clientDetailProfile(name: string) {
  if (name === 'Carlos Mendoza') {
    return {
      alias: 'Carlitos del kiosco',
      phone: '+54 9 11 6542 8890',
      status: 'Con atraso',
      system: 'Francés (cuota fija)',
    }
  }

  if (name === 'María Elena Rossi') {
    return {
      alias: 'María del almacén',
      phone: '+54 9 261 482 1029',
      status: 'Activa',
      system: 'Francés (cuota fija)',
    }
  }

  return {
    alias: 'Cliente recurrente',
    phone: '+54 9 261 411 2208',
    status: 'Seguimiento activo',
    system: 'Francés (cuota fija)',
  }
}

export function CobratickDemo() {
  const today = DEMO_TODAY

  const [screen, setScreen] = useState<Screen>('cover')
  const [email, setEmail] = useState('pierre@cobratick.app')
  const [password, setPassword] = useState('demo1234')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)

  const [capital, setCapital] = useState(128_450)
  const [earnings, setEarnings] = useState(18_420)
  const [loans, setLoans] = useState<Loan[]>(() => createSeedLoans(DEMO_TODAY))
  const [activity, setActivity] = useState<ActivityItem[]>(() => createSeedActivity(DEMO_TODAY))
  const [selectedLoanId, setSelectedLoanId] = useState<string | null>(null)
  const [confirmInstallmentId, setConfirmInstallmentId] = useState<number | null>(null)

  const [clientMode, setClientMode] = useState<'seed' | 'nuevo'>('seed')
  const [clientName, setClientName] = useState('Carlos Mendoza')
  const [loanAmount, setLoanAmount] = useState(10_000)
  const [amountDraft, setAmountDraft] = useState('10,000')
  const [frequency, setFrequency] = useState<Frequency>('semanal')
  const [installmentCount, setInstallmentCount] = useState(8)
  const [interestRate, setInterestRate] = useState(20)
  const [sendWhatsappProof, setSendWhatsappProof] = useState(true)
  const [internalNote, setInternalNote] = useState('')

  const [toast, setToast] = useState<string | null>(null)
  const [clock, setClock] = useState('09:41')

  useEffect(() => {
    setClock(
      new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false }),
    )
  }, [])

  const selectedQuickClient = QUICK_CLIENTS.find((item) => item.full === clientName) ?? QUICK_CLIENTS[0]
  const borrowerAlias = clientMode === 'nuevo'
    ? 'Cliente por registrar'
    : selectedQuickClient.alias
  const borrowerPhone = clientMode === 'nuevo'
    ? '+54 9 11 0000 0000'
    : selectedQuickClient.phone
  const firstDueLabel = 'Lunes, 07 de Octubre 2024'
  const endDueLabel = '25 Nov 2024'
  const cuotaLabel = frequency === 'diaria'
    ? 'CUOTA DIARIA'
    : frequency === 'quincenal'
      ? 'CUOTA QUINCENAL'
      : frequency === 'mensual'
        ? 'CUOTA MENSUAL'
        : 'CUOTA SEMANAL'
  const canCreateLoan = loanAmount >= LOAN_AMOUNT_MIN && loanAmount <= capital

  const preview = useMemo(() => {
    const totalReturn = Math.round(loanAmount * (1 + interestRate / 100))
    const installmentAmount = Math.round(totalReturn / installmentCount)
    return {
      totalReturn,
      installmentAmount,
      expectedGain: totalReturn - loanAmount,
    }
  }, [loanAmount, interestRate, installmentCount])

  const selectedLoan = loans.find((loan) => loan.id === selectedLoanId) ?? null
  const confirmInstallment =
    selectedLoan && confirmInstallmentId != null
      ? selectedLoan.installments.find((item) => item.id === confirmInstallmentId) ?? null
      : null
  const selectedNextPending = selectedLoan ? nextPending(selectedLoan) ?? null : null

  const upcoming = useMemo(() => {
    return loans
      .map((loan) => {
        const next = nextPending(loan)
        if (!next) return null
        return { loan, next }
      })
      .filter((item): item is { loan: Loan; next: Installment } => Boolean(item))
      .sort((a, b) => a.next.dueDate.getTime() - b.next.dueDate.getTime())
  }, [loans])

  function showToast(message: string) {
    setToast(message)
    window.setTimeout(() => setToast(null), 2200)
  }

  function pushActivity(item: Omit<ActivityItem, 'id' | 'at' | 'when'>) {
    setActivity((current) => [
      {
        ...item,
        id: `act-${Date.now()}`,
        at: Date.now(),
        when: 'hace un momento',
      },
      ...current,
    ].slice(0, 6))
  }

  function openLoan(loanId: string) {
    setSelectedLoanId(loanId)
    setConfirmInstallmentId(null)
    setScreen('loan-detail')
  }

  function handleLogin(event: FormEvent) {
    event.preventDefault()
    setScreen('home')
    showToast('Sesión iniciada')
  }

  function selectQuickClient(full: string) {
    setClientMode('seed')
    setClientName(full)
  }

  function selectNewClient() {
    setClientMode('nuevo')
    setClientName('Cliente nuevo')
  }

  function commitAmount(raw: string) {
    const parsed = parseAmountInput(raw)
    if (parsed == null) {
      setLoanAmount(0)
      setAmountDraft('')
      return
    }
    const next = clamp(parsed, 0, LOAN_AMOUNT_INPUT_MAX)
    setLoanAmount(next)
    setAmountDraft(next > 0 ? formatAmountInput(next) : '')
  }

  function clearAmount() {
    setLoanAmount(0)
    setAmountDraft('')
  }

  function bumpInstallments(delta: number) {
    setInstallmentCount((value) => clamp(value + delta, INSTALLMENT_MIN, INSTALLMENT_MAX))
  }

  function bumpInterest(delta: number) {
    setInterestRate((value) => clamp(value + delta, INTEREST_MIN, INTEREST_MAX))
  }

  function handleCreateLoan(event: FormEvent) {
    event.preventDefault()
    if (!canCreateLoan) {
      showToast(loanAmount > capital ? 'Capital insuficiente' : `Monto mínimo $ ${LOAN_AMOUNT_MIN.toLocaleString('es-AR')}`)
      return
    }

    const created: Loan = {
      id: `loan-${Date.now()}`,
      clientName: clientName.trim() || 'Cliente nuevo',
      capital: loanAmount,
      interestRate,
      frequency,
      installmentAmount: preview.installmentAmount,
      totalReturn: preview.totalReturn,
      installments: buildInstallments(preview.installmentAmount, installmentCount, frequency, today),
    }

    setLoans((current) => [created, ...current])
    setCapital((current) => current - loanAmount)
    pushActivity({
      label: 'Préstamo otorgado',
      detail: `${created.clientName} · ${FREQUENCY_LABEL[frequency].toLowerCase()}`,
      amount: -loanAmount,
    })
    setSelectedLoanId(created.id)
    setConfirmInstallmentId(null)
    setScreen('loan-detail')
    showToast('Préstamo creado')
  }

  function requestCollect(installmentId: number) {
    setConfirmInstallmentId(installmentId)
  }

  function confirmCollect() {
    if (!selectedLoan || !confirmInstallment || confirmInstallment.status === 'cobrado') return

    const interestShare = Math.round(
      (selectedLoan.totalReturn - selectedLoan.capital) / selectedLoan.installments.length,
    )

    setLoans((current) =>
      current.map((loan) => {
        if (loan.id !== selectedLoan.id) return loan
        return {
          ...loan,
          installments: loan.installments.map((item) =>
            item.id === confirmInstallment.id ? { ...item, status: 'cobrado' as const } : item,
          ),
        }
      }),
    )
    setCapital((current) => current + confirmInstallment.amount)
    setEarnings((current) => current + Math.max(interestShare, 0))
    pushActivity({
      label: 'Cobranza registrada',
      detail: `${selectedLoan.clientName} · Cuota #${confirmInstallment.id}`,
      amount: confirmInstallment.amount,
    })
    setConfirmInstallmentId(null)
    showToast(`Cuota #${confirmInstallment.id} cobrada`)
  }

  const pendingBalance = selectedLoan ? pendingBalanceOf(selectedLoan) : 0
  const selectedProfile = selectedLoan ? clientDetailProfile(selectedLoan.clientName) : null
  const paidInstallments = selectedLoan ? selectedLoan.installments.filter((item) => item.status === 'cobrado').length : 0
  const progressValue = selectedLoan ? Math.max(0, Math.min(100, (paidInstallments / selectedLoan.installments.length) * 100)) : 0
  const homeLoans = loans
    .map((loan) => ({ loan, next: nextPending(loan) }))
    .filter((item): item is { loan: Loan; next: Installment } => Boolean(item.next))
    .slice(0, 4)
  const dueTodayCount = homeLoans.filter(({ next }) => isSameDay(next.dueDate, today)).length
  const overdueCount = homeLoans.filter(({ next }) => next.dueDate < today).length
  const dayCollections = activity.filter((item) => item.label === 'Cobranza registrada').length

  return (
    <div className="cobratick-demo">
      <div className="cobratick-phone" aria-label="Demo interactiva Cobratick">
        <div className="cobratick-status" aria-hidden="true">
          <span>{clock}</span>
          <div className="cobratick-status-icons">
            <Signal size={11} />
            <Wifi size={11} />
            <Battery size={12} />
          </div>
        </div>
        <div className="cobratick-notch" aria-hidden="true" />

        {screen === 'cover' ? (
          <section className="cobratick-screen cobratick-cover cobratick-enter">
            <div className="cobratick-brand">
              <span className="cobratick-logo" aria-hidden="true">
                <Check size={16} />
              </span>
              <strong>Cobratick</strong>
              <span className="cobratick-pill">FINTECH LEDGER</span>
            </div>

            <div className="cobratick-figma-hero">
              <div className="cobratick-figma-hero-top">
                <span>CARTERA ACTIVA</span>
                <span className="is-cloud">Sincronización Cloud</span>
              </div>
              <strong>{money(capital)}</strong>
              <div className="cobratick-figma-hero-meta">
                <span>42 créditos vigentes hoy</span>
                <span className="is-success">+94,6% Efectividad</span>
              </div>
              <div className="cobratick-route-card">
                <span>Ruta del día</span>
                <strong>13 cobros completados</strong>
              </div>
            </div>

            <div className="cobratick-receipt-card">
              <div>
                <span>Último abono recibido</span>
                <strong>Carlos M. · Cuota #12</strong>
              </div>
              <em>+$450,00</em>
            </div>

            <div className="cobratick-cover-copy">
              <h3>
                Control total de tus <span>préstamos y cobranzas</span>
              </h3>
              <p>
                Gestiona cartera, simula cuotas y cobra por WhatsApp desde tu móvil.
              </p>
            </div>

            <div className="cobratick-benefits">
              <span>Cobro Ágil</span>
              <span>WhatsApp Directo</span>
              <span>100% Offline/Online</span>
            </div>

            <div className="cobratick-cover-actions">
              <button type="button" className="cobratick-primary" onClick={() => setScreen('login')}>
                Iniciar Sesión →
              </button>
              <button type="button" className="cobratick-ghost">
                Crear cuenta nueva
              </button>
            </div>

            <p className="cobratick-cover-foot">
              Respaldo automático en la nube · Cifrado AES-256
            </p>
          </section>
        ) : null}

        {screen === 'login' ? (
          <form className="cobratick-screen cobratick-login cobratick-enter" onSubmit={handleLogin}>
            <button type="button" className="cobratick-login-back" onClick={() => setScreen('cover')}>
              ←
            </button>
            <div className="cobratick-login-shell">
              <div className="cobratick-brand">
                <span className="cobratick-logo" aria-hidden="true">
                  <Check size={16} />
                </span>
                <strong>Cobratick</strong>
              </div>
              <h3>¡Hola de nuevo!</h3>
              <p className="cobratick-sub">
                Ingresá a tu cuenta para gestionar tus préstamos y cobranzas de hoy.
              </p>

              <label className="cobratick-field">
                <span>Correo o Teléfono</span>
                <div className="cobratick-input-shell">
                  <Mail size={14} />
                  <input
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="ejemplo@cobratick.app o 11 4829-1029"
                    autoComplete="username"
                  />
                </div>
              </label>

              <label className="cobratick-field">
                <span>Contraseña</span>
                <div className="cobratick-password">
                  <Lock size={14} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="cobratick-icon-btn"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </label>

              <div className="cobratick-row">
                <label className="cobratick-check">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                  />
                  Recordar sesión
                </label>
                <span className="cobratick-link">¿Olvidaste tu contraseña?</span>
              </div>

              <button type="submit" className="cobratick-primary">
                Iniciar Sesión →
              </button>
            </div>
            <p className="cobratick-login-register">
              ¿No tenés una cuenta todavía? <span>Registrate gratis</span>
            </p>
          </form>
        ) : null}

        {screen === 'home' ? (
          <div className="cobratick-screen cobratick-home cobratick-enter">
            <div className="cobratick-home-brand">
              <div className="cobratick-brand">
                <span className="cobratick-logo" aria-hidden="true">
                  <Check size={16} />
                </span>
                <strong>Cobratick</strong>
              </div>
            </div>

            <div className="cobratick-figma-home-card">
              <div className="cobratick-figma-home-top">
                <span>CARTERA ACTIVA</span>
                <span className="is-balance">Balance</span>
              </div>
              <span className="cobratick-home-caption">Capital Total Colocado.</span>
              <strong>{money(capital).replace(',00', '.00')}</strong>
              <div className="cobratick-home-progress-row">
                <span>Cobro del día</span>
                <span>65% completado</span>
              </div>
              <div className="cobratick-home-progress-bar">
                <span />
              </div>
              <div className="cobratick-home-metrics">
                <article>
                  <span>Por cobrar hoy</span>
                  <strong>{money(homeLoans[0]?.next.amount ?? 320)}</strong>
                  <em>{homeLoans.length} cuotas</em>
                </article>
                <article>
                  <span>Cobrado hoy</span>
                  <strong>{money(dayCollections * 450)}</strong>
                  <em>{dayCollections} cuotas</em>
                </article>
                <article>
                  <span>En mora</span>
                  <strong>{money(overdueCount * 280)}</strong>
                  <em>{Math.max(overdueCount, 1)} retrasadas</em>
                </article>
              </div>
            </div>

            <div className="cobratick-home-section-head">
              <div>
                <h3>Préstamos</h3>
                <p>Gestión de cartera activa</p>
              </div>
              <span>{Math.max(loans.length + 15, 18)} activos</span>
            </div>

            <div className="cobratick-searchbar">Buscar por cliente o cuota...</div>

            <div className="cobratick-filter-pills">
              <button type="button" className="is-active">Todos</button>
              <button type="button">Vencidos ({Math.max(overdueCount, 1)})</button>
              <button type="button">Hoy ({Math.max(dueTodayCount, 1)})</button>
              <button type="button">Al día</button>
            </div>

            <div className="cobratick-home-list">
              {homeLoans.map(({ loan, next }) => {
                const state = loanCardState(loan, next, today)
                return (
                  <button
                    key={loan.id}
                    type="button"
                    className={`cobratick-home-loan-card ${state.className}`}
                    onClick={() => openLoan(loan.id)}
                  >
                    <div className="cobratick-home-loan-head">
                      <div className="cobratick-home-loan-title">
                        <strong>{loan.clientName}</strong>
                        <div className="cobratick-home-loan-meta">
                          <span>{loan.homeInstallmentLabel ?? `Cuota ${next.id}/${loan.installments.length}`}</span>
                          <span className="cobratick-home-loan-dot" />
                          <span className={`cobratick-home-status ${state.toneClass}`}>{state.text}</span>
                        </div>
                      </div>
                      <em>{loan.homeDateBadge ?? (next.dueDate < today ? shortDueBadge(next.dueDate) : softDueBadge(next.dueDate))}</em>
                    </div>
                    <div className="cobratick-home-divider" />
                    <div className="cobratick-home-loan-footer">
                      <div>
                        <span>Próxima cuota</span>
                        <strong>{loan.homeAmountLabel ?? money(next.amount).replace(',00', '.00')}</strong>
                      </div>
                      <span className="cobratick-home-link">Ver préstamo →</span>
                    </div>
                  </button>
                )
              })}
            </div>

            <nav className="cobratick-tabbar" aria-label="Navegación Cobratick">
              <button type="button" className="is-active">
                <Home size={16} /> Inicio
              </button>
              <button type="button" aria-disabled="true">
                <Users size={16} /> Clientes
              </button>
              <button type="button" className="cobratick-tabbar-new" onClick={() => setScreen('new-loan')}>
                <Wallet size={16} /> Nuevo
              </button>
              <button type="button" aria-disabled="true">
                <Signal size={16} /> Historial
              </button>
              <button type="button" aria-disabled="true">
                <Check size={16} /> Perfil
              </button>
            </nav>
          </div>
        ) : null}

        {screen === 'new-loan' ? (
          <form className="cobratick-screen cobratick-form cobratick-enter" onSubmit={handleCreateLoan}>
            <header className="cobratick-top compact cobratick-form-top">
              <button type="button" className="cobratick-back" onClick={() => setScreen('home')}>
                ←
              </button>
              <h3 className="cobratick-form-title">Nuevo Préstamo</h3>
              <span className="cobratick-form-top-spacer" aria-hidden="true" />
            </header>

            <section className="cobratick-form-card">
              <span className="cobratick-form-label">CLIENTE PRESTATARIO</span>
              <div className="cobratick-borrower-card">
                <div className="cobratick-borrower-main">
                  <strong>{clientName}</strong>
                  <span>{borrowerAlias}</span>
                </div>
                <div className="cobratick-borrower-phone">
                  <Phone size={12} />
                  <em>{borrowerPhone}</em>
                </div>
              </div>
              <button type="button" className="cobratick-inline-add" onClick={selectNewClient}>
                + Registrar nuevo cliente
              </button>
              <div className="cobratick-mini-client-list" role="group" aria-label="Clientes rápidos">
                {QUICK_CLIENTS.map((client) => (
                  <button
                    key={client.full}
                    type="button"
                    className={clientMode === 'seed' && clientName === client.full ? 'is-active' : undefined}
                    onClick={() => selectQuickClient(client.full)}
                  >
                    {client.short}
                  </button>
                ))}
              </div>
              {clientMode === 'nuevo' ? (
                <label className="cobratick-field">
                  <span>NOMBRE COMPLETO</span>
                  <input value={clientName} onChange={(event) => setClientName(event.target.value)} />
                </label>
              ) : null}
            </section>

            <section className="cobratick-form-card">
              <strong className="cobratick-form-section-title">Simular y Configurar Préstamo</strong>

              <label className="cobratick-field">
                <div className="cobratick-field-row">
                  <span>MONTO A PRESTAR</span>
                  <em>Mín: $ 1.000</em>
                </div>
                <div className="cobratick-money-input is-figma">
                  <span>$</span>
                  <input
                    inputMode="numeric"
                    pattern="[0-9,]*"
                    value={amountDraft}
                    onChange={(event) => {
                      const digits = event.target.value.replace(/\D/g, '').slice(0, 9)
                      if (!digits) {
                        setAmountDraft('')
                        setLoanAmount(0)
                        return
                      }
                      const next = Number(digits)
                      setLoanAmount(next)
                      setAmountDraft(formatAmountInput(next))
                    }}
                    onBlur={(event) => {
                      const parsed = parseAmountInput(event.currentTarget.value)
                      if (parsed == null || parsed <= 0) {
                        clearAmount()
                        return
                      }
                      const next = parsed < LOAN_AMOUNT_MIN ? LOAN_AMOUNT_MIN : Math.min(parsed, LOAN_AMOUNT_INPUT_MAX)
                      setLoanAmount(next)
                      setAmountDraft(formatAmountInput(next))
                    }}
                    aria-label="Monto a prestar"
                  />
                  <button type="button" className="cobratick-clear-btn" onClick={clearAmount} aria-label="Limpiar monto">
                    <X size={12} />
                  </button>
                </div>
              </label>

              <div className="cobratick-field">
                <span>FRECUENCIA DE COBRO</span>
                <div className="cobratick-segmented is-figma" role="group" aria-label="Frecuencia">
                  {(['diaria', 'semanal', 'quincenal', 'mensual'] as Frequency[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={frequency === option ? 'is-active' : undefined}
                      onClick={() => setFrequency(option)}
                    >
                      {FREQUENCY_LABEL[option]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cobratick-form-config-grid">
                <div className="cobratick-config-card">
                  <div className="cobratick-config-card-head">
                    <span>N° CUOTAS</span>
                    <strong>Plazo</strong>
                  </div>
                  <div className="cobratick-stepper" role="group" aria-label="Número de cuotas">
                    <button type="button" onClick={() => bumpInstallments(-1)} aria-label="Menos cuotas">−</button>
                    <div className="cobratick-stepper-value">
                      <strong>{installmentCount}</strong>
                      <span>{FREQUENCY_UNIT[frequency]}</span>
                    </div>
                    <button type="button" onClick={() => bumpInstallments(1)} aria-label="Más cuotas">+</button>
                  </div>
                  <div className="cobratick-option-row">
                    {QUICK_INSTALLMENTS.map((value) => (
                      <button
                        key={value}
                        type="button"
                        className={installmentCount === value ? 'is-active' : undefined}
                        onClick={() => setInstallmentCount(value)}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="cobratick-config-card">
                  <div className="cobratick-config-card-head">
                    <span>INTERÉS</span>
                    <strong className="is-muted">% Fijo</strong>
                  </div>
                  <div className="cobratick-stepper" role="group" aria-label="Interés">
                    <button type="button" onClick={() => bumpInterest(-1)} aria-label="Bajar interés">−</button>
                    <div className="cobratick-stepper-value">
                      <strong>{interestRate}</strong>
                      <span>%</span>
                    </div>
                    <button type="button" onClick={() => bumpInterest(1)} aria-label="Subir interés">+</button>
                  </div>
                  <div className="cobratick-option-row">
                    {QUICK_INTEREST.map((value) => (
                      <button
                        key={value}
                        type="button"
                        className={interestRate === value ? 'is-active' : undefined}
                        onClick={() => setInterestRate(value)}
                      >
                        {value}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="cobratick-field">
                <span>PRIMER COBRO PROGRAMADO</span>
                <div className="cobratick-date-card">
                  <CalendarDays size={16} />
                  <div>
                    <strong>{firstDueLabel}</strong>
                    <span>Inicio del cronograma de cuotas</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="cobratick-form-card cobratick-summary-card">
              <div className="cobratick-loan-summary-figma">
                <article>
                  <span>{cuotaLabel}</span>
                  <strong>
                    $ {moneyPlain(preview.installmentAmount).split('.')[0]}
                    <small>.{moneyPlain(preview.installmentAmount).split('.')[1]}</small>
                  </strong>
                  <em className="cobratick-interest-pill">Interés fijo {interestRate}%</em>
                </article>
                <article className="is-right">
                  <span>TOTAL A DEVOLVER</span>
                  <strong>
                    $ {moneyPlain(preview.totalReturn).split('.')[0]}
                    <small>.{moneyPlain(preview.totalReturn).split('.')[1]}</small>
                  </strong>
                  <em className="is-gain">+ $ {moneyPlain(preview.expectedGain).split('.')[0]} ganancia</em>
                </article>
              </div>
              <div className="cobratick-form-bullets">
                <span className="dot-blue">Capital: ${moneyPlain(loanAmount)}</span>
                <span className="dot-green">Interés total: ${moneyPlain(preview.expectedGain)}</span>
                <span className="dot-gray">Plan: {installmentCount} pagos {FREQUENCY_PLAN[frequency]}</span>
                <span className="dot-yellow">Fin: {endDueLabel}</span>
              </div>
            </section>

            <section className="cobratick-form-card">
              <label className="cobratick-field">
                <span>Nota interna o destino del crédito (opcional)</span>
                <input
                  value={internalNote}
                  onChange={(event) => setInternalNote(event.target.value)}
                  placeholder="Ej: Mercadería kiosco / Refuerzo fin de mes"
                />
              </label>

              <div className="cobratick-whatsapp-row">
                <div className="cobratick-whatsapp-copy">
                  <span className="cobratick-whatsapp-icon" aria-hidden="true">
                    <MessageCircle size={12} />
                  </span>
                  <div>
                    <strong>Enviar comprobante por WhatsApp</strong>
                    <span>Envía el cronograma de cuotas al crearlo</span>
                  </div>
                </div>
                <button
                  type="button"
                  className={`cobratick-switch ${sendWhatsappProof ? 'is-on' : ''}`}
                  onClick={() => setSendWhatsappProof((value) => !value)}
                  aria-pressed={sendWhatsappProof}
                  aria-label="Enviar comprobante por WhatsApp"
                >
                  <span />
                </button>
              </div>
            </section>

            <button type="submit" className="cobratick-primary cobratick-form-submit" disabled={!canCreateLoan}>
              <Check size={15} /> Confirmar y Crear Préstamo
            </button>
            <button type="button" className="cobratick-form-cancel" onClick={() => setScreen('home')}>
              Cancelar y descartar
            </button>
          </form>
        ) : null}

        {screen === 'loan-detail' && selectedLoan ? (
          <div className="cobratick-screen cobratick-loan cobratick-enter">
            <header className="cobratick-loan-toolbar">
              <button type="button" className="cobratick-back cobratick-loan-nav-back" onClick={() => setScreen('home')}>
                ←
              </button>
              <strong>Ver préstamo</strong>
            </header>

            <div className="cobratick-loan-identity">
              <h3 className="cobratick-loan-name">{selectedLoan.clientName}</h3>
              <p>{selectedProfile?.alias}</p>
            </div>

            <section className="cobratick-loan-contact-card">
              <div className="cobratick-loan-contact-top">
                <div className="cobratick-loan-phone-chip">
                  <Phone size={12} />
                  <span>{selectedProfile?.phone}</span>
                </div>
                <div className="cobratick-loan-contact-actions">
                  <button type="button" aria-label="Enviar mensaje">
                    <MessageCircle size={13} />
                  </button>
                  <button type="button" aria-label="Llamar">
                    <Phone size={13} />
                  </button>
                </div>
              </div>
              <div className="cobratick-loan-contact-grid">
                <div>
                  <span>Estado</span>
                  <strong>{selectedProfile?.status}</strong>
                </div>
                <div>
                  <span>Sistema</span>
                  <strong>{selectedProfile?.system}</strong>
                </div>
              </div>
            </section>

            <section className="cobratick-loan-summary-block">
              <div className="cobratick-loan-summary-head">Resumen del préstamo</div>
              <div className="cobratick-loan-summary-card">
                <div className="cobratick-loan-summary-grid">
                  <article>
                    <span>Saldo pendiente</span>
                    <strong>{money(pendingBalance).replace(',00', '.00')}</strong>
                  </article>
                  <article>
                    <span>Capital</span>
                    <strong>{money(selectedLoan.capital).replace(',00', '.00')}</strong>
                  </article>
                  <article>
                    <span>Próxima cuota</span>
                    <strong>{selectedNextPending ? selectedLoan.homeAmountLabel ?? '$300.00' : '$0.00'}</strong>
                  </article>
                  <article>
                    <span>Vence</span>
                    <strong>{selectedNextPending ? dueSlashLabel(selectedNextPending.dueDate) : '-'}</strong>
                  </article>
                </div>
                <div className="cobratick-loan-progress-track">
                  <span style={{ width: `${progressValue}%` }} />
                </div>
                <p className="cobratick-loan-progress-note">
                  Cuota #{Math.min(paidInstallments + 1, selectedLoan.installments.length)} de {selectedLoan.installments.length}
                </p>
              </div>
            </section>
            <div className="cobratick-loan-installments-head">
              <h4>Cuotas</h4>
              <span>{paidInstallments} de {selectedLoan.installments.length} pagadas</span>
            </div>

            <div className="cobratick-loan-installment-cards">
              {selectedLoan.installments.slice(0, 5).map((item) => {
                const actionable = item.status !== 'cobrado'
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`cobratick-loan-installment-card ${actionable ? '' : 'is-done'}`}
                    onClick={() => actionable && requestCollect(item.id)}
                    disabled={!actionable}
                  >
                    <div className="cobratick-loan-installment-index">#{item.id}</div>
                    <div className="cobratick-loan-installment-copy">
                      <strong>{selectedLoan.homeAmountLabel ?? '$300.00'}</strong>
                      <span>Vence {dueSlashLabel(item.dueDate)}</span>
                    </div>
                    <em className={installmentStatusClass(item, today)}>{installmentStatusLabel(item, today)}</em>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              className="cobratick-primary cobratick-loan-pay-cta"
              onClick={() => selectedNextPending && requestCollect(selectedNextPending.id)}
              disabled={!selectedNextPending}
            >
              Registrar pago
            </button>

            <button type="button" className="cobratick-loan-link-btn" onClick={() => setScreen('home')}>
              Volver al listado
            </button>

            <div className="cobratick-list-card" hidden>
              <div className="cobratick-list-head">
                <h4>Cuotas</h4>
                <span>Tocá una pendiente para cobrar</span>
              </div>
              <ul className="cobratick-installments">
                {selectedLoan.installments.map((item) => {
                  const actionable = item.status !== 'cobrado'
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={actionable ? 'cobratick-installment-btn' : 'cobratick-installment-btn is-done'}
                        onClick={() => actionable && requestCollect(item.id)}
                        disabled={!actionable}
                      >
                        <div>
                          <strong>Cuota #{item.id}</strong>
                          <span>Vence {dueLabel(item.dueDate)}</span>
                        </div>
                        <div className="cobratick-installment-right">
                          <strong>{money(item.amount)}</strong>
                          <em className={installmentStatusClass(item, today)}>
                            {installmentStatusLabel(item, today)}
                          </em>
                        </div>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            {confirmInstallment ? (
              <div className="cobratick-sheet" role="dialog" aria-modal="true" aria-labelledby="cobratick-confirm-title">
                <div className="cobratick-sheet-card">
                  <p id="cobratick-confirm-title" className="cobratick-sheet-title">
                    ¿Registrar cobro?
                  </p>
                  <p className="cobratick-sheet-body">
                    Cuota #{confirmInstallment.id} · {money(confirmInstallment.amount)}
                    <br />
                    {selectedLoan.clientName}
                  </p>
                  <div className="cobratick-sheet-actions">
                    <button type="button" className="cobratick-secondary" onClick={() => setConfirmInstallmentId(null)}>
                      Cancelar
                    </button>
                    <button type="button" className="cobratick-primary" onClick={confirmCollect}>
                      Confirmar cobro
                    </button>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        {toast ? <div className="cobratick-toast">{toast}</div> : null}
      </div>

      <ol className="cobratick-steps">
        <li className={screen === 'cover' ? 'is-active' : undefined}>1. Portada</li>
        <li className={screen === 'login' ? 'is-active' : undefined}>2. Login</li>
        <li className={screen === 'home' ? 'is-active' : undefined}>3. Inicio</li>
        <li className={screen === 'new-loan' || screen === 'loan-detail' ? 'is-active' : undefined}>4. Demo</li>
      </ol>
    </div>
  )
}
