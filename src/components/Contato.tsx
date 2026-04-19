import { Phone, Mail, MapPin, MessageCircle, CheckCircle } from 'lucide-react';

const bairros = [
  'Residencial EntreVerdes',
  'Caminhos de San Conrado',
  'Colinas do Ermitage',
  'Quinta dos Jatobás',
  'Ville Sainte Hélène',
  'Reserva da Floresta',
  'Portal da Mata',
  'Parque das Araucárias',
  'Jardim Botânico (Sousas)',
  'Arboreto dos Jequitibás',
  'Notre Dame',
  'Jardim Atibaia',
  'Parque das Hortênsias',
  'Mirantes da Fazenda',
  'Fazenda Iracema',
  'Fazenda Jaguari',
];

const cidades = [
  'Sousas',
  'Barão Geraldo',
  'Campinas',
  'Valinhos',
  'Vinhedo',
  'Sumaré',
  'Hortolândia',
  'Louveira',
  'Itatiba',
  'Indaiatuba',
  'Paulínia',
  'Holambra',
  'Nova Odessa',
];

export default function Contato() {
  return (
    <section id="contato" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-green-50 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full border border-green-100 mb-4">
            Fale conosco
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Entre em Contato com a Valinhos Pinturas
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Solicite seu orçamento gratuito e sem compromisso. Atendemos Sousas e toda a Região Metropolitana de Campinas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Solicite Seu Orçamento</h3>

            <div className="space-y-6">
              <a
                href="tel:5511975596711"
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-green-200 hover:bg-green-50/50 transition-all duration-200 group"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 transition-colors">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-0.5">Telefone</div>
                  <div className="font-bold text-gray-900 text-lg">(11) 97559-6711</div>
                  <div className="text-xs text-gray-400">Segunda a Sábado, 08h às 18h</div>
                </div>
              </a>

              <a
                href="https://wa.me/5511975596711"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-green-200 hover:bg-green-50/50 transition-all duration-200 group"
              >
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-green-200 transition-colors">
                  <MessageCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-0.5">WhatsApp</div>
                  <div className="font-bold text-gray-900 text-lg">(11) 97559-6711</div>
                  <div className="text-xs text-gray-400">Resposta rápida via mensagem</div>
                </div>
              </a>

              <a
                href="mailto:comercial@fernandocoutinho.com"
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-green-200 hover:bg-green-50/50 transition-all duration-200 group"
              >
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-orange-200 transition-colors">
                  <Mail className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-0.5">E-mail</div>
                  <div className="font-bold text-gray-900">comercial@fernandocoutinho.com</div>
                  <div className="text-xs text-gray-400">Resposta em até 24h úteis</div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-0.5">Localização</div>
                  <div className="font-bold text-gray-900">Sousas, SP</div>
                  <div className="text-xs text-gray-400">Região Metropolitana de Campinas</div>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/5511975596711"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 w-full flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-xl font-bold text-base transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <MessageCircle className="w-5 h-5" />
              Chamar no WhatsApp Agora
            </a>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Áreas de Atendimento</h3>
            <p className="text-gray-500 text-sm mb-6">
              Atendemos Sousas e toda a Região Metropolitana de Campinas com equipe local e deslocamento rápido.
            </p>

            <div className="mb-6">
              <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                Bairros e Condomínios em Sousas
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {bairros.map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                    {b}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100">
              <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                Cidades da Região Metropolitana
              </h4>
              <div className="flex flex-wrap gap-2">
                {cidades.map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-full"
                  >
                    <CheckCircle className="w-3 h-3 text-green-500" />
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
