"use client"
import { Code, Layers, Palette, Sparkles, Zap, Shield, Smartphone, Database, Globe, Server, Users, Cog } from "lucide-react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollReveal } from "@/components/scroll-reveal"
import { GlowingTiltCard } from "@/components/ui/glowing-tilt-card"
import { ParallaxScroll } from "@/components/ui/parallax-scroll"
import { AnimatedText } from "@/components/ui/animated-text"
import { AnimatedBackground } from "@/components/ui/animated-background"
import { ProgressCard } from "@/components/ui-library/cards/progress-card"

export function FeaturesSection() {
  const features = [
    {
<<<<<<< HEAD
      icon: <Code className="h-10 w-10 text-primary" />,
      title: "Desarrollo de Software",
      description: "Aplicaciones web y móviles personalizadas desarrolladas con tecnologías modernas. React, Next.js, Node.js y más.",
      progress: 100,
      borderClass: "border-primary/30",
      color: "text-primary",
    },
    {
      icon: <Server className="h-10 w-10 text-primary" />,
      title: "Servicios en la Nube",
      description: "Infraestructura cloud escalable con AWS, Azure y Google Cloud. DevOps, CI/CD y despliegues automatizados.",
      progress: 98,
      borderClass: "border-primary/30",
      color: "text-primary",
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: "Consultorías Tecnológicas",
      description: "Asesoría estratégica para transformación digital, arquitectura de software y optimización de procesos.",
      progress: 95,
      borderClass: "border-primary/30",
      color: "text-primary",
    },
    {
      icon: <Database className="h-10 w-10 text-primary" />,
      title: "Gestión de Datos",
      description: "Diseño e implementación de bases de datos, migración de datos, BI y análisis de información empresarial.",
      progress: 92,
      borderClass: "border-primary/30",
      color: "text-primary",
    },
    {
      icon: <Zap className="h-10 w-10 text-primary" />,
      title: "Automatización y BI",
      description: "Automatización de procesos empresariales, dashboards interactivos y soluciones de Business Intelligence.",
      progress: 90,
      borderClass: "border-primary/30",
      color: "text-primary",
    },
    {
      icon: <Shield className="h-10 w-10 text-primary" />,
      title: "Seguridad y Compliance",
      description: "Auditorías de seguridad, implementación de mejores prácticas y cumplimiento de estándares internacionales.",
      progress: 88,
      borderClass: "border-primary/30",
      color: "text-primary",
=======
      icon: <Globe className="h-10 w-10 text-red-500" />,
      title: "Páginas Web Corporativas",
      description: "Desarrollamos sitios web profesionales y responsivos que representan perfectamente tu marca y atraen a tus clientes.",
      progress: 100,
      borderClass: "border-glow-red",
    },
    {
      icon: <Code className="h-10 w-10 text-blue-500" />,
      title: "Sistemas Web Personalizados",
      description: "Creamos aplicaciones web complejas y sistemas de gestión adaptados a las necesidades específicas de tu empresa.",
      progress: 98,
      borderClass: "border-glow-blue",
    },
    {
      icon: <Database className="h-10 w-10 text-yellow-500" />,
      title: "Bases de Datos Optimizadas",
      description: "Diseñamos y optimizamos bases de datos robustas para garantizar el rendimiento y seguridad de tu información.",
      progress: 95,
      borderClass: "border-glow-yellow",
    },
    {
      icon: <Server className="h-10 w-10 text-green-500" />,
      title: "APIs y Backend",
      description: "Desarrollamos APIs REST escalables y backends sólidos que alimentan tus sistemas web con máxima eficiencia.",
      progress: 92,
      borderClass: "border-glow-green",
    },
    {
      icon: <Users className="h-10 w-10 text-purple-500" />,
      title: "Portales Web Empresariales",
      description: "Construimos portales internos y externos que mejoran la comunicación y productividad de tu organización.",
      progress: 90,
      borderClass: "border-glow-purple",
    },
    {
      icon: <Cog className="h-10 w-10 text-orange-500" />,
      title: "Mantenimiento y Soporte",
      description: "Ofrecemos soporte técnico continuo y mantenimiento para garantizar el funcionamiento óptimo de tu sistema web.",
      progress: 88,
      borderClass: "border-glow-orange",
>>>>>>> 6ec67fee67b78167ad4b42c7c6ce03bd4c750f93
    },
  ]

  return (
<<<<<<< HEAD
    <section id="services" className="relative w-full py-12 md:py-24 lg:py-32 bg-muted/30 overflow-hidden">
      <AnimatedBackground variant="dots" color="rgba(59, 130, 246, 0.05)" />
=======
    <section id="features" className="relative w-full py-12 md:py-24 lg:py-32 bg-muted/30 overflow-hidden">
      <AnimatedBackground variant="dots" color="rgba(220, 38, 38, 0.05)" />
>>>>>>> 6ec67fee67b78167ad4b42c7c6ce03bd4c750f93

      <div className="container px-6 md:px-8">
        <ScrollReveal>
          <div className="flex flex-col items-center justify-center space-y-6 text-center mb-12">
            <div className="space-y-4">
              <AnimatedText
<<<<<<< HEAD
                text="Nuestros Servicios"
=======
                text="Especialistas en Sistemas Web y Páginas Web"
>>>>>>> 6ec67fee67b78167ad4b42c7c6ce03bd4c750f93
                variant="heading"
                className="text-3xl font-heading font-bold tracking-tighter sm:text-5xl gradient-text"
                animation="slide"
              />
              <AnimatedText
<<<<<<< HEAD
                text="Ofrecemos un portafolio completo de servicios tecnológicos diseñados para impulsar la transformación digital de tu empresa. Desde desarrollo de software hasta consultoría estratégica."
                variant="paragraph"
                className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed opacity-80"
=======
                text="Desarrollamos soluciones web completas, desde páginas corporativas hasta sistemas empresariales complejos, utilizando las mejores tecnologías del mercado."
                variant="paragraph"
                className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 opacity-70"
>>>>>>> 6ec67fee67b78167ad4b42c7c6ce03bd4c750f93
                animation="fade"
                delay={0.3}
              />
            </div>
          </div>
        </ScrollReveal>

        <ParallaxScroll baseVelocity={0.1} direction="up" className="py-12">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <GlowingTiltCard>
                  <Card
<<<<<<< HEAD
                    className={`h-full glassmorphic-card border overflow-hidden group hover:border-primary/50 transition-all duration-300 ${feature.borderClass}`}
                  >
                    <CardHeader>
                      <div className="p-3 rounded-xl w-fit bg-primary/10 transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                        {feature.icon}
                      </div>
                      <CardTitle className="mt-4 tracking-tight relative group-hover:text-primary transition-colors">
                        {feature.title}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <CardDescription className="text-base opacity-80 transition-opacity duration-300 group-hover:opacity-100 leading-relaxed">
=======
                    className={`h-full glassmorphic-card border-none overflow-hidden group soft-glow ${feature.borderClass}`}
                  >
                    <CardHeader>
                      <div className="p-2 rounded-xl w-fit bg-muted/50 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                        {feature.icon}
                      </div>
                      <CardTitle className="mt-4 tracking-tight relative">
                        {feature.title}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <CardDescription className="text-base opacity-70 transition-opacity duration-300 group-hover:opacity-100">
>>>>>>> 6ec67fee67b78167ad4b42c7c6ce03bd4c750f93
                        {feature.description}
                      </CardDescription>

                      <ProgressCard
                        title=""
                        progress={feature.progress}
                        total={100}
                        status={feature.progress === 100 ? "success" : "default"}
                        showPercentage
                        variant="minimal"
<<<<<<< HEAD
                        progressColor={feature.progress === 100 ? "bg-green-500" : "bg-primary"}
=======
                        progressColor={feature.progress === 100 ? "bg-green-500" : "bg-red-500"}
>>>>>>> 6ec67fee67b78167ad4b42c7c6ce03bd4c750f93
                      />
                    </CardContent>
                  </Card>
                </GlowingTiltCard>
              </ScrollReveal>
            ))}
          </div>
        </ParallaxScroll>
      </div>
    </section>
  )
}
