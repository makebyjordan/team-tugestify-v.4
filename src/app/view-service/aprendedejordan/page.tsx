'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { ContactModal } from '@/components/contact-modal';
import { FadeIn } from '@/components/fade-in';
import { BookOpen, GraduationCap, Target, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function AprendeDeJordanPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-primary/20 to-secondary/20 text-foreground min-h-[60vh] flex items-center justify-center">
        <div className="container mx-auto px-6 py-20 text-center relative z-10">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">Aprende de Jordan</h1>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-muted-foreground">
              Descubre recursos educativos y contenido especializado para llevar tu conocimiento al siguiente nivel.
            </p>
            <ContactModal>
              <Button size="lg" variant="default" className="font-bold">
                Comienza tu Aprendizaje
              </Button>
            </ContactModal>
          </FadeIn>
        </div>
      </section>

      <main className="container mx-auto px-6 py-16">
        <FadeIn>
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
              Nuestros Recursos de Aprendizaje
            </h2>
            <p className="max-w-3xl mx-auto text-center text-muted-foreground mb-8">
              Contenido curado y diseñado para ayudarte a dominar nuevas habilidades y expandir tus conocimientos.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">Recursos Destacados</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <div className="card-animated-border h-full">
                <Card className="flex flex-col h-full bg-card/80 backdrop-blur-sm p-6">
                  <CardHeader className="p-0">
                    <div className="p-3 bg-primary/10 rounded-full w-fit mb-4">
                      <BookOpen className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl font-bold mb-2 text-primary">
                      Cursos Interactivos
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 flex-grow">
                    <p className="text-muted-foreground text-sm mb-4">
                      Accede a cursos estructurados con ejemplos prácticos y ejercicios que te ayudarán a consolidar tu aprendizaje.
                    </p>
                  </CardContent>
                  <CardFooter className="p-0 pt-4">
                    <Link 
                      href="https://aprendedejordan.Evolvance.pro" 
                      target="_blank"
                      className="text-primary hover:text-primary/80 transition-colors text-sm font-semibold"
                    >
                      Ver Cursos →
                    </Link>
                  </CardFooter>
                </Card>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="card-animated-border h-full">
                <Card className="flex flex-col h-full bg-card/80 backdrop-blur-sm p-6">
                  <CardHeader className="p-0">
                    <div className="p-3 bg-primary/10 rounded-full w-fit mb-4">
                      <GraduationCap className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl font-bold mb-2 text-primary">
                      Tutoriales Paso a Paso
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 flex-grow">
                    <p className="text-muted-foreground text-sm mb-4">
                      Guías detalladas que te llevan desde los conceptos básicos hasta técnicas avanzadas con ejemplos reales.
                    </p>
                  </CardContent>
                  <CardFooter className="p-0 pt-4">
                    <Link 
                      href="https://aprendedejordan.Evolvance.pro" 
                      target="_blank"
                      className="text-primary hover:text-primary/80 transition-colors text-sm font-semibold"
                    >
                      Ver Tutoriales →
                    </Link>
                  </CardFooter>
                </Card>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="card-animated-border h-full">
                <Card className="flex flex-col h-full bg-card/80 backdrop-blur-sm p-6">
                  <CardHeader className="p-0">
                    <div className="p-3 bg-primary/10 rounded-full w-fit mb-4">
                      <Target className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl font-bold mb-2 text-primary">
                      Proyectos Prácticos
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 flex-grow">
                    <p className="text-muted-foreground text-sm mb-4">
                      Aplica lo aprendido construyendo proyectos reales que puedes añadir a tu portafolio profesional.
                    </p>
                  </CardContent>
                  <CardFooter className="p-0 pt-4">
                    <Link 
                      href="https://aprendedejordan.Evolvance.pro" 
                      target="_blank"
                      className="text-primary hover:text-primary/80 transition-colors text-sm font-semibold"
                    >
                      Ver Proyectos →
                    </Link>
                  </CardFooter>
                </Card>
              </div>
            </FadeIn>
          </div>
        </div>

        <div className="mt-20">
          <FadeIn>
            <div className="card-animated-border">
              <Card className="bg-card/80 backdrop-blur-sm p-8">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="p-4 bg-primary/10 rounded-full">
                    <TrendingUp className="w-12 h-12 text-primary" />
                  </div>
                  <div className="flex-grow text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-2 text-foreground">
                      Accede a la Plataforma Completa
                    </h3>
                    <p className="text-muted-foreground">
                      Visita aprendedejordan.Evolvance.pro para acceder a todo el contenido educativo, cursos, recursos descargables y mucho más.
                    </p>
                  </div>
                  <Button asChild size="lg" className="font-bold shrink-0">
                    <Link href="https://aprendedejordan.Evolvance.pro" target="_blank">
                      Ir a la Plataforma
                    </Link>
                  </Button>
                </div>
              </Card>
            </div>
          </FadeIn>
        </div>
      </main>

      <section className="bg-card">
        <div className="container mx-auto px-6 py-20 text-center">
          <FadeIn>
            <h3 className="text-3xl font-bold mb-4 text-foreground">¿Listo para empezar tu viaje de aprendizaje?</h3>
            <p className="max-w-xl mx-auto mb-6 text-muted-foreground">
              Contáctanos para obtener más información sobre nuestros recursos educativos y cómo pueden ayudarte a alcanzar tus objetivos.
            </p>
            <ContactModal>
              <Button size="lg" className="font-bold">
                Contáctanos
              </Button>
            </ContactModal>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
