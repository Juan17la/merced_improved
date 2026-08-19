"use client";

import { useEffect, useState } from "react";
import { Fraunces, Inter } from "next/font/google";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const SOMOS = ["Heladería", "Pastelería", "Restaurante"];

const SERVICIOS = [
  {
    title: "Domicilios",
    copy:
      "Disponibles todos los días de 7:00 a.m. a 10:00 p.m. Llama a nuestro Call Center y te atendemos con gusto.",
    detail: "7374343 · 729600 · 3183659474",
    cta: "Llamar",
    href: "tel:6027374343",
  },
  {
    title: "Menú digital",
    copy:
      "Descarga la carta completa en PDF y revisa todas nuestras categorías, precios y opciones desde tu celular.",
    detail: "Actualizada 2026",
    cta: "Descargar carta",
    href: "https://lamerced.com.co/wp-content/uploads/2026/06/Carta_LaMerced_JunAct.pdf",
  },
  {
    title: "Síguenos",
    copy:
      "Entérate primero de promociones, nuevos platos y novedades de nuestros locales en Pasto e Ipiales.",
    detail: "Facebook",
    cta: "Seguir",
    href: "https://www.facebook.com/RestaurantesLaMerced/",
  },
];

const CATEGORIAS = [
  "Desayunos",
  "Bebidas Calientes",
  "Acompañantes",
  "Consomés y Cremas",
  "Platos Típicos",
  "Ensaladas y Ceviches",
  "Pastas | Lasaña",
  "Pizzas",
  "Pescados y Mariscos",
  "Ensaladas de Frutas",
  "Postres",
  "Bebidas Frías",
  "Comidas Rápidas",
  "Carne de Res",
  "Carnes de Cerdo",
  "Pollo",
];

const LOCALES_PASTO = [
  "La Aurora — Cra 36 #12-14",
  "Centro — Cra 22 #17-37",
  "Av. Boyacá — Calle 12 #20-45",
  "Frente Alkosto Centro — Calle 19 #28-54",
  "Plazoleta C.C. Único",
];

const LOCAL_IPIALES = "Carrera 1N #10-30, Av. Panamericana";

const MENU_PDF =
  "https://lamerced.com.co/wp-content/uploads/2026/06/Carta_LaMerced_JunAct.pdf";
const FACEBOOK_URL = "https://www.facebook.com/RestaurantesLaMerced/";


const CAROUSEL_SLIDES = [
  { src: "https://lamerced.com.co/wp-content/uploads/2018/07/ComboParrilla3-1024x683.jpg", label: "Platos Típicos" },
  { src: "https://lamerced.com.co/wp-content/uploads/2018/07/Pasta6-1024x683.jpg", label: "Pastas | Lasaña" },
  { src: "https://lamerced.com.co/wp-content/uploads/2018/07/Pasta1-1024x683.jpg", label: "Pastas | Lasaña" },
  { src: "https://lamerced.com.co/wp-content/uploads/2018/07/Parrilla1-1024x683.jpg", label: "Pastas | Lasaña" },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="block text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B8863B]">
      {children}
    </span>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12l5 2v3a2 2 0 0 1-2 2C10.5 19 5 13.5 5 5a2 2 0 0 1 1-2Z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 3v12m0 0-4-4m4 4 4-4M5 19h14" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H17V3.6C16.7 3.55 15.7 3.5 14.5 3.5c-2.5 0-4.2 1.5-4.2 4.3v2.1H7.6V13h2.7v8h3.2Z" />
    </svg>
  );
}

const SERVICE_ICONS = [PhoneIcon, DownloadIcon, FacebookIcon];

function Carousel() {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % CAROUSEL_SLIDES.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="w-full">
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#3A0C13] bg-[#1B1815] sm:aspect-[3/4]">
        {CAROUSEL_SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: i === index ? 1 : 0 }}
            aria-hidden={i !== index}
          >
            {!failed[i] ? (
              <img
                src={slide.src}
                alt={slide.label}
                className="h-full w-full object-cover"
                onError={() => setFailed((f) => ({ ...f, [i]: true }))}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#6E1423]">
                <span className="font-[var(--font-display)] text-2xl italic text-[#F1ECE3]">
                  {slide.label}
                </span>
                <span className="text-[11px] uppercase tracking-[0.3em] text-[#F1ECE3]/50">
                  La Merced
                </span>
              </div>
            )}
          </div>
        ))}

        <button
          aria-label="Anterior"
          onClick={() =>
            setIndex((i) => (i - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length)
          }
          className="absolute left-3 top-1/2 -translate-y-1/2 border border-[#F1ECE3]/40 px-2 py-2 text-[#F1ECE3] transition hover:border-[#F1ECE3] hover:bg-[#F1ECE3]/10"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 5 8 12l7 7" />
          </svg>
        </button>
        <button
          aria-label="Siguiente"
          onClick={() => setIndex((i) => (i + 1) % CAROUSEL_SLIDES.length)}
          className="absolute right-3 top-1/2 -translate-y-1/2 border border-[#F1ECE3]/40 px-2 py-2 text-[#F1ECE3] transition hover:border-[#F1ECE3] hover:bg-[#F1ECE3]/10"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m9 5 7 7-7 7" />
          </svg>
        </button>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {CAROUSEL_SLIDES.map((_, i) => (
            <button
              key={i}
              aria-label={`Ir a la diapositiva ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-[3px] w-6 transition-colors ${
                i === index ? "bg-[#B8863B]" : "bg-[#F1ECE3]/35"
              }`}
            />
          ))}
        </div>
      </div>

      <a
        href={MENU_PDF}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 flex w-full items-center justify-center gap-2 border border-[#1B1815] bg-[#1B1815] py-3.5 text-sm font-semibold uppercase tracking-[0.15em] text-[#F1ECE3] transition hover:bg-[#F1ECE3] hover:text-[#1B1815]"
      >
        <DownloadIcon />
        Ver la carta completa
      </a>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function Home() {
  return (
    <div
      className={`${fraunces.variable} ${inter.variable} flex min-h-screen w-full flex-col bg-[#F1ECE3] font-[var(--font-body)] text-[#1B1815]`}
    >
      <header
        id="header"
        className="fixed z-50 flex w-full items-center justify-between border-b border-[#1B1815]/10 bg-[#F1ECE3]/95 px-6 py-4 backdrop-blur sm:px-10"
      >
        <div className="w-16">
          <a href="https://lamerced.com.co" title="La Merced" rel="home">
            <img
              src="https://lamerced.com.co/wp-content/uploads/2018/07/Log5.png"
              alt="La Merced"
              className="w-full object-contain"
            />
          </a>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {[
            ["Inicio", "#inicio"],
            ["Servicios", "#servicios"],
            ["Fotos", "#fotos"],
            ["Hechos", "#hechos"],
            ["Contacto", "#contacto"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#1B1815] transition hover:text-[#6E1423]"
            >
              {label}
            </a>
          ))}
          <a
            href={MENU_PDF}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#1B1815] px-4 py-2 text-[13px] font-semibold uppercase tracking-[0.12em] transition hover:bg-[#1B1815] hover:text-[#F1ECE3]"
          >
            Carta
          </a>
        </nav>
      </header>

      <main className="pt-[76px]">
        {/* ------------------------------------------------------------- */}
        {/* INICIO                                                       */}
        {/* ------------------------------------------------------------- */}
        <section
          id="inicio"
          className="grid w-full grid-cols-1 gap-12 border-b border-[#1B1815]/10 px-6 py-14 sm:px-10 md:grid-cols-2 md:gap-16 md:py-20"
        >
          <div className="order-2 md:order-1">
            <Carousel />
          </div>

          <div className="order-1 flex flex-col justify-center md:order-2">
            <Eyebrow>Pasto · Ipiales</Eyebrow>
            <h1 className="mt-3 font-[var(--font-display)] text-4xl leading-[1.08] sm:text-5xl">
              Somos{" "}
              {SOMOS.map((s, i) => (
                <span key={s}>
                  <span className="italic text-[#6E1423]">{s}</span>
                  {i < SOMOS.length - 1 ? (
                    <span className="not-italic text-[#1B1815]">, </span>
                  ) : null}
                </span>
              ))}
              .
            </h1>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#1B1815]/75">
              Un universo de comida donde siempre hay una opción, a cualquier
              hora del día. Desde el desayuno hasta el postre, cada plato
              está pensado para cualquier gusto.
            </p>

            <div className="mt-8 flex flex-wrap gap-6 border-t border-[#1B1815]/10 pt-6 text-sm">
              <div>
                <span className="block font-semibold">Domicilios</span>
                <span className="text-[#1B1815]/60">7:00 a.m. – 10:00 p.m.</span>
              </div>
              <div>
                <span className="block font-semibold">Call Center</span>
                <span className="text-[#1B1815]/60">
                  7374343 · 729600 · 3183659474
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* SERVICIOS                                                    */}
        {/* ------------------------------------------------------------- */}
        <section
          id="servicios"
          className="border-b border-[#1B1815]/10 px-6 py-16 sm:px-10 md:py-24"
        >
          <div className="mb-12 max-w-lg">
            <Eyebrow>Lo que ofrecemos</Eyebrow>
            <h2 className="mt-3 font-[var(--font-display)] text-3xl sm:text-4xl">
              Servicios pensados para llegar a ti
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px bg-[#1B1815]/10 sm:grid-cols-3">
            {SERVICIOS.map((s, i) => {
              const Icon = SERVICE_ICONS[i];
              return (
                <div
                  key={s.title}
                  className="flex flex-col justify-between bg-[#F1ECE3] p-8"
                >
                  <div>
                    <span className="flex h-9 w-9 items-center justify-center border border-[#1B1815]/25 text-[#6E1423]">
                      <Icon />
                    </span>
                    <h3 className="mt-5 font-[var(--font-display)] text-xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#1B1815]/70">
                      {s.copy}
                    </p>
                  </div>

                  <div className="mt-8">
                    <span className="block text-xs uppercase tracking-[0.15em] text-[#1B1815]/45">
                      {s.detail}
                    </span>
                    <a
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="mt-3 inline-block border-b border-[#6E1423] text-sm font-semibold text-[#6E1423] transition hover:border-[#1B1815] hover:text-[#1B1815]"
                    >
                      {s.cta} →
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* HECHOS — the signature element: menu index                   */}
        {/* ------------------------------------------------------------- */}
        <section
          id="hechos"
          className="border-b border-[#1B1815]/10 bg-[#1B1815] px-6 py-16 text-[#F1ECE3] sm:px-10 md:py-24"
        >
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,320px)_1fr] md:gap-20">
            <div>
              <Eyebrow>Nuestra carta, en números</Eyebrow>
              <p className="mt-3 font-[var(--font-display)] text-7xl leading-none sm:text-8xl">
                +78
              </p>
              <p className="mt-3 text-sm uppercase tracking-[0.15em] text-[#F1ECE3]/55">
                Platos diferentes
              </p>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-[#F1ECE3]/70">
                Repartidos en {CATEGORIAS.length} categorías, de desayuno a
                postre — siempre hay algo nuevo para probar.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-0 border-t border-[#F1ECE3]/15 sm:grid-cols-2">
              {CATEGORIAS.map((cat) => (
                <div
                  key={cat}
                  className="flex items-baseline justify-between border-b border-[#F1ECE3]/15 py-4"
                >
                  <span className="font-[var(--font-display)] text-lg italic">
                    {cat}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* FOTOS                                                        */}
        {/* ------------------------------------------------------------- */}
        <section id="fotos" className="border-b border-[#1B1815]/10 px-6 py-16 sm:px-10 md:py-24">
          <div className="mb-12 max-w-lg">
            <Eyebrow>Galería</Eyebrow>
            <h2 className="mt-3 font-[var(--font-display)] text-3xl sm:text-4xl">
              Un vistazo a lo que preparamos
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {[
              "Desayunos",
              "Platos Típicos",
              "Pastas",
              "Postres",
              "Pizzas",
              "Pescados y Mariscos",
              "Heladería",
              "Bebidas Frías",
            ].map((label, i) => (
              <div
                key={label}
                className={`flex aspect-square flex-col justify-end border border-[#1B1815]/10 p-4 ${
                  i % 3 === 0 ? "bg-[#6E1423] text-[#F1ECE3]" : "bg-[#E4DCCC]"
                }`}
              >
                <span className="font-[var(--font-display)] text-base italic">
                  {label}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#1B1815]/45">
            Fotografías próximamente — reemplaza estos espacios en{" "}
            <code className="font-mono">/public/images/galeria</code>.
          </p>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* CONTACTO                                                     */}
        {/* ------------------------------------------------------------- */}
        <section
          id="contacto"
          className="flex flex-col items-start gap-8 px-6 py-16 sm:px-10 md:flex-row md:items-center md:justify-between md:py-24"
        >
          <div>
            <Eyebrow>Contacto</Eyebrow>
            <h2 className="mt-3 max-w-md font-[var(--font-display)] text-3xl sm:text-4xl">
              ¿Antojo de algo rico? Llámanos.
            </h2>
          </div>

          <a
            href="tel:6027374343"
            className="flex items-center gap-3 border border-[#1B1815] px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] transition hover:bg-[#1B1815] hover:text-[#F1ECE3]"
          >
            <PhoneIcon />
            7374343
          </a>
        </section>
      </main>

      {/* ------------------------------------------------------------- */}
      {/* FOOTER                                                       */}
      {/* ------------------------------------------------------------- */}
      <footer className="border-t border-[#1B1815]/10 bg-[#E4DCCC] px-6 py-14 sm:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <img
              src="https://lamerced.com.co/wp-content/uploads/2018/07/LogBlanco-150x150.png"
              alt="La Merced"
              className="mb-4 w-14 opacity-80 invert"
            />
            <h3 className="font-[var(--font-display)] text-lg italic">Pasto</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-[#1B1815]/70">
              {LOCALES_PASTO.map((loc) => (
                <li key={loc}>{loc}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-[var(--font-display)] text-lg italic">Ipiales</h3>
            <p className="mt-3 text-sm text-[#1B1815]/70">{LOCAL_IPIALES}</p>
          </div>

          <div className="sm:text-right">
            <h3 className="font-[var(--font-display)] text-lg italic">Síguenos</h3>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#1B1815] sm:justify-end"
            >
              <FacebookIcon />
              Facebook
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#1B1815]/15 pt-6 text-xs text-[#1B1815]/55 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} La Merced. Todos los derechos reservados.</span>
          <span>Pasto · Ipiales, Colombia</span>
        </div>
      </footer>
    </div>
  );
}