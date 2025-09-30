"use client"

import { motion } from "framer-motion"
import { Github, Twitter, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
    const footerLinks = {
        Producto: ["Características", "Precios", "Documentación", "API"],
        Empresa: ["Acerca de", "Blog", "Carreras", "Contacto"],
        Recursos: ["Guías", "Tutoriales", "Comunidad", "Soporte"],
        Legal: ["Privacidad", "Términos", "Cookies", "Seguridad"],
    }

    const socialLinks = [
        { icon: Github, href: "#", label: "GitHub" },
        { icon: Twitter, href: "#", label: "Twitter" },
        { icon: Linkedin, href: "#", label: "LinkedIn" },
        { icon: Mail, href: "#", label: "Email" },
    ]

    return (
        <footer className="bg-card border-t border-border">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
                    {/* Brand Section */}
                    <div className="lg:col-span-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="flex items-center space-x-2 mb-6"
                        >
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <span className="text-primary-foreground font-bold text-lg">M</span>
                            </div>
                            <span className="text-xl font-bold text-foreground">ModernApp</span>
                        </motion.div>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            viewport={{ once: true }}
                            className="text-muted-foreground leading-relaxed mb-6 max-w-sm"
                        >
                            La plataforma completa para construir el futuro. Herramientas modernas para equipos innovadores.
                        </motion.p>

                        {/* Social Links */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-4"
                        >
                            {socialLinks.map((social) => (
                                <Button
                                    key={social.label}
                                    variant="ghost"
                                    size="icon"
                                    className="hover:bg-primary/10 hover:text-primary transition-colors duration-200"
                                    asChild
                                >
                                    <a href={social.href} aria-label={social.label}>
                                        <social.icon className="h-5 w-5" />
                                    </a>
                                </Button>
                            ))}
                        </motion.div>
                    </div>

                    {/* Links Sections */}
                    {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 * (categoryIndex + 1) }}
                            viewport={{ once: true }}
                        >
                            <h3 className="font-semibold text-foreground mb-4">{category}</h3>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4"
                >
                    <p className="text-muted-foreground text-sm">© 2025 ModernApp. Todos los derechos reservados.</p>
                    <div className="flex items-center gap-6 text-sm">
                        <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                            Política de Privacidad
                        </a>
                        <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                            Términos de Servicio
                        </a>
                    </div>
                </motion.div>
            </div>
        </footer>
    )
}
