import type { NavItem } from "@/components/site/site-header"

const aboutNavItem: NavItem = { href: "/sobre-nosotros", label: "Sobre nosotros", isPage: true }

export const homeNavItems: NavItem[] = [
  { href: "#inicio", label: "Inicio" },
  aboutNavItem,
  { href: "#cuidado", label: "Cuidado" },
  { href: "#servicios", label: "Servicios" },
  { href: "#fotos", label: "Galería" },
  { href: "#consulta", label: "Consulta" },
  { href: "#consulta", label: "Contacto" },
]

export const aboutNavItems: NavItem[] = [
  { href: "/", label: "Inicio", isPage: true },
  aboutNavItem,
  { href: "/#cuidado", label: "Cuidado", isPage: true },
  { href: "/#fotos", label: "Galería", isPage: true },
  { href: "/#consulta", label: "Contacto", isPage: true },
]
