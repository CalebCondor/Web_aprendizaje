"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Users, Rocket, Code, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Zap,
    title: "Rendimiento Ultrarrápido",
    description:
      "Optimización automática y CDN global para tiempos de carga instantáneos en cualquier parte del mundo.",
  },
  {
    icon: Shield,
    title: "Seguridad Avanzada",
    description:
      "Protección de nivel empresarial con cifrado de extremo a extremo y monitoreo continuo de amenazas.",
  },
  {
    icon: Users,
    title: "Colaboración en Tiempo Real",
    description:
      "Herramientas integradas para que tu equipo trabaje junto de manera eficiente y productiva.",
  },
  {
    icon: Rocket,
    title: "Despliegue Instantáneo",
    description:
      "Desde el código hasta producción en segundos con nuestro sistema de despliegue automatizado.",
  },
  {
    icon: Code,
    title: "Desarrollo Moderno",
    description:
      "Soporte completo para los frameworks más populares con herramientas de desarrollo integradas.",
  },
  {
    icon: Globe,
    title: "Escalabilidad Global",
    description:
      "Infraestructura que crece contigo, desde proyectos personales hasta aplicaciones empresariales.",
  },
];

export function FeaturesSection() {
  return (
    <section id="características" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance mb-6">
            Características que{" "}
            <span className="text-primary">impulsan tu éxito</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Descubre las herramientas y funcionalidades que hacen de nuestra
            plataforma la elección preferida de desarrolladores y empresas
            líderes.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <Card className="h-full bg-card border-border hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <CardContent className="p-8">
                  <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
