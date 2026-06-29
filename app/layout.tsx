import type { Metadata, Viewport } from "next";
import { fraunces, inter } from "@/lib/fonts";
import { OrderProvider } from "@/lib/OrderContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Léa Cafetería",
  description:
    "Carta digital de Léa Cafetería — café de especialidad, desayunos, sandwiches, tortas y dulces en Concepción.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${fraunces.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#FAF6F0] text-[#2B2420]">
        <OrderProvider>{children}</OrderProvider>
      </body>
    </html>
  );
}
