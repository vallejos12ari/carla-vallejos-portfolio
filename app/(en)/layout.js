import { inter, playfair } from "@/app/fonts";
import "@/app/globals.css";
import ThemeProvider from "@/components/theme/ThemeProvider";
import { themeInitScript } from "@/components/theme/theme-init";

export const metadata = {
  metadataBase: new URL("https://carla-vallejos-portfolio.vercel.app"),
  title: "Carla Vallejos | Junior Software Developer",
  description: "Professional portfolio of Carla Vallejos, Junior Software Developer.",
  alternates: {
    canonical: "/en",
    languages: { es: "/" },
  },
  openGraph: { locale: "en_US", alternateLocale: ["es_AR"] },
};

export default function EnglishLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${playfair.variable} ${inter.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full"><ThemeProvider>{children}</ThemeProvider></body>
    </html>
  );
}
