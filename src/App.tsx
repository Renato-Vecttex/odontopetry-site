import { useEffect, useRef, type ReactNode } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  animate,
} from 'framer-motion'
import {
  Anchor,
  AlignCenterHorizontal,
  Sparkles,
  Layers,
  ShieldCheck,
  Smile,
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  MessageCircle,
  Star,
  HeartHandshake,
  Award,
  ChevronDown,
} from 'lucide-react'
import { clinica, tratamentos, depoimentos } from './data'

// ---------- Animação de entrada que REPETE ao rolar (once: false) ----------
function Reveal({
  children,
  delay = 0,
  y = 36,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-70px' }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

// ---------- Contador animado (repete ao voltar à tela) ----------
function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: false, margin: '-60px' })

  useEffect(() => {
    if (!inView || !ref.current) return
    const controls = animate(0, to, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, to, suffix])

  return <span ref={ref}>0{suffix}</span>
}

const icones: Record<string, ReactNode> = {
  anchor: <Anchor className="h-7 w-7" />,
  align: <AlignCenterHorizontal className="h-7 w-7" />,
  sparkles: <Sparkles className="h-7 w-7" />,
  layers: <Layers className="h-7 w-7" />,
  shield: <ShieldCheck className="h-7 w-7" />,
  smile: <Smile className="h-7 w-7" />,
}

// Traçado único do dente, perfeitamente simétrico em torno do eixo x=24
// (cada ponto da esquerda tem o espelho exato na direita) e centrado no
// viewBox 48x48: coroa de y=11.5 a raízes em y=36.5, centro vertical em 24.
const TOOTH_PATH =
  'M24 14.3C22.6 12.7 20.2 11.5 17.6 11.5C13.9 11.5 11 14.2 11 17.9C11 20.4 11.9 22.5 12.5 24.9C13.1 27.2 13.5 29.5 13.9 31.7C14.3 34 14.8 36.5 16.6 36.5C18.5 36.5 18.7 33.3 19.4 31.3C20 29.6 21.6 28.1 24 28.1C26.4 28.1 28 29.6 28.6 31.3C29.3 33.3 29.5 36.5 31.4 36.5C33.2 36.5 33.7 34 34.1 31.7C34.5 29.5 34.9 27.2 35.5 24.9C36.1 22.5 37 20.4 37 17.9C37 14.2 34.1 11.5 30.4 11.5C27.8 11.5 25.4 12.7 24 14.3Z'

function LogoMark({ className = 'h-10 w-10' }: { className?: string }) {
  // Símbolo próprio em SVG: dente estilizado e ereto dentro de um círculo.
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="2.5" opacity="0.35" />
      <path d={TOOTH_PATH} fill="currentColor" />
    </svg>
  )
}

function Header() {
  const links = [
    ['Sobre', '#sobre'],
    ['Tratamentos', '#tratamentos'],
    ['Responsável', '#responsavel'],
    ['Depoimentos', '#depoimentos'],
    ['Localização', '#localizacao'],
  ] as const
  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-teal-main/10 bg-white/85 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#inicio" className="flex items-center gap-3 text-teal-deep">
          <LogoMark className="h-10 w-10 text-teal-main" />
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold">{clinica.nome}</span>
            <span className="block text-[11px] uppercase tracking-[0.22em] text-teal-main">
              {clinica.slogan}
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-ink/75 lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="transition hover:text-teal-main">
              {label}
            </a>
          ))}
        </nav>
        <a
          href={clinica.whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-teal-main px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal-main/25 transition hover:-translate-y-0.5 hover:bg-teal-deep"
        >
          <MessageCircle className="h-4 w-4" />
          Agendar avaliação
        </a>
      </div>
    </motion.header>
  )
}

// Dentinhos em contorno descendo atrás do hero (bordas, visíveis mas elegantes).
function DentinhosFundo() {
  const dentes = [
    { left: '3%', size: 84, duration: 38, delay: -6, opacity: 0.3 },
    { left: '10%', size: 46, duration: 28, delay: -19, opacity: 0.24 },
    { left: '16%', size: 112, duration: 46, delay: -31, opacity: 0.2 },
    { left: '23%', size: 38, duration: 24, delay: -11, opacity: 0.26 },
    { left: '73%', size: 42, duration: 26, delay: -15, opacity: 0.26 },
    { left: '80%', size: 96, duration: 42, delay: -24, opacity: 0.22 },
    { left: '88%', size: 52, duration: 30, delay: -4, opacity: 0.28 },
    { left: '93%', size: 72, duration: 36, delay: -27, opacity: 0.24 },
  ]
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {dentes.map((d, i) => (
        <span
          key={i}
          className="tooth-drift absolute top-0 text-teal-main"
          style={{
            left: d.left,
            opacity: d.opacity,
            animationDuration: `${d.duration}s`,
            animationDelay: `${d.delay}s`,
          }}
        >
          <svg
            viewBox="0 0 48 48"
            style={{ width: d.size, height: d.size }}
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          >
            <path d={TOOTH_PATH} />
          </svg>
        </span>
      ))}
    </div>
  )
}

function Hero() {
  // Primeira tela minimalista: só o nome da clínica, muito respiro e os botões.
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-teal-mist via-white to-white px-5 pt-24 pb-16"
    >
      {/* Brilho suave de fundo, sem poluir */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-main/[0.07] blur-3xl" />
      </div>
      <DentinhosFundo />

      <div className="relative mx-auto w-full max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center text-teal-main"
        >
          <LogoMark className="h-24 w-24 sm:h-28 sm:w-28" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 font-display text-[clamp(3.75rem,13vw,8.5rem)] leading-[1.02] font-semibold tracking-[-0.01em] text-teal-deep"
        >
          {clinica.nome}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 text-base font-semibold tracking-[0.46em] text-teal-main uppercase sm:text-xl"
        >
          {clinica.slogan}
        </motion.p>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.85, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-12 h-px w-36 bg-teal-main/40"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5"
        >
          <a
            href={clinica.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full max-w-sm items-center justify-center gap-3 rounded-full bg-teal-main px-10 py-5 text-lg font-semibold text-white shadow-xl shadow-teal-main/25 transition hover:-translate-y-0.5 hover:bg-teal-deep sm:w-auto"
          >
            <MessageCircle className="h-6 w-6 shrink-0" />
            Agendar pelo WhatsApp
          </a>
          <a
            href="#tratamentos"
            className="inline-flex w-full max-w-sm items-center justify-center gap-2 rounded-full border border-teal-main/30 bg-white px-10 py-5 text-lg font-semibold text-teal-deep transition hover:-translate-y-0.5 hover:border-teal-main sm:w-auto"
          >
            Ver tratamentos
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#sobre"
        aria-label="Rolar para baixo"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-teal-main/60 transition hover:text-teal-main"
      >
        <ChevronDown className="h-7 w-7 animate-bounce" />
      </motion.a>
    </section>
  )
}

function Marquee() {
  const itens = ['Implantes', 'Ortodontia', 'Clareamento', 'Próteses', 'Clínica geral', 'Estética do sorriso', 'Prevenção']
  const linha = [...itens, ...itens]
  return (
    <div className="overflow-hidden border-y border-teal-main/10 bg-white py-5">
      <div className="animate-marquee flex w-max items-center gap-10">
        {linha.map((item, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-lg text-teal-deep/70">
            {item}
            <Sparkles className="h-4 w-4 text-teal-main/50" />
          </span>
        ))}
      </div>
    </div>
  )
}

function Sobre() {
  const diferenciais = [
    {
      icone: <Award className="h-6 w-6" />,
      titulo: `Cerca de ${clinica.anosExperiencia} anos de trajetória`,
      texto: 'Experiência construída paciente a paciente, com a confiança de quem volta e indica.',
    },
    {
      icone: <HeartHandshake className="h-6 w-6" />,
      titulo: 'Atendimento acolhedor',
      texto: 'Escuta antes de qualquer procedimento: entendemos sua história, seus medos e seus objetivos.',
    },
    {
      icone: <ShieldCheck className="h-6 w-6" />,
      titulo: 'Planejamento transparente',
      texto: 'Cada etapa do tratamento é explicada com clareza, sem surpresas no caminho.',
    },
  ]
  return (
    <section id="sobre" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <div className="grid items-start gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-main">Sobre a clínica</p>
          <h2 className="mt-4 font-display text-4xl leading-tight font-bold text-teal-deep">
            O cuidado com o seu sorriso começa muito antes da cadeira.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/70">
            Há cerca de {clinica.anosExperiencia} anos, a {clinica.nome} cuida da
            saúde bucal de Gravataí e região. Acreditamos que o sorriso é o traço
            mais marcante da nossa fisionomia — por isso, vamos além do tratamento:
            te damos razões para sorrir.
          </p>
          <p className="mt-4 leading-relaxed text-ink/70">
            Aqui, tecnologia e experiência caminham junto com um atendimento
            humano, no ritmo de cada paciente.
          </p>
          <figure className="mt-9 border-l-2 border-teal-main/40 pl-6">
            <blockquote className="font-display text-2xl leading-snug text-teal-deep italic">
              “O sorriso é o mais sincero cartão de visitas.”
            </blockquote>
            <figcaption className="mt-3 text-sm text-ink/60">
              {clinica.responsavel} · {clinica.cargo} · {clinica.cro}
            </figcaption>
          </figure>
          <div className="mt-10 flex flex-wrap gap-x-12 gap-y-5">
            <div>
              <p className="font-display text-4xl font-bold text-teal-deep">
                <Counter to={clinica.anosExperiencia} suffix="+" />
              </p>
              <p className="mt-1 text-sm text-ink/60">anos de experiência</p>
            </div>
            <div>
              <p className="font-display text-4xl font-bold text-teal-deep">
                <Counter to={1400} suffix="+" />
              </p>
              <p className="mt-1 text-sm text-ink/60">seguidores no Instagram</p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 font-display text-4xl font-bold text-teal-deep">
                5<Star className="h-7 w-7 fill-amber-400 text-amber-400" />
              </p>
              <p className="mt-1 text-sm text-ink/60">cuidado em cada detalhe</p>
            </div>
          </div>
          <a
            href={clinica.instagramLink}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-teal-main transition hover:text-teal-deep"
          >
            <Instagram className="h-5 w-5" />
            Siga {clinica.instagram} no Instagram
          </a>
        </Reveal>
        <div className="space-y-5">
          {diferenciais.map((d, i) => (
            <Reveal key={d.titulo} delay={i * 0.14}>
              <div className="group flex gap-5 rounded-3xl border border-teal-main/10 bg-teal-mist p-7 transition duration-500 hover:-translate-y-1 hover:bg-teal-soft hover:shadow-xl hover:shadow-teal-main/10">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-teal-main shadow-sm transition group-hover:scale-110">
                  {d.icone}
                </span>
                <span>
                  <span className="block font-display text-xl font-bold text-teal-deep">{d.titulo}</span>
                  <span className="mt-1.5 block leading-relaxed text-ink/70">{d.texto}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Tratamentos() {
  return (
    <section id="tratamentos" className="scroll-mt-24 bg-gradient-to-b from-teal-mist to-white py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-main">Tratamentos</p>
          <h2 className="mt-4 font-display text-4xl font-bold text-teal-deep">
            Tudo para o seu sorriso, em um só lugar
          </h2>
          <p className="mt-5 text-lg text-ink/70">
            Do cuidado preventivo à reabilitação completa, com planejamento
            individual para cada caso.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tratamentos.map((t, i) => (
            <Reveal key={t.titulo} delay={(i % 3) * 0.14}>
              <article className="group h-full rounded-[1.75rem] border border-teal-main/10 bg-white p-8 transition duration-500 hover:-translate-y-2 hover:border-teal-main/30 hover:shadow-2xl hover:shadow-teal-main/15">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-soft text-teal-main transition duration-500 group-hover:scale-110 group-hover:bg-teal-main group-hover:text-white">
                  {icones[t.icone]}
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold text-teal-deep">{t.titulo}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{t.descricao}</p>
                <a
                  href={clinica.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-main opacity-0 transition duration-500 group-hover:opacity-100"
                >
                  <MessageCircle className="h-4 w-4" /> Perguntar sobre {t.titulo.toLowerCase()}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Responsavel() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [50, -50])

  return (
    <section id="responsavel" ref={ref} className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="relative">
            <motion.div style={{ y }} className="absolute -top-8 -left-8 h-40 w-40 rounded-full bg-teal-soft" />
            <div className="relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-soft via-white to-teal-mist text-center shadow-xl shadow-teal-main/10">
              <LogoMark className="h-28 w-28 text-teal-main/70" />
              <p className="mt-6 px-8 font-display text-2xl font-bold text-teal-deep">
                {clinica.responsavel}
              </p>
              <p className="mt-1 text-sm tracking-wide text-ink/60">
                {clinica.cargo} · {clinica.cro}
              </p>
              <p className="mt-6 rounded-full bg-white px-4 py-1.5 text-xs text-ink/50 shadow-sm">
                Foto do profissional — espaço editável
              </p>
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-main">
              Responsável técnico
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight font-bold text-teal-deep">
              Quem cuida do seu sorriso
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 text-lg leading-relaxed text-ink/70">
              À frente da {clinica.nome} está {clinica.responsavel},{' '}
              {clinica.cargo.toLowerCase()} ({clinica.cro}), com cerca de{' '}
              {clinica.anosExperiencia} anos dedicados à odontologia em Gravataí.
            </p>
            <p className="mt-4 leading-relaxed text-ink/70">
              Uma trajetória construída com técnica, atualização constante e,
              principalmente, confiança: gerações de pacientes que cuidam do
              sorriso no mesmo lugar.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 grid grid-cols-2 gap-5">
              <div className="rounded-3xl bg-teal-mist p-6 text-center">
                <p className="font-display text-4xl font-bold text-teal-deep">
                  <Counter to={clinica.anosExperiencia} suffix="+" />
                </p>
                <p className="mt-1 text-sm text-ink/60">anos de experiência</p>
              </div>
              <div className="rounded-3xl bg-teal-mist p-6 text-center">
                <p className="font-display text-4xl font-bold text-teal-deep">
                  <Counter to={100} suffix="%" />
                </p>
                <p className="mt-1 text-sm text-ink/60">compromisso com você</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Depoimentos() {
  return (
    <section id="depoimentos" className="scroll-mt-24 bg-teal-deep py-24 text-white">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/60">Depoimentos</p>
          <h2 className="mt-4 font-display text-4xl font-bold">Quem sorri com a gente</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {depoimentos.map((d, i) => (
            <Reveal key={i} delay={i * 0.15}>
              <figure className="flex h-full flex-col rounded-[1.75rem] bg-white/[0.07] p-8 ring-1 ring-white/10 backdrop-blur transition duration-500 hover:-translate-y-2 hover:bg-white/[0.12]">
                <span className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-amber-300 text-amber-300" />
                  ))}
                </span>
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-white/90">
                  “{d.texto}”
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-5">
                  <span className="block font-semibold">{d.autor}</span>
                  <span className="text-sm text-white/55">{d.detalhe}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function LocalizacaoContato() {
  const mapaQuery = encodeURIComponent(
    `${clinica.nome}, ${clinica.endereco}, ${clinica.bairro}, Gravataí - RS`,
  )
  const rotaLink = `https://www.google.com/maps/dir/?api=1&destination=${mapaQuery}`
  return (
    <section id="localizacao" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <Reveal className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-main">
          Localização e contato
        </p>
        <h2 className="mt-4 font-display text-4xl font-bold text-teal-deep">
          Venha nos conhecer em Gravataí
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <div className="relative h-full overflow-hidden rounded-[2rem] border border-teal-main/10 shadow-xl shadow-teal-main/10">
            <iframe
              title={`Mapa — ${clinica.nome}`}
              src="https://www.google.com/maps?q=-29.931892,-51.075346&z=16&output=embed"
              className="h-full min-h-[380px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={rotaLink}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-teal-deep px-6 py-3 font-semibold text-white shadow-2xl transition hover:-translate-y-0.5 hover:bg-teal-main"
            >
              <MapPin className="h-5 w-5" />
              Como chegar
            </a>
          </div>
        </Reveal>

        <div className="space-y-5">
          <Reveal delay={0.08}>
            <div className="flex gap-5 rounded-3xl bg-teal-mist p-7">
              <MapPin className="h-7 w-7 shrink-0 text-teal-main" />
              <div>
                <h3 className="font-display text-xl font-bold text-teal-deep">Endereço</h3>
                <p className="mt-1.5 leading-relaxed text-ink/70">
                  {clinica.endereco}
                  <br />
                  {clinica.bairro} · {clinica.cidade}
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="flex gap-5 rounded-3xl bg-teal-mist p-7">
              <Clock className="h-7 w-7 shrink-0 text-teal-main" />
              <div>
                <h3 className="font-display text-xl font-bold text-teal-deep">Horários</h3>
                {clinica.horarios.map((h) => (
                  <p key={h.dias} className="mt-1.5 text-ink/70">
                    {h.dias}: <span className="font-semibold text-teal-deep">{h.horas}</span>
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="rounded-3xl bg-teal-mist p-7">
              <h3 className="font-display text-xl font-bold text-teal-deep">Fale com a clínica</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a
                  href={clinica.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-main px-5 py-3 font-semibold text-white shadow-lg shadow-teal-main/25 transition hover:-translate-y-0.5 hover:bg-teal-deep sm:col-span-2"
                >
                  <MessageCircle className="h-5 w-5" /> Agendar pelo WhatsApp
                </a>
                <a
                  href={clinica.telefoneLink}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-teal-main/25 bg-white px-5 py-3 font-semibold text-teal-deep transition hover:-translate-y-0.5"
                >
                  <Phone className="h-4 w-4" /> {clinica.telefoneDisplay}
                </a>
                <a
                  href={clinica.instagramLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-teal-main/25 bg-white px-5 py-3 font-semibold text-teal-deep transition hover:-translate-y-0.5"
                >
                  <Instagram className="h-4 w-4" /> {clinica.instagram}
                </a>
                <a
                  href={`mailto:${clinica.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-teal-main/25 bg-white px-5 py-3 font-semibold text-teal-deep transition hover:-translate-y-0.5 sm:col-span-2"
                >
                  <Mail className="h-4 w-4" /> {clinica.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function CtaFinal() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])
  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-to-br from-teal-main to-teal-deep py-24 text-center text-white">
      <motion.div style={{ y }} className="pointer-events-none absolute inset-0 flex items-center justify-center text-white/[0.07]">
        <LogoMark className="h-[420px] w-[420px]" />
      </motion.div>
      <div className="relative mx-auto max-w-3xl px-5">
        <Reveal>
          <h2 className="font-display text-4xl leading-tight font-bold sm:text-5xl">
            Pronto para ter mais razões para sorrir?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
            Agende uma avaliação e descubra o melhor plano para o seu sorriso —
            sem compromisso.
          </p>
          <a
            href={clinica.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 font-semibold text-teal-deep shadow-2xl transition hover:-translate-y-0.5 hover:shadow-white/20"
          >
            <MessageCircle className="h-5 w-5" />
            Chamar no WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#083f49] py-14 text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3 text-white">
            <LogoMark className="h-10 w-10" />
            <span className="leading-tight">
              <span className="block font-display text-xl font-bold">{clinica.nome}</span>
              <span className="block text-[11px] uppercase tracking-[0.22em] text-white/60">
                {clinica.slogan}
              </span>
            </span>
          </div>
          <p className="mt-5 leading-relaxed">
            Há cerca de {clinica.anosExperiencia} anos cuidando da saúde bucal de
            Gravataí e região.
          </p>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-white">Contato</h3>
          <ul className="mt-4 space-y-2.5">
            <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {clinica.endereco}, {clinica.bairro}, {clinica.cidade}</li>
            <li className="flex gap-2.5"><Phone className="mt-0.5 h-4 w-4 shrink-0" /> {clinica.telefoneDisplay}</li>
            <li className="flex gap-2.5"><Mail className="mt-0.5 h-4 w-4 shrink-0" /> {clinica.email}</li>
            <li className="flex gap-2.5"><Instagram className="mt-0.5 h-4 w-4 shrink-0" /> {clinica.instagram}</li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-white">Responsável técnico</h3>
          <p className="mt-4 leading-relaxed">
            {clinica.responsavel}
            <br />
            {clinica.cargo} · {clinica.cro}
          </p>
          <p className="mt-5 text-sm text-white/55">
            Site modelo de prospecção criado pela Vecttex. Textos, fotos e
            depoimentos editáveis.
          </p>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl border-t border-white/10 px-5 pt-6 text-sm text-white/50">
        © {new Date().getFullYear()} {clinica.nome} — {clinica.slogan}. Todos os direitos reservados.
      </div>
    </footer>
  )
}

function BotaoFlutuante() {
  return (
    <motion.a
      href={clinica.whatsappLink}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.6, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.6, type: 'spring', stiffness: 220, damping: 18 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Agendar pelo WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex h-15 w-15 items-center justify-center rounded-full bg-[#25d366] text-white shadow-2xl shadow-green-600/35"
      style={{ height: 60, width: 60 }}
    >
      <MessageCircle className="h-7 w-7" />
    </motion.a>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Sobre />
        <Tratamentos />
        <Responsavel />
        <Depoimentos />
        <LocalizacaoContato />
        <CtaFinal />
      </main>
      <Footer />
      <BotaoFlutuante />
    </div>
  )
}
