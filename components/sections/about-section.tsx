"use client"

import { motion } from "framer-motion"
import { ScrollReveal } from "@/components/scroll-reveal"
import { AnimatedText } from "@/components/ui/animated-text"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Target, Award, TrendingUp } from "lucide-react"

const stats = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    value: "50+",
    label: "Clientes Satisfechos",
    description: "Empresas que confían en nosotros",
  },
  {
    icon: <Award className="h-8 w-8 text-primary" />,
    value: "100+",
    label: "Proyectos Entregados",
    description: "Soluciones tecnológicas exitosas",
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-primary" />,
    value: "5+",
    label: "Años de Experiencia",
    description: "Innovando en tecnología",
  },
  {
    icon: <Target className="h-8 w-8 text-primary" />,
    value: "98%",
    label: "Satisfacción del Cliente",
    description: "Calificación promedio",
  },
]

const values = [
  {
    title: "Innovación",
    description:
      "Mantenemosnos al día con las últimas tecnologías y tendencias del mercado para ofrecer soluciones de vanguardia.",
  },
  {
    title: "Calidad",
    description:
      "Cada proyecto se desarrolla siguiendo las mejores prácticas de la industria, garantizando código limpio y escalable.",
  },
  {
    title: "Compromiso",
    description:
      "Trabajamos de cerca con nuestros clientes para entender sus necesidades y entregar soluciones que superen expectativas.",
  },
  {
    title: "Transparencia",
    description:
      "Comunicación clara y honesta en cada etapa del proyecto, desde la planificación hasta la entrega final.",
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

export function AboutSection() {
  return (
    <section id="about" className="relative w-full py-12 md:py-24 lg:py-32 overflow-hidden">
      <AnimatedBackground variant="gradient" color="rgba(59, 130, 246, 0.05)" secondaryColor="rgba(6, 182, 212, 0.05)" />

      <div className="container px-6 md:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col items-center justify-center space-y-6 text-center mb-16">
            <div className="space-y-4">
              <AnimatedText
                text="Sobre Nosotros"
                variant="heading"
                className="text-3xl font-heading font-bold tracking-tighter sm:text-5xl gradient-text"
                animation="slide"
              />
              <AnimatedText
                text="Somos un equipo de desarrolladores y consultores tecnológicos especializados en crear soluciones de software que transforman negocios. Con años de experiencia, ayudamos a empresas a alcanzar sus objetivos mediante tecnología innovadora."
                variant="paragraph"
                className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed opacity-80"
                animation="fade"
                delay={0.3}
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {stats.map((stat, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="glassmorphic-card border-none text-center group hover:scale-105 transition-transform duration-300">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">{stat.icon}</div>
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-sm font-medium text-foreground mb-1">{stat.label}</div>
                  <div className="text-xs text-muted-foreground opacity-70">{stat.description}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <ScrollReveal delay={0.1}>
            <Card className="glassmorphic-card border-none h-full">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Target className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-2xl font-heading font-bold">Nuestra Misión</h3>
                  </div>
                  <p className="text-muted-foreground opacity-80 leading-relaxed">
                    Empoderar a las empresas mediante soluciones tecnológicas innovadoras que impulsen su crecimiento y
                    transformen sus procesos. Nos comprometemos a entregar software de alta calidad que genere valor
                    real para nuestros clientes.
                  </p>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <Card className="glassmorphic-card border-none h-full">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <TrendingUp className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-2xl font-heading font-bold">Nuestra Visión</h3>
                  </div>
                  <p className="text-muted-foreground opacity-80 leading-relaxed">
                    Ser reconocidos como el socio tecnológico de confianza en Latinoamérica, liderando la transformación
                    digital de empresas mediante desarrollo de software de clase mundial y consultoría estratégica
                    especializada.
                  </p>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>

        {/* Values */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">Nuestros Valores</h3>
            <p className="text-muted-foreground opacity-80 max-w-2xl mx-auto">
              Los principios que guían nuestro trabajo y definen nuestra cultura organizacional
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="glassmorphic-card border-none h-full group">
                  <CardContent className="pt-6">
                    <div className="space-y-3">
                      <h4 className="text-xl font-heading font-semibold group-hover:text-primary transition-colors">
                        {value.title}
                      </h4>
                      <p className="text-sm text-muted-foreground opacity-80 leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}






