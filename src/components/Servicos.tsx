import { Home, Building2, Users, Store, ShoppingBag, PaintBucket, CheckCircle } from 'lucide-react';

const services = [
  {
    icon: Home,
    iconColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-100',
    title: 'Pintura de Casas em Sousas - SP',
    subtitle: 'Pintura interna e externa de residências em Sousas',
    image: '/pintor-de-casas-preco.jpg',
    items: [
      'Pintura interna e externa completa',
      'Preparação e tratamento de paredes',
      'Texturas decorativas personalizadas',
      'Fachadas, muros e portões',
      'Grades e estruturas metálicas',
    ],
  },
  {
    icon: Building2,
    iconColor: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-100',
    title: 'Pintura de Apartamentos em Sousas - SP',
    subtitle: 'Especialistas em apartamentos em Sousas e condomínios fechados',
    image: '/pintura-de-casas-em-condominio-fechado.jpg',
    items: [
      'Pintura de todos os ambientes',
      'Proteção de móveis e pisos',
      'Horários flexíveis e adaptados',
      'Limpeza completa pós-obra',
      'Cumprimento das normas do condomínio',
    ],
  },
  {
    icon: Users,
    iconColor: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-100',
    title: 'Pintura de Condomínios em Sousas - SP',
    subtitle: 'Serviços prediais completos para condomínios em Sousas',
    image: '/pintor-para-casa-de-condominios.jpg',
    items: [
      'Fachadas prediais e laterais',
      'Áreas comuns e salão de festas',
      'Trabalho em altura certificado NR-35',
      'Orçamento especial para síndicos',
      'Cronograma detalhado por etapas',
    ],
  },
  {
    icon: Store,
    iconColor: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-100',
    title: 'Pintura de Empresas em Sousas - SP',
    subtitle: 'Pintura comercial especializada para empresas em Sousas',
    image: '/pintura-de-predio-comercial.jpg',
    items: [
      'Escritórios e salas comerciais',
      'Ambientes corporativos e halls',
      'Horário alternativo e noturno',
      'Mínima interferência nas atividades',
      'Acabamento profissional de alto padrão',
    ],
  },
  {
    icon: ShoppingBag,
    iconColor: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-100',
    title: 'Pintura de Lojas em Sousas - SP',
    subtitle: 'Lojas e estabelecimentos comerciais em Sousas',
    image: '/pintura-de-casas-alto-padrao.jpg',
    items: [
      'Fachadas comerciais atrativas',
      'Ambientes internos e vitrines',
      'Execução rápida e eficiente',
      'Cores personalizadas por marca',
      'Preparação e nivelamento de superfícies',
    ],
  },
  {
    icon: PaintBucket,
    iconColor: 'text-slate-600',
    bgColor: 'bg-slate-50',
    borderColor: 'border-slate-100',
    title: 'Serviços Especiais em Sousas - SP',
    subtitle: 'Serviços especializados e de alto padrão em Sousas',
    image: '/pintura-de-casas-em-condominio-fechado.jpg',
    items: [
      'Texturas, grafiato e cimento queimado',
      'Estruturas metálicas com anticorrosivo',
      'Madeiras, vernizes e deck',
      'Efeitos decorativos e veneziano',
      'Restauração e recuperação de fachadas',
    ],
  },
];

export default function Servicos() {
  return (
    <section id="servicos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-green-50 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full border border-green-100 mb-4">
            O que fazemos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossos Serviços de Pintura em Sousas
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Soluções completas em pintura residencial, comercial e predial para todos os tipos de imóveis em Sousas e Região Metropolitana de Campinas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(({ icon: Icon, iconColor, bgColor, borderColor, title, subtitle, image, items }) => (
            <div
              key={title}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={image}
                  alt={`${title} em Sousas`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className={`w-12 h-12 ${bgColor} border ${borderColor} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
                <p className="text-gray-500 text-sm mb-4">{subtitle}</p>
                <ul className="space-y-2 mt-auto">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
