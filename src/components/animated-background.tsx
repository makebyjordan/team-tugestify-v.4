'use client';

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0a0a0f]">
      {/* Gradientes principales animados */}
      <div className="absolute inset-0">
        {/* Blob superior izquierdo - púrpura */}
        <div className="absolute top-0 -left-1/4 w-[600px] h-[600px] bg-purple-600/30 rounded-full blur-[120px] animate-blob" />
        
        {/* Blob superior derecho - verde */}
        <div className="absolute top-[20%] -right-1/4 w-[500px] h-[500px] bg-green-500/20 rounded-full blur-[100px] animate-blob animation-delay-2000" />
        
        {/* Blob central - violeta */}
        <div className="absolute top-[40%] left-1/4 w-[400px] h-[400px] bg-violet-500/20 rounded-full blur-[80px] animate-blob animation-delay-4000" />
        
        {/* Blob inferior izquierdo - púrpura */}
        <div className="absolute top-[60%] -left-1/4 w-[500px] h-[500px] bg-purple-500/25 rounded-full blur-[100px] animate-blob animation-delay-3000" />
        
        {/* Blob inferior derecho - verde */}
        <div className="absolute top-[80%] right-0 w-[450px] h-[450px] bg-green-600/15 rounded-full blur-[90px] animate-blob animation-delay-1000" />
        
        {/* Blob extra para continuidad */}
        <div className="absolute top-[120%] left-1/3 w-[550px] h-[550px] bg-violet-600/20 rounded-full blur-[110px] animate-blob animation-delay-2000" />
        <div className="absolute top-[150%] -right-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px] animate-blob animation-delay-4000" />
        <div className="absolute top-[180%] left-0 w-[400px] h-[400px] bg-green-500/15 rounded-full blur-[80px] animate-blob animation-delay-3000" />
      </div>

      {/* Grid de fondo */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* Partículas flotantes distribuidas por toda la página */}
      <div className="absolute inset-0">
        {/* Grupo 1 - Zona superior */}
        <div className="absolute top-[5%] left-[20%] w-2 h-2 bg-purple-500 rounded-full animate-float opacity-60" />
        <div className="absolute top-[10%] right-[30%] w-1 h-1 bg-green-400 rounded-full animate-float animation-delay-1000 opacity-80" />
        <div className="absolute top-[15%] left-[60%] w-1.5 h-1.5 bg-violet-400 rounded-full animate-float animation-delay-2000 opacity-70" />
        
        {/* Grupo 2 - Zona media-superior */}
        <div className="absolute top-[25%] right-[20%] w-1 h-1 bg-purple-400 rounded-full animate-float animation-delay-3000 opacity-60" />
        <div className="absolute top-[30%] left-[40%] w-2 h-2 bg-green-500 rounded-full animate-float animation-delay-4000 opacity-50" />
        <div className="absolute top-[35%] right-[50%] w-1 h-1 bg-white rounded-full animate-pulse opacity-40" />
        
        {/* Grupo 3 - Zona central */}
        <div className="absolute top-[45%] left-[15%] w-1.5 h-1.5 bg-purple-500 rounded-full animate-float animation-delay-1000 opacity-55" />
        <div className="absolute top-[50%] right-[25%] w-1 h-1 bg-green-400 rounded-full animate-float animation-delay-2000 opacity-65" />
        <div className="absolute top-[55%] left-[70%] w-2 h-2 bg-violet-500 rounded-full animate-float animation-delay-3000 opacity-45" />
        
        {/* Grupo 4 - Zona media-inferior */}
        <div className="absolute top-[65%] right-[40%] w-1 h-1 bg-white rounded-full animate-pulse animation-delay-1500 opacity-35" />
        <div className="absolute top-[70%] left-[30%] w-1.5 h-1.5 bg-purple-400 rounded-full animate-float animation-delay-4000 opacity-50" />
        <div className="absolute top-[75%] right-[15%] w-1 h-1 bg-green-500 rounded-full animate-float opacity-60" />
        
        {/* Grupo 5 - Zona inferior */}
        <div className="absolute top-[85%] left-[50%] w-2 h-2 bg-violet-400 rounded-full animate-float animation-delay-1000 opacity-40" />
        <div className="absolute top-[90%] right-[35%] w-1 h-1 bg-purple-500 rounded-full animate-float animation-delay-2000 opacity-55" />
        <div className="absolute top-[95%] left-[25%] w-1.5 h-1.5 bg-green-400 rounded-full animate-float animation-delay-3000 opacity-50" />
      </div>

      {/* Líneas de energía verticales */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-[20%] w-px h-full bg-gradient-to-b from-transparent via-purple-500/10 to-transparent animate-pulse" />
        <div className="absolute top-0 left-[40%] w-px h-full bg-gradient-to-b from-transparent via-green-500/10 to-transparent animate-pulse animation-delay-1000" />
        <div className="absolute top-0 right-[30%] w-px h-full bg-gradient-to-b from-transparent via-violet-500/10 to-transparent animate-pulse animation-delay-2000" />
        <div className="absolute top-0 right-[15%] w-px h-full bg-gradient-to-b from-transparent via-purple-500/10 to-transparent animate-pulse animation-delay-3000" />
      </div>

      {/* Overlay sutil para suavizar */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0f]/30 to-[#0a0a0f]/50" />
    </div>
  );
}
