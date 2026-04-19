import { Star, MapPin, Trophy, CalendarCheck } from 'lucide-react';

const reasons = [
  {
    icon: Star,
    title: 'Qualidade Garantida',
    desc: 'Utilizamos somente tintas de primeira linha das melhores marcas do mercado — Suvinil, Coral, Sherwin-Williams e Lukscolor. Nossos pintores experientes em Sousas entregam um resultado impecável, com acabamento refinado em cada detalhe.',
  },
  {
    icon: MapPin,
    title: 'Atendimento Presencial',
    desc: 'A Valinhos Pinturas atende presencialmente Sousas e toda a Região Metropolitana de Campinas. Visitas de avaliação e orçamentos são completamente gratuitos, sem nenhum compromisso da sua parte.',
  },
  {
    icon: Trophy,
    title: 'Experiência Comprovada',
    desc: 'Com mais de 15 anos no mercado de Sousas e região, já realizamos centenas de projetos em residências de alto padrão, apartamentos, condomínios fechados e estabelecimentos comerciais. Nossa reputação é construída obra a obra.',
  },
  {
    icon: CalendarCheck,
    title: 'Prazo e Organização',
    desc: 'Cumprimos rigorosamente os prazos acordados em contrato. Mantemos o ambiente de trabalho organizado durante toda a execução e realizamos limpeza completa ao término da obra, entregando seu imóvel em Sousas perfeitamente limpo.',
  },
];

export default function PorQueNosEscolher() {
  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-green-900/60 text-green-400 text-sm font-semibold px-4 py-1.5 rounded-full border border-green-800/60 mb-4">
            Nossos diferenciais
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Por Que Escolher a Valinhos Pinturas?
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Mais do que pintura — entregamos tranquilidade, qualidade e resultado garantido para o seu imóvel em Sousas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex gap-5 p-7 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/8 hover:border-green-600/30 transition-all duration-300"
            >
              <div className="flex-shrink-0 w-14 h-14 bg-green-600/20 border border-green-600/30 rounded-xl flex items-center justify-center">
                <Icon className="w-7 h-7 text-green-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-green-400 mb-3">{title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
