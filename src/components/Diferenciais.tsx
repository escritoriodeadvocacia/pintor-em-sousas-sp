import { Clock, ShieldCheck, Award, Users } from 'lucide-react';

const items = [
  {
    icon: Clock,
    title: 'Pontualidade',
    desc: 'Cumprimento rigoroso de prazos em todos os projetos em Sousas, com cronogramas detalhados entregues antes do início da obra.',
  },
  {
    icon: ShieldCheck,
    title: 'Garantia',
    desc: 'Garantia completa em todos os serviços realizados em Sousas e região, com suporte pós-obra e acompanhamento contínuo.',
  },
  {
    icon: Award,
    title: 'Experiência',
    desc: 'Mais de 15 anos de mercado em Sousas e Região Metropolitana de Campinas, com centenas de obras residenciais e comerciais.',
  },
  {
    icon: Users,
    title: 'Equipe Qualificada',
    desc: 'Pintores profissionais treinados e certificados, prontos para atender com excelência qualquer projeto em Sousas.',
  },
];

export default function Diferenciais() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-green-50 border border-green-100 rounded-2xl flex items-center justify-center mb-4">
                <Icon className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
