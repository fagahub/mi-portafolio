"use client";

import { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "E-commerce de moda urbana",
    type: "Diseño UI + Desarrollo Frontend",
    result: "Aumento del 37% en conversiones durante el primer trimestre.",
  },
  {
    title: "Landing premium para SaaS",
    type: "Branding digital + Web performance",
    result: "Tiempo de carga menor a 1.2s y +52% en leads calificados.",
  },
  {
    title: "Portafolio para estudio creativo",
    type: "Dirección visual + Animación CSS",
    result: "Nueva identidad online que cerró 4 clientes en 6 semanas.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Estrategia",
    text: "Defino objetivos, audiencia y propuesta visual para que el sitio venda por ti.",
  },
  {
    step: "02",
    title: "Diseño",
    text: "Construyo una interfaz con jerarquía clara, personalidad fuerte y experiencia memorable.",
  },
  {
    step: "03",
    title: "Desarrollo",
    text: "Implemento en Next.js + Tailwind con foco en rendimiento, detalle visual y escalabilidad.",
  },
  {
    step: "04",
    title: "Optimización",
    text: "Mido comportamiento real, ajusto conversiones y dejo todo listo para crecer.",
  },
];

const pricing = [
  {
    label: "Tarifa por hora",
    value: "$20.000",
    sub: "CLP / hora",
    desc: "Para ajustes, mejoras y proyectos pequeños. Pagas solo lo que necesitas, sin compromisos.",
    cta: false,
  },
  {
    label: "Proyectos grandes",
    value: "A convenir",
    sub: "precio cerrado",
    desc: "Para sitios completos, e-commerce o productos digitales. Hablamos y llegamos a un acuerdo que funcione para los dos.",
    cta: true,
  },
];

function useTypewriter(words, speed = 80, pause = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timeout;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), speed);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), speed / 2);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, wordIndex, words, speed, pause]);

  return displayed;
}

// Scroll reveal con ref individual
function RevealSection({ children, className, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
          obs.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(36px)",
        transition: `opacity 0.75s ease, transform 0.75s ease`,
      }}
    >
      {children}
    </div>
  );
}

function TiltCard({ children, className }) {
  const ref = useRef(null);
  const handleMouseMove = (e) => {
    const card = ref.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -8;
    const rotateY = ((x - cx) / cx) * 8;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  };
  const handleMouseLeave = () => {
    ref.current.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)";
  };
  return (
    <article
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{ transition: "transform 0.25s ease, border-color 0.3s, background 0.3s" }}
    >
      {children}
    </article>
  );
}

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top = e.clientY + "px";
      }
    };
    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.13;
      ring.current.y += (pos.current.y - ring.current.y) * 0.13;
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + "px";
        ringRef.current.style.top = ring.current.y + "px";
      }
      requestAnimationFrame(animate);
    };
    const grow = () => { if (ringRef.current) ringRef.current.classList.add("cursor-grow"); };
    const shrink = () => { if (ringRef.current) ringRef.current.classList.remove("cursor-grow"); };
    document.addEventListener("mousemove", move);
    document.querySelectorAll("a, button, article").forEach((el) => {
      el.addEventListener("mouseenter", grow);
      el.addEventListener("mouseleave", shrink);
    });
    animate();
    return () => document.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-between border-b py-4 backdrop-blur transition-all duration-500"
      style={{
        borderColor: scrolled ? "rgba(248,255,61,0.25)" : "rgba(255,255,255,0.1)",
        background: scrolled ? "rgba(7,7,7,0.97)" : "rgba(7,7,7,0.8)",
        boxShadow: scrolled ? "0 4px 32px rgba(248,255,61,0.06)" : "none",
      }}
    >
      <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#f8ff3d]">
        Freelance Web Designer
      </span>
      <nav className="hidden gap-7 text-xs font-medium uppercase tracking-[0.14em] text-zinc-300 md:flex">
        <a className="transition hover:text-[#f8ff3d]" href="#sobre-mi">Sobre mi</a>
        <a className="transition hover:text-[#f8ff3d]" href="#proyectos">Proyectos</a>
        <a className="transition hover:text-[#f8ff3d]" href="#proceso">Proceso</a>
        <a className="transition hover:text-[#f8ff3d]" href="#precios">Precios</a>
        <a className="transition hover:text-[#f8ff3d]" href="#contacto">Contacto</a>
      </nav>
    </header>
  );
}

export default function HomePage() {
  const typeText = useTypewriter(["de alto nivel", "que convierte", "que impacta", "que te diferencia"]);

  return (
    <div className="bg-[#070707] text-zinc-100 selection:bg-[#f8ff3d] selection:text-black" style={{ cursor: "none" }}>
      <CustomCursor />

      <style jsx global>{`
        * { cursor: none !important; }
        .cursor-dot {
          position: fixed; width: 8px; height: 8px;
          background: #f8ff3d; border-radius: 50%;
          pointer-events: none; z-index: 9999;
          transform: translate(-50%, -50%);
        }
        .cursor-ring {
          position: fixed; width: 36px; height: 36px;
          border: 1.5px solid rgba(248,255,61,0.5); border-radius: 50%;
          pointer-events: none; z-index: 9998;
          transform: translate(-50%, -50%);
          transition: width 0.3s, height 0.3s, border-color 0.3s;
        }
        .cursor-ring.cursor-grow { width: 60px; height: 60px; border-color: rgba(248,255,61,0.9); }
        html { scroll-behavior: smooth; }
        body { background: #070707; }
        .neon-glow {
          text-shadow: 0 0 10px rgba(248,255,61,0.45), 0 0 28px rgba(248,255,61,0.25);
        }
        .line-shimmer::after {
          content: ""; position: absolute; inset: 0; transform: translateX(-100%);
          background: linear-gradient(90deg, transparent 0%, rgba(248,255,61,0.2) 45%, rgba(248,255,61,0.52) 50%, rgba(248,255,61,0.2) 55%, transparent 100%);
          animation: shimmer 4.4s linear infinite;
        }
        .typewriter::after { content: "|"; color: #f8ff3d; animation: blink 0.75s step-end infinite; }
        @keyframes blink { 0%,100% { opacity:1; } 50% { opacity:0; } }
        @keyframes fadeUp {
          from { opacity:0; transform:translate3d(0,26px,0); }
          to { opacity:1; transform:translate3d(0,0,0); }
        }
        @keyframes shimmer { 100% { transform: translateX(100%); } }
        .soft-fade-up { animation: fadeUp 1s ease-out both; }
        .soft-fade-up-delay { animation: fadeUp 1.25s ease-out both; animation-delay: 0.2s; }
        .soft-fade-up-delay-2 { animation: fadeUp 1.45s ease-out both; animation-delay: 0.4s; }
        .price-featured { background: linear-gradient(135deg, rgba(248,255,61,0.08), rgba(248,255,61,0.02)); }
      `}</style>

      <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-24 px-6 py-10 md:px-10 lg:gap-28 lg:px-16">
        <Navbar />

        {/* HERO */}
        <section className="soft-fade-up grid gap-8 pt-4 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <div className="space-y-7">
            <p className="inline-flex rounded-full border border-[#f8ff3d]/50 bg-[#f8ff3d]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#f8ff3d]">
              Diseño que impacta. Código que convierte.
            </p>
            <h1 className="max-w-3xl text-5xl font-black uppercase leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-8xl">
              Web Design
              <span className="neon-glow typewriter block text-[#f8ff3d] min-h-[1.1em]">{typeText}</span>
              para marcas con ambición
            </h1>
          </div>
          <div className="soft-fade-up-delay relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] p-6">
            <p className="text-sm leading-relaxed text-zinc-200">
              Este sitio fue diseñado y desarrollado por mí mismo — úsalo como prueba de mi trabajo.
              Cada píxel, cada interacción y cada línea de código refleja la forma en que construyo productos digitales serios.
            </p>
            <div className="line-shimmer pointer-events-none absolute inset-0" />
          </div>
        </section>

        {/* SOBRE MÍ */}
        <RevealSection id="sobre-mi" className="grid gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-8 lg:grid-cols-[1fr_1.2fr]">
          <h2 className="text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-white md:text-4xl">Sobre mi</h2>
          <p className="text-lg leading-relaxed text-zinc-300">
            Soy diseñador web freelance especializado en crear experiencias visuales premium para marcas que quieren diferenciarse.
            Combino dirección de arte, UX y desarrollo frontend para entregar sitios que no solo se ven increíbles: venden, posicionan y elevan la percepción de valor.
          </p>
        </RevealSection>

        {/* PROYECTOS */}
        <section id="proyectos" className="space-y-8">
          <RevealSection className="flex items-end justify-between gap-6">
            <h2 className="text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-white md:text-5xl">Proyectos</h2>
            <span className="text-xs uppercase tracking-[0.2em] text-[#f8ff3d]">Casos seleccionados</span>
          </RevealSection>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project, i) => (
              <RevealSection key={project.title} delay={i * 100}>
                <TiltCard className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-[#f8ff3d]/60 hover:bg-white/[0.06] h-full">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm uppercase tracking-[0.15em] text-[#f8ff3d]">{project.type}</p>
                  <p className="mt-5 text-sm leading-relaxed text-zinc-300">{project.result}</p>
                </TiltCard>
              </RevealSection>
            ))}
          </div>
        </section>

        {/* PROCESO */}
        <section id="proceso" className="space-y-8">
          <RevealSection>
            <h2 className="text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-white md:text-5xl">Proceso</h2>
          </RevealSection>
          <div className="grid gap-5 md:grid-cols-2">
            {processSteps.map((item, i) => (
              <RevealSection key={item.step} delay={i * 100}>
                <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-[#f8ff3d]/50 h-full">
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#f8ff3d]">{item.step}</span>
                  <h3 className="mt-2 text-2xl font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-zinc-300">{item.text}</p>
                </article>
              </RevealSection>
            ))}
          </div>
        </section>

        {/* PRECIOS */}
        <section id="precios" className="space-y-8">
          <RevealSection className="flex items-end justify-between gap-6">
            <h2 className="text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-white md:text-5xl">Precios</h2>
            <span className="text-xs uppercase tracking-[0.2em] text-[#f8ff3d]">Sin letra chica</span>
          </RevealSection>
          <div className="grid gap-6 md:grid-cols-2">
            {pricing.map((plan, i) => (
              <RevealSection key={plan.label} delay={i * 120}>
                <article className={`rounded-2xl border p-8 transition h-full ${plan.cta ? "price-featured border-[#f8ff3d]/40" : "border-white/10 bg-white/[0.03]"}`}>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f8ff3d]">{plan.label}</span>
                  <p className="mt-3 text-5xl font-black text-white">{plan.value}</p>
                  <p className="text-sm text-zinc-500 mt-1">{plan.sub}</p>
                  <p className="mt-5 text-zinc-300 leading-relaxed">{plan.desc}</p>
                  {plan.cta && (
                    <a
                      href="https://wa.me/56940610867"
                      className="mt-6 inline-block rounded-full bg-[#f8ff3d] px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-black transition hover:bg-white"
                    >
                      Conversemos →
                    </a>
                  )}
                </article>
              </RevealSection>
            ))}
          </div>
        </section>

        {/* CONTACTO */}
        <RevealSection id="contacto" className="rounded-3xl border border-[#f8ff3d]/40 bg-[#f8ff3d]/10 p-8">
          <h2 className="text-3xl font-black uppercase leading-[0.95] tracking-tight text-white md:text-5xl">Contacto</h2>
          <p className="mt-4 max-w-2xl text-lg text-zinc-300">
            Si quieres un sitio que represente el nivel real de tu marca, hablemos. Estoy disponible para proyectos freelance selectos.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <a
              href="mailto:gallegosaguilerafelipe@gmail.com"
              className="rounded-full border border-[#f8ff3d] px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#f8ff3d] transition hover:bg-[#f8ff3d] hover:text-black"
            >
              gallegosaguilerafelipe@gmail.com
            </a>
            <a
              href="https://wa.me/56940610867"
              className="rounded-full border border-[#f8ff3d] px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#f8ff3d] transition hover:bg-[#f8ff3d] hover:text-black"
            >
              WhatsApp +56 9 4061 0867
            </a>
          </div>
        </RevealSection>

        {/* FOOTER */}
        <footer className="border-t border-white/10 py-8 text-center text-xs uppercase tracking-[0.2em] text-zinc-600">
          © 2026 Felipe Gallegos — Diseñador Web Freelance
        </footer>
      </main>
    </div>
  );
}