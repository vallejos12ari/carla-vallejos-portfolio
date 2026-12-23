import { inter, playfair } from "@/app/fonts";
import "@/app/globals.css";
import ThemeProvider from "@/components/theme/ThemeProvider";
import { themeInitScript } from "@/components/theme/theme-init";

export const metadata = {
  metadataBase: new URL("https://carla-vallejos-portfolio.vercel.app"),
  title: "Carla Vallejos Ari | Software Developer",
  description: "Portfolio profesional de Carla Vallejos Ari, Software Developer.",
  alternates: {
    canonical: "/",
    languages: { en: "/en" },
  },
  openGraph: { locale: "es_AR", alternateLocale: ["en_US"] },
};

export default function SpanishLayout({ children }) {
  return (
    <html lang="es" suppressHydrationWarning className={`${playfair.variable} ${inter.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full"><ThemeProvider>{children}</ThemeProvider></body>
    </html>
  );
}
