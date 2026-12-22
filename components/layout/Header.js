import MobileMenu from "./MobileMenu";

const navigationLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-surface/95 backdrop-blur">
      <div className="page-container flex h-16 items-center justify-between">
        <a
          href="#inicio"
          className="font-serif text-2xl font-semibold tracking-tight text-foreground"
          aria-label="Carla Vallejos, ir al inicio"
        >
          Carla Vallejos
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Navegación principal">
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-base text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <MobileMenu links={navigationLinks} />
      </div>
    </header>
  );
}
