"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

import Image from "next/image";

const testimonials = [
  {
    name: "María González",
    role: "CTO, TechStart",
    content:
      "Esta plataforma transformó completamente nuestro flujo de desarrollo. Hemos reducido el tiempo de despliegue en un 80% y nuestro equipo es más productivo que nunca.",
    rating: 5,
    avatar: "/professional-woman-avatar.png",
  },
  {
    name: "Carlos Rodríguez",
    role: "Lead Developer, InnovateCorp",
    content:
      "La facilidad de uso y las herramientas integradas son excepcionales. Pasamos de una idea a producción en tiempo récord. Definitivamente recomendado.",
    rating: 5,
    avatar: "/professional-man-avatar.png",
  },
  {
    name: "Ana Martínez",
    role: "Founder, DigitalSolutions",
    content:
      "El soporte técnico es increíble y la escalabilidad nos ha permitido crecer sin preocupaciones. Es la mejor inversión que hemos hecho para nuestro negocio.",
    rating: 5,
    avatar: "/business-woman-avatar.png",
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="testimonios"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/20"
    >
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
            Lo que dicen nuestros <span className="text-primary">clientes</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Miles de desarrolladores y empresas confían en nosotros para
            impulsar sus proyectos hacia el éxito.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <Card className="h-full bg-card border-border hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <CardContent className="p-8">
                  {/* Quote Icon */}
                  <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-full mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <Quote className="h-5 w-5 text-primary" />
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-primary text-primary"
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-muted-foreground leading-relaxed mb-6 italic">
                    &quot;{testimonial.content}&quot;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <Image
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
