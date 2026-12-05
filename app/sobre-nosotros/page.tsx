import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, Facebook, Instagram, MapPin, MessageCircle } from "lucide-react"
import { FamilyTestimonials } from "@/components/site/family-testimonials"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { aboutNavItems } from "@/lib/nav"
import {
  buildWhatsappUrl,
  facebookUrl,
  focusRingClass,
  instagramUrl,
  mapsUrl,
  siteUrl,
  whatsappTopics,
  whatsappUrl,
} from "@/lib/site"

const aboutPath = "/sobre-nosotros"
const title = "Sobre nosotros | Hogar Luz"
const description =
  "Conocé a Silvana Dimeglio y Flavia Romero, fundadoras de Hogar Luz, una residencia para adultos mayores en Bahía Blanca."
const foundersPhoto = {
  url: "/images/hogar-luz-cumpleanos-fundadoras.jpg",
  alt: "Las fundadoras de Hogar Luz acompañan a una residente frente a su torta de cumpleaños",
  width: 960,
  height: 1280,
}

const pageSections = [
  { href: "#fundadoras", label: "Fundadoras" },
  { href: "#vida-cotidiana", label: "Vida cotidiana" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#visita", label: "Visitanos" },
]

const dailyLife = [
  {
    title: "Cuidado diario",
    description:
      "Acompañamos a cada persona en su rutina y respetamos sus tiempos. Contamos con atención de enfermería y seguimiento médico.",
  },
  {
    title: "Actividades compartidas",
    description: "En el hogar compartimos talleres, actividades con música y festejos de cumpleaños.",
  },
  {
    title: "Contacto con las familias",
    description:
      "Les contamos a las familias cómo está su ser querido y escuchamos lo que nos comparten sobre sus gustos, rutinas y necesidades. Ese intercambio nos ayuda a acompañar mejor a cada persona.",
  },
]

const visitTopic = whatsappTopics.find(({ id }) => id === "visita")
const visitUrl = visitTopic ? buildWhatsappUrl(visitTopic.message) : whatsappUrl

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}${aboutPath}` },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Hogar Luz",
    locale: "es_AR",
    url: `${siteUrl}${aboutPath}`,
    images: [foundersPhoto],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [foundersPhoto.url],
  },
}

export default function SobreNosotrosPage() {
  return (
    <div className="min-h-screen bg-[#FCFBF7] text-[#17363A]">
      <a
        href="#contenido"
        className="sr-only rounded-md bg-white px-4 py-3 text-sm font-bold text-[#17363A] shadow-lg focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
      >
        Saltar al contenido
      </a>

      <SiteHeader navItems={aboutNavItems} currentPage={aboutPath} homeHref="/#inicio" />

      <main id="contenido" tabIndex={-1} className="scroll-mt-28 pt-16 lg:pt-24 xl:pt-[100px]">
        <section
          aria-labelledby="sobre-nosotros"
          className="bg-[#23382F] bg-[radial-gradient(ellipse_at_80%_18%,rgba(161,163,104,0.27),transparent_55%),linear-gradient(120deg,#192C26,#294538_58%,#354936)] text-[#FAF4E8]"
        >
          <div className="site-container grid items-center gap-8 py-12 sm:py-16 md:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:py-[4.5rem]">
            <div>
              <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.16em] text-[#F2CDA8] sm:text-sm">
                <span aria-hidden="true" className="h-px w-7 bg-[#D8AA80]" />
                Sobre nosotros
              </p>
              <h1
                id="sobre-nosotros"
                className="mt-5 font-heading text-[clamp(2.75rem,5.4vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.05em]"
              >
                La vida en{" "}
                <em className="block font-medium text-[#F2CDA8]">Hogar Luz</em>
              </h1>
              <p className="mt-6 max-w-[35ch] text-lg leading-relaxed text-[#E4E7D9] lg:text-xl">
                Somos una residencia para personas mayores en Bahía Blanca, con atención diaria y espacios para compartir en un ambiente familiar.
              </p>
              <a
                href="#visita"
                className={`${focusRingClass()} mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F2CDA8] px-5 py-2.5 font-extrabold text-[#293F35] transition-colors hover:bg-[#FAF4E8]`}
              >
                Coordiná una visita
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <figure className="mx-auto w-full max-w-[37rem]">
              <div className="relative aspect-[5/4] overflow-hidden rounded-2xl rounded-tr-[5rem] bg-[#4C5E51] sm:rounded-tr-[8rem] lg:rounded-tr-[10rem]">
                <Image
                  src={foundersPhoto.url}
                  alt={foundersPhoto.alt}
                  fill
                  priority
                  sizes="(min-width: 1140px) 592px, (min-width: 768px) 52vw, (min-width: 640px) 592px, 92vw"
                  className="object-cover object-[center_18%]"
                />
              </div>
              <figcaption className="mt-3 text-sm font-semibold text-[#E4E7D9]">
                Un cumpleaños en Hogar Luz
              </figcaption>
            </figure>
          </div>
        </section>

        <nav aria-label="En esta página" className="border-b border-[#DED6C4] bg-[#F6F0E5] text-[#293F35]">
          <ul className="site-container grid grid-cols-2 gap-1 py-2.5 sm:grid-cols-4 sm:gap-2">
            {pageSections.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`${focusRingClass()} flex min-h-11 items-center justify-center gap-2 rounded-md px-1 text-center text-sm font-extrabold transition-colors hover:bg-[#E9E1D1]`}
                >
                  {label}
                  <ArrowDown className="h-3.5 w-3.5 shrink-0 text-[#79523A]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="fundadoras" aria-labelledby="titulo-fundadoras" className="section-pad scroll-mt-28 bg-[#FFFCF5] text-[#293F35]">
          <div className="site-container grid items-center gap-8 md:grid-cols-[0.85fr_1fr] lg:gap-20">
            <div className="md:col-start-2 md:row-start-1">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#79523A]">Nuestras fundadoras</p>
              <h2 id="titulo-fundadoras" className="mt-4 font-heading text-[clamp(2rem,4.2vw,3.65rem)] font-medium leading-[1.12] tracking-[-0.035em]">
                Silvana Dimeglio{" "}
                <span className="block text-[#54725B]">y Flavia Romero</span>
              </h2>
              <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-[#4A5B50]">
                Juntas fundaron Hogar Luz. Acá, el equipo de cuidado acompaña a cada persona en sus rutinas y hace lugar
                para las cosas que disfruta hacer y compartir.
              </p>
            </div>

            <figure className="w-full max-w-xl justify-self-center rounded-3xl border border-[#DED6C4] bg-[#F6F0E5] p-2.5 md:col-start-1 md:row-start-1">
              <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-[#E9DFD1]">
                <Image
                  src="/images/hogar-luz-cumpleanos-compartido.jpg"
                  alt="Un residente comparte su cumpleaños con las fundadoras de Hogar Luz"
                  fill
                  sizes="(min-width: 1140px) 450px, (min-width: 768px) 41vw, (min-width: 640px) 556px, 92vw"
                  className="object-cover object-[center_47%]"
                />
              </div>
              <figcaption className="px-2 pb-1 pt-3 text-center text-sm font-bold">Silvana y Flavia en un festejo del hogar</figcaption>
            </figure>
          </div>
        </section>

        <section id="vida-cotidiana" aria-labelledby="titulo-vida-cotidiana" className="section-pad scroll-mt-28 bg-[#EAECDC] text-[#293F35]">
          <div className="site-container grid items-start gap-7 md:grid-cols-[0.8fr_1fr] lg:gap-20">
            <div>
              <h2 id="titulo-vida-cotidiana" className="font-heading text-display font-semibold">
                El día a día en el hogar
              </h2>
              <ul aria-label="Redes sociales de Hogar Luz" className="mt-4 flex flex-wrap gap-x-5">
                {[
                  { icon: Instagram, href: instagramUrl, label: "Instagram" },
                  { icon: Facebook, href: facebookUrl, label: "Facebook" },
                ].map(({ icon: Icon, href, label }) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${focusRingClass()} inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-extrabold underline-offset-4 hover:underline`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {label}
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="divide-y divide-[#BCC5B3] border-y border-[#BCC5B3]">
              {dailyLife.map(({ title, description }) => (
                <div key={title} className="py-4 sm:py-5">
                  <h3 className="font-heading text-xl font-semibold">{title}</h3>
                  <p className="mt-2 max-w-[51ch] text-base leading-7 text-[#435548]">{description}</p>
                </div>
              ))}
              <div className="py-2">
                <Link href="/#servicios" className={`${focusRingClass()} inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-extrabold underline-offset-4 hover:underline`}>
                  Conocé los servicios
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <FamilyTestimonials />

        <section id="visita" aria-labelledby="titulo-visita" className="section-pad scroll-mt-28 bg-[#FFFCF5] text-[#293F35]">
          <div className="site-container">
            <div className="grid items-center gap-5 rounded-2xl border border-[#DED6C4] bg-[#F6F0E5] p-6 sm:p-9 md:grid-cols-[1.2fr_1fr] lg:gap-10 lg:p-12">
              <div>
                <h2 id="titulo-visita" className="font-heading text-display font-semibold">Vení a conocer Hogar Luz</h2>
                <p className="mt-3 max-w-[47ch] text-base leading-7 text-[#4A5B50] sm:text-lg">
                  Coordiná una visita para recorrer los espacios y conversar con el equipo.
                </p>
              </div>
              <div className="md:justify-self-end">
                <a href={visitUrl} target="_blank" rel="noopener noreferrer" className={`${focusRingClass()} btn-primary`}>
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Coordiná por WhatsApp
                </a>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${focusRingClass()} mt-1 flex min-h-11 w-fit items-center gap-2 rounded-md text-sm font-bold underline-offset-4 hover:underline`}
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Rondeau 350, Bahía Blanca
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter navItems={aboutNavItems} />
    </div>
  )
}
