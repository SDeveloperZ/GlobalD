import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const display = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Global D Car Wash | Lavadero y buffet en Cruce Varela",
  description:
    "Lavadero de autos y buffet en José Arenales 1645, Cruce Varela, Florencio Varela. Lavado, limpieza de interiores, tapizados y encerado. Abierto todos los días.",
  icons: { icon: "favicon.ico" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR">
      <body className={`${display.variable} ${body.variable} antialiased`}>{children}</body>
    </html>
  );
}
