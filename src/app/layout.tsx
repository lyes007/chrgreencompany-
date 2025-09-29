import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "CHR Green Company - Solutions Photovoltaïques Premium en Tunisie",
  description:
    "CHR Green Company - Installateur agréé ANME spécialisé dans les solutions photovoltaïques haut de gamme. Installation, maintenance et support technique d'excellence en Tunisie.",
  keywords:
    "énergie solaire, photovoltaïque, installation solaire, maintenance, ANME, Tunisie, CHR Green Company, premium",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
