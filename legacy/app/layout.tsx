import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inicio | Guillermo Lasso Mendoza",
  description:
    "A lo largo de su mandato, Guillermo Lasso ha trabajado incansablemente para impulsar el cambio en Ecuador, basando sus iniciativas en los principios democráticos y la transparencia.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className="home wp-singular page-template-default page page-id-20 wp-custom-logo wp-theme-lasso">
        {children}
      </body>
    </html>
  );
}
