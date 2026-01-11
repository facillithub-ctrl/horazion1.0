export default function HomePage() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 bg-[#E6E6E6]">
      <div className="container max-w-5xl mx-auto px-6 text-center">
        {/* Títulos em Poppins SemiBold (600)  */}
        <h1 className="text-6xl md:text-7xl font-semibold text-horazion-black leading-[1.1] tracking-tight">
          Sistemas pensados para <br /> 
          <span className="text-horazion-red">durar. </span>
        </h1>

        {/* Texto em Poppins Regular (400)  */}
        <p className="mt-10 text-xl text-horazion-grey max-w-3xl mx-auto leading-relaxed">
          A Horazion Group constrói plataformas confiáveis, elegantes e rigorosamente 
          padronizadas para organizações que definem o futuro. 
        </p>

        {/* Geometria Interativa: Radius 8px [cite: 59] */}
        <div className="mt-14 flex items-center justify-center gap-6">
          <button className="bg-horazion-red text-white px-10 py-4 rounded-horazion-inter font-semibold text-lg hover:bg-black transition-all shadow-xl shadow-horazion-red/10 borde-radius-pil">
            Começar agora
          </button>
          <button className="group flex items-center gap-2 text-horazion-black font-semibold text-lg hover:text-horazion-red transition-colors">
            Saber mais 
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>
      </div>

      {/* Grid de 8px Visual (Opcional - Sutil Decorativo) */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '24px 24px' }} />
    </section>
  );
}