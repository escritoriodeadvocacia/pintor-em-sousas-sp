import { MapPin, FileText, Shield, Paintbrush } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: MapPin,
    title: 'Visita e Avaliação',
    desc: 'Realizamos uma visita presencial ao seu imóvel em Sousas para avaliação completa. Fazemos medições detalhadas, analisamos o estado das superfícies e ouvimos suas preferências de cores e acabamentos.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Orçamento Detalhado',
    desc: 'Apresentamos um orçamento transparente e detalhado, especificando materiais, mão de obra, prazos e condições de pagamento. Sem custos ocultos ou surpresas ao longo da obra em Sousas.',
  },
  {
    number: '03',
    icon: Shield,
    title: 'Preparação e Proteção',
    desc: 'Protegemos todos os seus móveis, pisos e objetos antes de iniciar o trabalho. Realizamos lixamento, aplicação de massa corrida e selador para garantir perfeita aderência da pintura.',
  },
  {
    number: '04',
    icon: Paintbrush,
    title: 'Pintura e Acabamento',
    desc: 'Aplicamos as tintas com técnica profissional, respeitando o tempo de secagem entre demãos. Ao final, realizamos limpeza completa do ambiente e entregamos o imóvel em Sousas impecável.',
  },
];

export default function Processo() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-green-50 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full border border-green-100 mb-4">
            Como trabalhamos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nosso Processo de Trabalho
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Um método estruturado que garante qualidade, transparência e segurança em cada etapa do seu projeto de pintura em Sousas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-green-200 to-transparent" />

          {steps.map(({ number, icon: Icon, title, desc }) => (
            <div
              key={number}
              className="relative flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative mb-5">
                <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-600/20">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gray-900 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {number.replace('0', '')}
                </div>
              </div>
              <div className="text-xs font-bold text-green-600 tracking-widest uppercase mb-2">{number}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
