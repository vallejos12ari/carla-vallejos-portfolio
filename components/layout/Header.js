import MobileMenu from "./MobileMenu";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "@/components/theme/ThemeToggle";

export default function Header({ locale, content }) {
  const navigationLinks = [
    { href: "#inicio", label: content.navigation.home },
    { href: "#sobre-mi", label: content.navigation.about },
    { href: "#proyectos", label: content.navigation.projects },
    { href: "#contacto", label: content.navigation.contact },
  ];

  const languageSwitcher = <LanguageSwitcher locale={locale} labels={content.language} />;
  const themeToggle = <ThemeToggle labels={content.theme} />;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
      <div className="page-container flex h-16 items-center justify-between gap-2">
        <a
          href="#inicio"
          className="font-serif text-lg font-semibold italic tracking-tight text-foreground min-[375px]:text-xl sm:text-2xl"
          aria-label={content.navigation.homeLabel}
        >
          Carla Vallejos Ari
        </a>

        <nav className="hidden items-center gap-4 md:flex lg:gap-9" aria-label={content.navigation.main}>
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:text-base"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex lg:gap-4">{languageSwitcher}{themeToggle}</div>
        <MobileMenu links={navigationLinks} languageSwitcher={languageSwitcher} themeToggle={themeToggle} labels={content.navigation} />
      </div>
    </header>
  );
}
