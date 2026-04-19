import { Phone, MessageCircle } from 'lucide-react';

const scrollToContact = () => {
  document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
};

export default function Hero() {
  return (
    <section
      className="relative h-[600px] bg-gray-900 flex items-center overflow-hidden"
      style={{
        backgroundImage: 'url(/pintura-de-casas-alto-padrao.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, rgba(10,20,10,0.92) 0%, rgba(10,20,10,0.75) 40%, rgba(10,20,10,0.35) 70%, rgba(10,20,10,0.15) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-green-600/20 border border-green-500/40 text-green-400 text-sm font-medium px-4 py-1.5 rounded-full mb-5 backdrop-blur-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Atendimento Presencial em Sousas e Região
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5">
            Pintor em Sousas e Região
            <span className="block text-green-400 mt-1">Serviços Profissionais</span>
          </h1>

          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
            A <strong className="text-white">Valinhos Pinturas</strong> oferece serviços completos de pintura residencial, comercial e predial em Sousas, com qualidade garantida, segurança certificada e atendimento presencial personalizado.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={scrollToContact}
              className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white px-7 py-4 rounded-xl font-bold text-base transition-all duration-200 shadow-lg hover:shadow-green-600/30 hover:-translate-y-0.5"
            >
              <Phone className="w-5 h-5" />
              Solicitar Orçamento Grátis
            </button>

            <a
              href="https://wa.me/5511975596711"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-7 py-4 rounded-xl font-bold text-base transition-all duration-200 backdrop-blur-sm hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          </div>

          <div className="flex items-center gap-6 mt-8 pt-6 border-t border-white/10">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">15+</div>
              <div className="text-xs text-gray-400 mt-0.5">Anos de experiência</div>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">500+</div>
              <div className="text-xs text-gray-400 mt-0.5">Projetos concluídos</div>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">100%</div>
              <div className="text-xs text-gray-400 mt-0.5">Garantia no serviço</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
