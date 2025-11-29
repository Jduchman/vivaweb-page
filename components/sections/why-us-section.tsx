"use client"

import { motion } from "framer-motion"
import { ScrollReveal } from "@/components/scroll-reveal"
import { AnimatedText } from "@/components/ui/animated-text"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { Card, CardContent } from "@/components/ui/card"
import {
  CheckCircle2,
  Clock,
  DollarSign,
  Headphones,
  Code2,
  Shield,
  Zap,
  Users,
} from "lucide-react"

const advantages = [
  {
    icon: <Code2 className="h-6 w-6" />,
    title: "Tecnología de Vanguardia",
    description:
      "Utilizamos las últimas tecnologías y frameworks del mercado. React, Next.js, TypeScript, Node.js y arquitecturas cloud-native.",
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: "Entregas Puntuales",
    description:
      "Cumplimos con los plazos acordados. Nuestro proceso ágil garantiza entregas incrementales y feedback continuo.",
  },
  {
    icon: <DollarSign className="h-6 w-6" />,
    title: "Precios Transparentes",
    description:
      "Sin costos ocultos. Presupuestos claros desde el inicio con opciones flexibles que se adaptan a tu presupuesto.",
  },
  {
    icon: <Headphones className="h-6 w-6" />,
    title: "Soporte Continuo",
    description:
      "Acompañamiento post-lanzamiento con mantenimiento, actualizaciones y soporte técnico cuando lo necesites.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Seguridad Garantizada",
    description:
      "Implementamos las mejores prácticas de seguridad, cumplimiento de estándares y protección de datos.",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Alto Rendimiento",
    description:
      "Optimizamos cada solución para máximo rendimiento, escalabilidad y experiencia de usuario excepcional.",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Equipo Experto",
    description:
      "Desarrolladores senior certificados con años de experiencia en proyectos empresariales complejos.",
  },
  {
    icon: <CheckCircle2 className="h-6 w-6" />,
    title: "Calidad Garantizada",
    description:
      "Código limpio, documentado y testeado. Seguimos estándares de calidad y mejores prácticas de la industria.",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export function WhyUsSection() {
  return (
    <section id="why-us" className="relative w-full py-12 md:py-24 lg:py-32 overflow-hidden">
      <AnimatedBackground variant="waves" color="rgba(59, 130, 246, 0.05)" />

      <div className="container px-6 md:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col items-center justify-center space-y-6 text-center mb-16">
            <div className="space-y-4">
              <AnimatedText
                text="¿Por Qué Elegirnos?"
                variant="heading"
                className="text-3xl font-heading font-bold tracking-tighter sm:text-5xl gradient-text"
                animation="slide"
              />
              <AnimatedText
                text="Somos más que una empresa de desarrollo. Somos tu socio estratégico en transformación digital, comprometidos con tu éxito y el crecimiento de tu negocio."
                variant="paragraph"
                className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed opacity-80"
                animation="fade"
                delay={0.3}
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Advantages Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {advantages.map((advantage, index) => (
            <motion.div key={index} variants={itemVariants}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="glassmorphic-card border-none h-full group hover:border-primary/30 hover:border transition-all duration-300">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="p-3 rounded-lg bg-primary/10 w-fit group-hover:bg-primary/20 transition-colors">
                        <div className="text-primary">{advantage.icon}</div>
                      </div>
                      <div>
                        <h3 className="text-lg font-heading font-semibold mb-2 group-hover:text-primary transition-colors">
                          {advantage.title}
                        </h3>
                        <p className="text-sm text-muted-foreground opacity-80 leading-relaxed">
                          {advantage.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <ScrollReveal delay={0.3}>
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="glassmorphic-card border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
              <CardContent className="pt-8 pb-8">
                <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                  ¿Listo para Comenzar tu Proyecto?
                </h3>
                <p className="text-muted-foreground opacity-80 mb-6 max-w-2xl mx-auto">
                  Agenda una consulta gratuita y descubre cómo podemos ayudarte a alcanzar tus objetivos tecnológicos.
                </p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                  >
                    Solicitar Consulta Gratuita
                  </a>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  )
}






