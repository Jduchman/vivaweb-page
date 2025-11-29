import type React from "react"
import type { Metadata } from "next"
import { Inter, Montserrat } from "next/font/google"

import { cn } from "@/lib/utils"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PageTransition } from "@/components/page-transition"
<<<<<<< HEAD
import { Toaster } from "sonner"
=======
>>>>>>> 6ec67fee67b78167ad4b42c7c6ce03bd4c750f93

import "@/app/globals.css"
import { Suspense } from "react"

// Use only Google Fonts to avoid any local font references
const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
})

const fontHeading = Montserrat({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["600", "700"],
})

export const metadata: Metadata = {
<<<<<<< HEAD
  title: "vivawebperú | Desarrollo de Software, Servicios en la Nube y Consultoría Tecnológica",
  description:
    "Consultoría especializada en desarrollo de software, servicios en la nube, consultorías tecnológicas, gestión de datos y automatización. Transformamos tu negocio con soluciones tecnológicas innovadoras en Ayacucho, Perú.",
  keywords: [
    "desarrollo de software",
    "consultoría tecnológica",
    "servicios en la nube",
    "gestión de datos",
    "automatización",
    "business intelligence",
    "desarrollo web",
    "aplicaciones móviles",
    "APIs",
    "DevOps",
    "Ayacucho",
    "Perú",
    "transformación digital",
  ],
  authors: [{ name: "vivawebperú" }],
  creator: "vivawebperú",
  publisher: "vivawebperú",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://vivawebperu.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "vivawebperú | Desarrollo de Software y Consultoría Tecnológica",
    description:
      "Consultoría especializada en desarrollo de software, servicios en la nube y transformación digital. Ayacucho, Perú.",
    url: "https://vivawebperu.com",
    siteName: "vivawebperú",
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "vivawebperú | Desarrollo de Software y Consultoría Tecnológica",
    description:
      "Consultoría especializada en desarrollo de software, servicios en la nube y transformación digital.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
=======
  title: "vivawebperú | Consultoría en Desarrollo de Software",
  description:
    "Consultoría especializada en desarrollo de software en Ayacucho, Perú. Creamos soluciones tecnológicas innovadoras para tu negocio.",
  keywords: [
    "desarrollo de software",
    "consultoría tecnológica",
    "Ayacucho",
    "Perú",
    "aplicaciones web",
    "sistemas personalizados",
  ],
    generator: 'v0.app'
>>>>>>> 6ec67fee67b78167ad4b42c7c6ce03bd4c750f93
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased font-light",
          fontSans.variable,
          fontHeading.variable,
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <div className="relative flex min-h-screen flex-col">
            <SiteHeader />
            <Suspense>
              <PageTransition>
                <div className="flex-1">{children}</div>
              </PageTransition>
            </Suspense>
            <SiteFooter />
          </div>
<<<<<<< HEAD
          <Toaster position="top-right" richColors />
=======
>>>>>>> 6ec67fee67b78167ad4b42c7c6ce03bd4c750f93
        </ThemeProvider>
      </body>
    </html>
  )
}
