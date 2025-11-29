import Link from "next/link"
import { Icons } from "@/components/icons"
import { ScrollToTopButton } from "@/components/scroll-to-top-button"
<<<<<<< HEAD
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react"
=======
>>>>>>> 6ec67fee67b78167ad4b42c7c6ce03bd4c750f93

export function SiteFooter() {
  return (
    <footer className="border-t bg-background/80 backdrop-blur-lg">
      <div className="container flex flex-col gap-10 py-16">
<<<<<<< HEAD
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="flex flex-col gap-4">
=======
        <div className="flex flex-col gap-10 md:flex-row">
          <div className="flex flex-1 flex-col gap-4">
>>>>>>> 6ec67fee67b78167ad4b42c7c6ce03bd4c750f93
            <Link href="/" className="flex items-center gap-2">
              <Icons.logo className="h-6 w-6" />
              <span className="font-heading text-xl tracking-tight">vivawebperú</span>
            </Link>
<<<<<<< HEAD
            <p className="text-muted-foreground max-w-sm opacity-80 text-sm leading-relaxed">
              Consultoría especializada en desarrollo de software, servicios en la nube y transformación digital.
              Ayacucho, Perú.
            </p>
            <div className="flex gap-3">
              <Link
                href="https://linkedin.com/company/vivawebperu"
                target="_blank"
                rel="noreferrer"
                className="glassmorphic-icon hover:bg-primary/10"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5 text-muted-foreground transition-colors hover:text-primary" />
              </Link>
              <Link
                href="https://github.com/vivawebperu"
                target="_blank"
                rel="noreferrer"
                className="glassmorphic-icon hover:bg-primary/10"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5 text-muted-foreground transition-colors hover:text-primary" />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold tracking-tight">Servicios</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href="#services"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary opacity-80"
                >
                  Desarrollo de Software
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary opacity-80"
                >
                  Servicios en la Nube
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary opacity-80"
                >
                  Consultorías Tecnológicas
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary opacity-80"
                >
                  Gestión de Datos
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary opacity-80"
                >
                  Automatización y BI
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold tracking-tight">Empresa</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href="#about"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary opacity-80"
                >
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="#why-us"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary opacity-80"
                >
                  Por Qué Elegirnos
                </Link>
              </li>
              <li>
                <Link
                  href="#portfolio"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary opacity-80"
                >
                  Portafolio
                </Link>
              </li>
              <li>
                <Link
                  href="#testimonials"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary opacity-80"
                >
                  Testimonios
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary opacity-80"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold tracking-tight">Contacto</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:vivawebperu@gmail.com"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary opacity-80"
                >
                  vivawebperu@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+51929-568-862"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary opacity-80"
                >
                  +51 929-568-862
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground opacity-80">
                  Ayacucho, Perú
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col gap-4 pt-8 border-t border-border/50 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-muted-foreground opacity-70">
            &copy; {new Date().getFullYear()} vivawebperú. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link
              href="#terms"
              className="text-sm text-muted-foreground transition-colors hover:text-primary opacity-70"
            >
              Términos
            </Link>
            <Link
              href="#privacy"
              className="text-sm text-muted-foreground transition-colors hover:text-primary opacity-70"
            >
              Privacidad
            </Link>
            <Link
              href="#cookies"
              className="text-sm text-muted-foreground transition-colors hover:text-primary opacity-70"
            >
              Cookies
=======
            <p className="text-muted-foreground max-w-sm opacity-70">
              Modern UI component library built with shadcn/ui and Aceternity UI for web developers and designers in the
              AI software niche.
            </p>
            <div className="flex gap-4">
              <Link href="https://twitter.com" target="_blank" rel="noreferrer" className="glassmorphic-icon">
                <Icons.twitter className="h-5 w-5 text-muted-foreground transition-colors hover:text-foreground" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="https://github.com" target="_blank" rel="noreferrer" className="glassmorphic-icon">
                <Icons.gitHub className="h-5 w-5 text-muted-foreground transition-colors hover:text-foreground" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link href="https://discord.com" target="_blank" rel="noreferrer" className="glassmorphic-icon">
                <Icons.discord className="h-5 w-5 text-muted-foreground transition-colors hover:text-foreground" />
                <span className="sr-only">Discord</span>
              </Link>
            </div>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-10 sm:grid-cols-3">
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-medium tracking-tight">Product</h3>
              <ul className="flex flex-col gap-2">
                <li>
                  <Link
                    href="#features"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground opacity-70"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="#pricing"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground opacity-70"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="#components"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground opacity-70"
                  >
                    Components
                  </Link>
                </li>
                <li>
                  <Link
                    href="#changelog"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground opacity-70"
                  >
                    Changelog
                  </Link>
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-medium tracking-tight">Company</h3>
              <ul className="flex flex-col gap-2">
                <li>
                  <Link
                    href="#about"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground opacity-70"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="#blog"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground opacity-70"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="#careers"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground opacity-70"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    href="#contact"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground opacity-70"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-sm font-medium tracking-tight">Legal</h3>
              <ul className="flex flex-col gap-2">
                <li>
                  <Link
                    href="#privacy"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground opacity-70"
                  >
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="#terms"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground opacity-70"
                  >
                    Terms
                  </Link>
                </li>
                <li>
                  <Link
                    href="#cookies"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground opacity-70"
                  >
                    Cookies
                  </Link>
                </li>
                <li>
                  <Link
                    href="#licenses"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground opacity-70"
                  >
                    Licenses
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-muted-foreground opacity-70">
            &copy; {new Date().getFullYear()} vivawebperú. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link
              href="#terms"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground opacity-70"
            >
              Terms
            </Link>
            <Link
              href="#privacy"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground opacity-70"
            >
              Privacy
>>>>>>> 6ec67fee67b78167ad4b42c7c6ce03bd4c750f93
            </Link>
          </div>
        </div>
      </div>
      <ScrollToTopButton />
    </footer>
  )
}
