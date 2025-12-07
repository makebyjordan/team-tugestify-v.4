import { Button } from '@/components/ui/button';
import { FadeIn } from './fade-in';
import Link from 'next/link';

export default function Hero() {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center text-center bg-transparent"
    >
      {/* Contenido */}
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <FadeIn>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent">
              Diseñamos el Futuro
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-green-400 to-purple-400 bg-clip-text text-transparent bg-[size:200%] animate-gradient">
              de tu Crecimiento.
            </span>
          </h1>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
            Fusionamos Inteligencia Artificial, Experiencias Inmersivas y Marketing 
            Estratégico para llevar tu empresa a la siguiente dimensión.
          </p>
        </FadeIn>
        <FadeIn delay={0.4}>
          <div className="mt-10 flex gap-4 justify-center">
            <Button asChild size="lg" className="font-bold bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 border-0 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:-translate-y-0.5">
              <Link href="/services">Descubre nuestros servicios</Link>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
