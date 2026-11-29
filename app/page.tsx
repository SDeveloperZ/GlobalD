import DiagonalMarqueeCarousel, { type CardItem } from "@/components/ui/great-ui-diagonal-marquee-carousel";
import { PriceMenu } from "@/components/sections/price-menu";
import { BookingForm } from "@/components/sections/booking-form";
import { BeforeAfter, type ParAntesDespues } from "@/components/sections/before-after";
import { NEGOCIO, PRECIOS, RESEÑA_GOOGLE, waLink } from "@/lib/negocio";
import {
  Droplets,
  Sofa,
  SprayCan,
  Sparkles,
  Coffee,
  MapPin,
  Clock,
  Phone,
  AtSign,
  Star,
  MessageCircle,
  Navigation,
  Bike,
  CalendarCheck,
  BellRing,
  Building2,
  Check,
  Gift,
  Users,
  Clock3,
  Percent,
  Receipt,
  Truck,
} from "lucide-react";

const autosLavados: CardItem[] = [
  { id: 1, url: "fotos/sm-d-peugeot-limpio.jpg", title: "Peugeot 208 recién lavado" },
  { id: 2, url: "fotos/sm-lavadero-0054.jpg", title: "Lavado exterior bajo techo" },
  { id: 3, url: "fotos/sm-d-butacas.jpg", title: "Butacas limpias" },
  { id: 4, url: "fotos/sm-lavadero-0045.jpg", title: "Frente de Global D Car Wash" },
  { id: 5, url: "fotos/sm-d-baul-limpio.jpg", title: "Baúl impecable" },
  { id: 6, url: "fotos/sm-lavadero-0053.jpg", title: "Hidrolavado" },
  { id: 7, url: "fotos/sm-d-peugeot-frente.jpg", title: "Terminación exterior" },
  { id: 8, url: "fotos/sm-lavadero-0056.jpg", title: "Autos en la playa de lavado" },
  { id: 9, url: "fotos/sm-d-aspirado.jpg", title: "Aspirado y cepillado de alfombras" },
  { id: 10, url: "fotos/sm-lavadero-0046.jpg", title: "Ingreso al lavadero" },
  { id: 11, url: "fotos/sm-d-cross-limpia.jpg", title: "Toyota Corolla Cross lista para entregar" },
  { id: 12, url: "fotos/sm-d-frente-local.jpg", title: "El frente de Global D" },
  { id: 13, url: "fotos/sm-ig-ranger.jpg", title: "Ford Ranger blanca recién lavada" },
  { id: 14, url: "fotos/sm-ig-cronos.jpg", title: "Fiat Cronos con brillo de salida" },
  { id: 15, url: "fotos/sm-ig-208.jpg", title: "Peugeot 208 lista para entregar" },
  { id: 16, url: "fotos/sm-ig-smart.jpg", title: "Smart Fortwo impecable" },
];

const antesDespues: ParAntesDespues[] = [
  { id: "piso", titulo: "Alfombra trasera", antes: "fotos/ad-piso-antes.jpg", despues: "fotos/ad-piso-despues.jpg" },
  { id: "zocalo", titulo: "Zócalo y laterales", antes: "fotos/ad-zocalo-antes.jpg", despues: "fotos/ad-zocalo-despues.jpg" },
  { id: "baul", titulo: "Baúl completo", antes: "fotos/ad-baul-antes.jpg", despues: "fotos/ad-baul-despues.jpg" },
];

const servicios = [
  { icon: Droplets, titulo: "Lavado", texto: "Exterior completo con hidrolavadora, shampoo y secado a mano.", precio: `Desde ${PRECIOS.moto}` },
  { icon: Sofa, titulo: "Limpieza de tapizados", texto: "Limpieza de asientos, alfombras y techo. El interior como nuevo." },
  { icon: SprayCan, titulo: "Limpieza de interiores", texto: "Interior completo: tapizados, paneles, torpedo e instrumental. Subís a un auto que se siente nuevo." },
  { icon: Sparkles, titulo: "Encerado", texto: "Brillo y protección para la pintura, que dura más limpia." },
];

const galeria = [
  { src: "fotos/d-peugeot-limpio.jpg", alt: "Peugeot 208 blanco recién lavado en Global D" },
  { src: "fotos/lavadero-0045.jpg", alt: "Global D Car Wash visto desde arriba, con el cartel y el buffet" },
  { src: "fotos/d-limpieza-interior.jpg", alt: "Limpieza a fondo del interior con los asientos desmontados" },
  { src: "fotos/lavadero-0054.jpg", alt: "Lavado de un SUV azul bajo techo" },
  { src: "fotos/d-butacas.jpg", alt: "Butacas delanteras limpias" },
  { src: "fotos/d-cross-limpia.jpg", alt: "Toyota Corolla Cross gris recién lavada bajo el techo del lavadero" },
];

const reseñas = [
  "Súper recomendado, rápidos y responsables!",
  "Excelente lavadero, buena atención.",
  "Me quedé súper satisfecha y la atención es maravillosa.",
];

function WhatsAppButton({ className = "", label = "Reservá por WhatsApp" }: { className?: string; label?: string }) {
  return (
    <a
      href={NEGOCIO.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${className}`}
    >
      <MessageCircle className="size-4" aria-hidden />
      {label}
    </a>
  );
}

function SectionTitle({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-brand uppercase">{kicker}</p>
      <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-pretty text-muted">{text}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-x-clip">
      {/* NAV */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-background/70 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#inicio" aria-label="Global D Car Wash, inicio">
            <img src="logo-global-d.png" alt="Global D Car Wash" className="h-7 w-auto sm:h-8" />
          </a>
          <div className="hidden items-center gap-6 text-sm text-muted lg:flex">
            <a href="#servicios" className="hover:text-foreground">Servicios</a>
            <a href="#precios" className="hover:text-foreground">Precios</a>
            <a href="#antes-despues" className="hover:text-foreground">Antes y después</a>
            <a href="#turnos" className="hover:text-foreground">Turnos</a>
            <a href="#planes" className="hover:text-foreground">Planes</a>
            <a href="#empresas" className="hover:text-foreground">Empresas</a>
            <a href="#buffet" className="hover:text-foreground">Buffet</a>
            <a href="#contacto" className="hover:text-foreground">Contacto</a>
          </div>
          <WhatsAppButton className="!px-4 !py-2 text-xs sm:text-sm" label="WhatsApp" />
        </nav>
      </header>

      {/* HERO: carrusel diagonal con autos lavados */}
      <section id="inicio" className="relative h-[100svh] min-h-[620px] w-full overflow-hidden">
        <DiagonalMarqueeCarousel
          cards={autosLavados}
          angle={-18}
          baseSpeed={90}
          className="absolute inset-0 h-full"
          cardClassName="h-[220px] w-[300px] sm:h-[300px] sm:w-[400px]"
          fadeClassName="from-background dark:from-background"
        />
        <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(10,10,12,0.88)_0%,rgba(10,10,12,0.6)_38%,rgba(10,10,12,0.05)_75%)]" />
        <div className="relative z-20 flex h-full flex-col items-center justify-center px-4 text-center">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-muted backdrop-blur">
            <MapPin className="size-3.5 text-brand" aria-hidden /> Cruce Varela · Florencio Varela
          </p>
          <h1 className="sr-only">Global D Car Wash</h1>
          <img src="logo-global-d.png" alt="" className="w-[min(80vw,560px)]" />
          <p className="mt-6 font-display text-2xl font-bold tracking-tight text-balance sm:text-4xl">
            Tu auto impecable. Vos, con un café.
          </p>
          <p className="mt-4 max-w-xl text-pretty text-muted">
            Lavadero y buffet abierto todos los días. Lavado, limpieza de interiores, tapizados y encerado mientras esperás tranquilo en nuestro espacio.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#turnos"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-strong"
            >
              <CalendarCheck className="size-4" aria-hidden /> Reservá tu turno
            </a>
            <a
              href="#precios"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:bg-white/10"
            >
              Ver precios
            </a>
          </div>
        </div>
      </section>

      {/* DATOS RÁPIDOS */}
      <section className="border-y border-line bg-card/60">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Clock className="size-5 shrink-0 text-brand" aria-hidden />
            <div>
              <p className="text-sm font-semibold">Abierto todos los días</p>
              <p className="text-sm text-muted">9:00 a 18:00 hs</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="size-5 shrink-0 text-brand" aria-hidden />
            <div>
              <p className="text-sm font-semibold">{NEGOCIO.direccion}</p>
              <p className="text-sm text-muted">{NEGOCIO.zona}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Star className="size-5 shrink-0 fill-brand text-brand" aria-hidden />
            <div>
              <p className="text-sm font-semibold">{NEGOCIO.rating} en Google</p>
              <p className="text-sm text-muted">{NEGOCIO.reseñas} reseñas de clientes</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="scroll-mt-20 px-4 py-24 sm:px-6">
        <SectionTitle
          kicker="Servicios"
          title="No somos un lavadero más"
          text="Somos un centro integral de cuidado automotriz donde la calidad, los productos y la atención marcan la diferencia."
        />
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {servicios.map(({ icon: Icon, titulo, texto, precio }: { icon: typeof Sofa; titulo: string; texto: string; precio?: string }) => (
            <article key={titulo} className="rounded-2xl border border-line bg-card p-6 transition hover:border-brand/40">
              <span className="mb-5 grid size-11 place-items-center rounded-xl bg-brand/15 text-brand">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="font-display text-lg font-bold">{titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{texto}</p>
              {precio && <p className="mt-4 font-display text-xl font-bold text-brand">{precio}</p>}
            </article>
          ))}
        </div>
      </section>

      {/* PRECIOS: car drop menu */}
      <section id="precios" className="scroll-mt-20 bg-gradient-to-b from-background via-[#0f1724] to-background px-4 py-24 sm:px-6">
        <SectionTitle
          kicker="Precios"
          title="Elegí tu vehículo"
          text="Tocá o pasá el mouse por cada vehículo para ver el precio del lavado."
        />
        <PriceMenu />
        <p className="mx-auto mt-6 max-w-5xl text-center text-xs text-muted">
          Precios del lavado según el vehículo. Limpieza de interiores, tapizados y encerado se cotizan aparte. Consultá las promos de fin de semana por WhatsApp.
        </p>
      </section>

      {/* ANTES Y DESPUÉS */}
      <section id="antes-despues" className="scroll-mt-20 px-4 py-24 sm:px-6">
        <SectionTitle
          kicker="Antes y después"
          title="Mirá la diferencia"
          text="Fotos reales de un Peugeot 208 que pasó por Global D. Arrastrá la barra para comparar."
        />
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {antesDespues.map((p) => (
            <BeforeAfter key={p.id} par={p} />
          ))}
        </div>
      </section>

      {/* TURNOS */}
      <section id="turnos" className="scroll-mt-20 px-4 py-24 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-brand uppercase">Turnos online</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">Reservá en un minuto, sin esperar</h2>
            <p className="mt-4 text-pretty text-muted">
              Elegí el día, la hora y el tipo de lavado. Te confirmamos por WhatsApp y te avisamos por el mismo chat cuando tu auto está listo.
            </p>
            <ol className="mt-10 grid gap-6">
              {[
                { icon: CalendarCheck, t: "Reservá tu turno", d: "Completá el formulario y mandalo por WhatsApp." },
                { icon: Coffee, t: "Dejá el auto y tomá algo", d: "Esperá tranquilo en el buffet mientras lo lavamos." },
                { icon: BellRing, t: "Te avisamos cuando está listo", d: "Te llega un WhatsApp: “Tu auto está listo”." },
                { icon: Star, t: "Contanos cómo te fue", d: "Te mandamos el link para dejar tu reseña en Google." },
              ].map(({ icon: Icon, t, d }, i) => (
                <li key={t} className="flex gap-4">
                  <span className="relative grid size-11 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand">
                    <Icon className="size-5" aria-hidden />
                    <span className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-brand text-[10px] font-bold text-white">{i + 1}</span>
                  </span>
                  <div>
                    <p className="font-semibold">{t}</p>
                    <p className="text-sm text-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <BookingForm />
        </div>
      </section>

      {/* PLANES */}
      <section id="planes" className="scroll-mt-20 bg-gradient-to-b from-background via-[#0f1724] to-background px-4 py-24 sm:px-6">
        <SectionTitle
          kicker="Planes mensuales"
          title="Tu auto siempre limpio, con un pago por mes"
          text="Elegí un plan, abonás una vez por mes y reservás tus lavados cuando quieras."
        />
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          {[
            { id: "basico", nombre: "Básico", desc: "Para el que usa el auto todos los días.", items: ["2 lavados completos por mes", "Turno prioritario", "Aviso por WhatsApp"] },
            { id: "plus", nombre: "Plus", desc: "El más elegido.", items: ["4 lavados completos por mes", "1 encerado por mes", "Un café de regalo en cada visita"], destacado: true },
            { id: "full", nombre: "Full", desc: "Para dejarlo como nuevo.", items: ["4 lavados completos por mes", "Interior y tapizados 1 vez por mes", "Encerado mensual"] },
          ].map((p) => (
            <article
              key={p.id}
              className={`flex flex-col rounded-3xl border p-7 ${p.destacado ? "border-brand bg-brand/10" : "border-line bg-card"}`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold">{p.nombre}</h3>
                {p.destacado && <span className="rounded-full bg-brand px-3 py-1 text-[11px] font-semibold text-white">Recomendado</span>}
              </div>
              <p className="mt-1 text-sm text-muted">{p.desc}</p>
              <p className="mt-6 font-display text-2xl font-bold">Consultá precio</p>
              <p className="text-xs text-muted">por mes</p>
              <ul className="mt-6 grid flex-1 content-start gap-3 text-sm">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden /> {it}
                  </li>
                ))}
              </ul>
              <a
                href={waLink(`Hola Global D! Me interesa el plan ${p.nombre} mensual. ¿Cómo me suscribo?`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${p.destacado ? "bg-brand text-white hover:bg-brand-strong" : "border border-white/15 hover:bg-white/5"}`}
              >
                Quiero el plan {p.nombre}
              </a>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-6xl text-center text-xs text-muted">Escribinos por WhatsApp y te pasamos el precio y cómo abonar. Cancelás cuando quieras.</p>
      </section>

      {/* FIDELIDAD */}
      <section id="fidelidad" className="scroll-mt-20 px-4 py-24 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-md">
            <div className="aspect-[1.6/1] w-full rounded-3xl bg-gradient-to-br from-[#1b2a40] via-[#13161c] to-[#0a0a0c] p-6 shadow-2xl ring-1 ring-white/10">
              <div className="flex items-start justify-between">
                <img src="logo-global-d.png" alt="" className="h-6 w-auto" />
                <span className="text-[10px] tracking-[0.25em] text-muted uppercase">Tarjeta de cliente</span>
              </div>
              <p className="mt-6 text-xs text-muted">Lavados de este ciclo</p>
              <div className="mt-3 flex gap-2.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={`grid size-10 place-items-center rounded-full border-2 sm:size-12 ${i < 3 ? "border-brand bg-brand text-white" : "border-dashed border-white/25 text-white/30"}`}
                  >
                    {i < 3 ? <Check className="size-5" aria-hidden /> : <span className="text-xs font-semibold">{i + 1}</span>}
                  </span>
                ))}
                <span className="grid size-10 place-items-center rounded-full bg-white/10 text-brand sm:size-12">
                  <Gift className="size-5" aria-hidden />
                </span>
              </div>
              <p className="mt-4 text-xs text-muted">Ejemplo: te faltan 2 lavados para tu premio.</p>
            </div>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-brand uppercase">Tarjeta de fidelidad</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">Cada 5 lavados, te regalamos uno</h2>
            <p className="mt-4 text-pretty text-muted">
              Sumá un sello digital con cada lavado. Al completar 5, tu próximo lavado es gratis. Llevás la
              cuenta desde tu WhatsApp, sin cartoncitos que se pierden.
            </p>
            <a
              href={waLink("Hola Global D! Quiero mi tarjeta de fidelidad.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-strong"
            >
              <Gift className="size-4" aria-hidden /> Quiero mi tarjeta
            </a>
          </div>
        </div>
      </section>

      {/* PROMO GRUPAL */}
      <section id="promo-grupal" className="scroll-mt-20 px-4 py-12 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-brand/40 bg-gradient-to-br from-brand/25 via-[#101826] to-[#0a0a0c] p-8 sm:p-12">
          <div className="pointer-events-none absolute -top-16 -right-10 font-display text-[180px] leading-none font-extrabold text-white/[0.04] sm:text-[260px]" aria-hidden>
            20%
          </div>
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-brand uppercase">Promo grupal</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">Venís con amigos, pagan 20% menos</h2>
              <p className="mt-4 max-w-xl text-pretty text-muted">
                Si se juntan 4 o 5 personas y reservan para el mismo día, les hacemos un 20% de descuento sobre el total y les damos prioridad para lavar los autos de corrido, uno atrás del otro.
              </p>
              <a
                href={waLink("Hola Global D! Somos un grupo de 4/5 personas y queremos reservar el mismo día con la promo grupal del 20%.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-strong"
              >
                <Users className="size-4" aria-hidden /> Reservar en grupo
              </a>
            </div>
            <ul className="grid gap-3 text-sm">
              {[
                { icon: Users, t: "Grupo de 4 o 5 personas" },
                { icon: Percent, t: "20% de descuento sobre el total" },
                { icon: Clock3, t: "Prioridad en horario de corrido" },
              ].map(({ icon: Icon, t }) => (
                <li key={t} className="flex items-center gap-3 rounded-2xl border border-line bg-background/60 px-5 py-4 backdrop-blur">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="font-semibold">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* BUFFET */}
      <section id="buffet" className="scroll-mt-20 px-4 py-24 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-brand uppercase">Buffet</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Café al paso mientras lavamos tu auto
            </h2>
            <p className="mt-4 text-pretty text-muted">
              Inauguramos nuestro buffet dentro del lavadero para que disfrutes algo rico mientras esperás. Café, bebidas
              y algo para picar, en un espacio cómodo y a la vista de tu auto.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              {["Café y bebidas frías", "Golosinas, snacks y algo rico para picar", "Productos para el cuidado del auto"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <Coffee className="size-4 text-brand" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <img
              src="fotos/d-buffet-2.jpg"
              alt="El buffet de Global D: heladera con bebidas, golosinas y la pared con el logo"
              className="aspect-[4/5] w-full rounded-3xl object-cover ring-1 ring-line"
            />
            <div className="absolute -bottom-5 left-5 rounded-2xl border border-line bg-background/90 px-5 py-3 backdrop-blur">
              <p className="text-xs text-muted">Lavadero + buffet</p>
              <p className="font-display font-bold">Todos los días</p>
            </div>
          </div>
        </div>
      </section>

      {/* EMPRESAS */}
      <section id="empresas" className="scroll-mt-20 border-y border-line bg-card/60 px-4 py-24 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-brand uppercase">Empresas</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">Cuentas para flotas y empresas</h2>
            <p className="mt-4 text-pretty text-muted">
              Lavamos los vehículos de tu empresa con turnos reservados y una sola factura a fin de mes. Vos te ocupás del trabajo, nosotros de que la flota se vea impecable.
            </p>
            <ul className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
              {[
                { icon: Truck, t: "Autos, camionetas y utilitarios" },
                { icon: Receipt, t: "Facturación mensual" },
                { icon: CalendarCheck, t: "Turnos fijos y prioridad" },
                { icon: Building2, t: "Resumen de lavados por vehículo" },
              ].map(({ icon: Icon, t }) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand/15 text-brand">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <a
              href={waLink("Hola Global D! Quiero abrir una cuenta para empresa / flota.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-strong"
            >
              <Building2 className="size-4" aria-hidden /> Pedí tu cuenta empresa
            </a>
          </div>
          <div className="rounded-3xl border border-line bg-background p-8 text-center">
            <p className="text-xs font-semibold tracking-[0.3em] text-muted uppercase">Confían en nosotros</p>
            <img src="logo-borturo.png" alt="Neumáticos Borturo" className="mx-auto mt-8 h-14 w-auto sm:h-16" />
            <p className="mt-4 text-sm text-muted">Clientes que ya lavan sus vehículos en Global D.</p>
          </div>
        </div>
      </section>

      {/* RESEÑAS */}
      <section className="px-4 py-24 sm:px-6">
        <SectionTitle kicker="Opiniones" title={`${NEGOCIO.rating} estrellas en Google`} />
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          {reseñas.map((r) => (
            <figure key={r} className="rounded-2xl border border-line bg-card p-6">
              <div className="mb-4 flex gap-1 text-brand" aria-label="5 estrellas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" aria-hidden />
                ))}
              </div>
              <blockquote className="text-pretty">“{r}”</blockquote>
              <figcaption className="mt-4 text-xs text-muted">Reseña en Google</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <div className="-mt-12 mb-24 flex justify-center px-4">
        <a
          href={RESEÑA_GOOGLE}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold transition hover:bg-white/5"
        >
          <Star className="size-4 shrink-0 text-brand" aria-hidden /> ¿Ya lavaste con nosotros? Dejanos tu reseña
        </a>
      </div>

      {/* GALERÍA */}
      <section className="px-4 pb-24 sm:px-6">
        <SectionTitle kicker="Galería" title="Así trabajamos" />
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-3">
          {galeria.map((g) => (
            <img key={g.src} src={g.src} alt={g.alt} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover ring-1 ring-line" />
          ))}
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="scroll-mt-20 px-4 pb-24 sm:px-6">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-line bg-card lg:grid-cols-2">
          <div className="p-8 sm:p-12">
            <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-brand uppercase">Contacto</p>
            <h2 className="font-display text-3xl font-bold tracking-tight">Te esperamos</h2>
            <ul className="mt-8 space-y-5 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                <span>
                  {NEGOCIO.direccion}, {NEGOCIO.zona}
                  <br />
                  <span className="text-muted">{NEGOCIO.cp}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                {NEGOCIO.horario}
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                <a href={NEGOCIO.telefonoHref} className="hover:text-brand">{NEGOCIO.telefono}</a>
              </li>
              <li className="flex gap-3">
                <AtSign className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                <a href={NEGOCIO.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                  {NEGOCIO.instagramUser}
                </a>
              </li>
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton label="Escribinos" />
              <a
                href={NEGOCIO.comoLlegar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold transition hover:bg-white/5"
              >
                <Navigation className="size-4" aria-hidden /> Cómo llegar
              </a>
            </div>
          </div>
          <a href={NEGOCIO.maps} target="_blank" rel="noopener noreferrer" className="group relative block min-h-[320px]">
            <img
              src="fotos/d-frente-local.jpg"
              alt="Frente de Global D Car Wash en José Arenales 1645, con el cartel azul"
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-background/85 px-4 py-2 text-sm font-semibold backdrop-blur">
              <MapPin className="size-4 text-brand" aria-hidden /> Ver en Google Maps
            </span>
          </a>
        </div>
      </section>

      <footer className="border-t border-line px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
          <img src="logo-global-d.png" alt="Global D Car Wash" className="h-6 w-auto opacity-80" />
          <p>© {new Date().getFullYear()} Global D Car Wash · Lavadero y buffet</p>
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <a
        href={waLink("Hola Global D! Quiero lavar mi auto, ¿tienen lugar hoy?")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribinos por WhatsApp"
        className="fixed right-4 bottom-4 z-50 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl shadow-black/40 transition hover:scale-105"
      >
        <MessageCircle className="size-6" aria-hidden />
      </a>
    </main>
  );
}
