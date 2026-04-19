import { Phone, MessageCircle } from 'lucide-react';

const scrollToContact = () => {
  document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
};

export default function CTA() {
  return (
    <section className="py-20 bg-green-600 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
          Pronto Para Transformar Seu Imóvel?
        </h2>
        <p className="text-green-50 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
          Solicite agora seu orçamento gratuito em Sousas. Nossa equipe entra em contato rapidamente, visita seu imóvel sem custo e apresenta uma proposta transparente e detalhada.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={scrollToContact}
            className="flex items-center justify-center gap-3 bg-white hover:bg-gray-50 text-green-700 px-8 py-4 rounded-xl font-bold text-base transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <Phone className="w-5 h-5" />
            Solicitar Orçamento Grátis
          </button>

          <a
            href="https://wa.me/5511975596711"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-gray-900/30 hover:bg-gray-900/40 border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-base transition-all duration-200 hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5" />
            Chamar no WhatsApp
          </a>
        </div>

        <p className="text-green-100/70 text-sm mt-6">
          Atendemos Sousas e toda a Região Metropolitana de Campinas. Visita e orçamento 100% gratuitos.
        </p>
      </div>
    </section>
  );
}
