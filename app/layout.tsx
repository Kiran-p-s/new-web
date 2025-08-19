import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Sharlet Prime Jewellery - Elegant Jewelry Collection",
  description:
    "Discover exquisite jewelry collections including earrings, necklaces, rings, bracelets, and more at Sharlet Prime Jewellery.",
  keywords:
    "jewelry, earrings, necklaces, rings, bracelets, anklets, mangalsutra, nose pin, gold jewelry, diamond jewelry",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <body className="font-sans m-0 p-0">{children}</body>
    </html>
  )
}
