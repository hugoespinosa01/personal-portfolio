import type { Metadata } from "next";
import { Epilogue, Hedvig_Letters_Serif } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { content } from "@/lib/content";
import "./globals.css";

const epilogue = Epilogue({ subsets: ["latin"], variable: "--font-epilogue", weight: ["400", "500", "600", "700"] });
const hedvig = Hedvig_Letters_Serif({ subsets: ["latin"], variable: "--font-hedvig", weight: "400" });

export const metadata: Metadata = {
  title: { default: content.meta.title, template: `%s | ${content.person.name}` },
  description: content.meta.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={content.meta.locale} className={`${epilogue.variable} ${hedvig.variable}`}>
      <body>
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-ink">
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
