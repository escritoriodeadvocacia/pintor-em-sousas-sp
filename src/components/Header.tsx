import { Phone } from 'lucide-react';

const scrollToContact = () => {
  document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
};

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-3">
            <img
              src="/logo-empresa-de-pintura-valinhos.png"
              alt="Valinhos Pinturas - Pintura Residencial e Comercial em Sousas"
              className="h-12 md:h-14 w-auto object-contain"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = 'none';
                const fallback = target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = 'flex';
              }}
            />
            <div
              className="hidden items-center gap-2"
              style={{ display: 'none' }}
            >
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">VP</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-gray-900 text-base leading-tight">Valinhos Pinturas</span>
                <span className="text-xs text-gray-500 leading-tight">Pinturas e Reformas</span>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <a
              href="tel:5511975596711"
              className="flex items-center gap-2 text-gray-700 hover:text-green-600 transition-colors font-medium"
            >
              <Phone className="w-4 h-4 text-green-600" />
              <span>(11) 97559-6711</span>
            </a>
            <button
              onClick={scrollToContact}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg font-semibold transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <Phone className="w-4 h-4" />
              Solicitar Orçamento
            </button>
          </div>

          <button
            onClick={scrollToContact}
            className="flex md:hidden items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200"
          >
            <Phone className="w-4 h-4" />
            Orçamento
          </button>
        </div>
      </div>
    </header>
  );
}
