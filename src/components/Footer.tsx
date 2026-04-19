import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const services = [
  'Pintura de Casas',
  'Pintura de Apartamentos',
  'Pintura de Condomínios',
  'Pintura de Empresas',
  'Pintura de Lojas',
  'Texturas e Grafiato',
  'Pintura de Fachadas',
  'Estruturas Metálicas',
  'Madeiras e Vernizes',
  'Efeitos Decorativos',
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/logo-empresa-de-pintura-valinhos.png"
                alt="Valinhos Pinturas - Pintura Residencial e Comercial em Sousas"
                className="h-12 w-auto object-contain"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = 'none';
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              <div className="hidden items-center gap-2" style={{ display: 'none' }}>
                <div className="w-9 h-9 bg-green-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">VP</span>
                </div>
                <span className="font-bold text-white text-base">Valinhos Pinturas</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Empresa especializada em pintura residencial, comercial e predial em Sousas e Região Metropolitana de Campinas. Qualidade garantida, pontualidade e compromisso com cada obra.
            </p>
            <a
              href="tel:5511975596711"
              className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 font-semibold transition-colors"
            >
              <Phone className="w-4 h-4" />
              (11) 97559-6711
            </a>
          </div>

          <div>
            <h4 className="text-white font-bold text-base mb-5 pb-2 border-b border-gray-700">Nossos Serviços</h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-gray-400">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-base mb-5 pb-2 border-b border-gray-700">Contato</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>Sousas – SP<br />Região Metropolitana de Campinas</span>
              </div>
              <a href="tel:5511975596711" className="flex items-center gap-3 text-sm text-gray-400 hover:text-green-400 transition-colors">
                <Phone className="w-4 h-4 text-green-500 flex-shrink-0" />
                (11) 97559-6711
              </a>
              <a href="mailto:comercial@fernandocoutinho.com" className="flex items-center gap-3 text-sm text-gray-400 hover:text-green-400 transition-colors break-all">
                <Mail className="w-4 h-4 text-green-500 flex-shrink-0" />
                comercial@fernandocoutinho.com
              </a>
            </div>
            <a
              href="https://wa.me/5511975596711"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              {new Date().getFullYear()} Valinhos Pinturas
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href="https://wa.me/5511975596711"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg font-semibold text-sm transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4" />
                Peça um Orçamento Grátis Pelo WhatsApp
              </a>
            </div>
            <p className="text-gray-600 text-xs text-center leading-relaxed max-w-2xl">
              Pintura Residencial e Comercial em Sousas | Pintor Profissional em Sousas | Pintura de Condomínios em Sousas | Pintura de Casas de Alto Padrão em Sousas
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
