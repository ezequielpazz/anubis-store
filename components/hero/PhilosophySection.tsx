export function PhilosophySection() {
  return (
    <section
      id="filosofia"
      className="relative py-32 px-6 overflow-hidden bg-surface-2"
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #c9a84c 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="flex items-center gap-6 justify-center mb-12">
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-gold/60" />
          <span className="text-xs tracking-[0.35em] uppercase text-gold">Nuestra Esencia</span>
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-gold/60" />
        </div>

        <blockquote className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight text-[#f5f0e8] italic mb-10">
          &ldquo;El perfume es la impronta invisible que defines ante el mundo.
          No lo que dices, sino lo que dejas.&rdquo;
        </blockquote>

        <p className="text-[#f5f0e8]/50 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
          En ANUBIS creemos que cada fragancia es un acto de autoexpresión. Seleccionamos
          los ingredientes más nobles de Arabia, Oriente Medio y más allá para crear
          perfumes que trascienden el tiempo y dejan una huella eterna.
        </p>
      </div>
    </section>
  );
}
