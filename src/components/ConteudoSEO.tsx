import { Lightbulb, Sun, RefreshCw, Layers, Palette } from 'lucide-react';

const sections = [
  {
    title: 'Valinhos Pinturas em Sousas: Serviços Completos de Pintura',
    content: `A Valinhos Pinturas é referência em serviços de pintura em Sousas e em toda a Região Metropolitana de Campinas. Com mais de 15 anos de atuação no mercado, nossa empresa se consolidou como a escolha preferida de proprietários, síndicos e administradores de imóveis que buscam qualidade, pontualidade e garantia em cada projeto.

Atendemos residências de alto padrão, apartamentos, condomínios fechados, empresas, lojas e estabelecimentos comerciais em Sousas com um portfólio diversificado e uma equipe altamente qualificada. Cada obra é tratada como única, com planejamento detalhado, execução impecável e entrega dentro do prazo acordado. Nossa missão é transformar ambientes e superar as expectativas dos nossos clientes em Sousas e região.`,
    alt: false,
  },
  {
    title: 'Serviços de Pintura Residencial em Sousas',
    content: `A pintura residencial em Sousas exige conhecimento técnico, materiais de qualidade e uma equipe experiente. A Valinhos Pinturas utiliza exclusivamente tintas das melhores marcas do mercado — Suvinil, Coral, Sherwin-Williams e Lukscolor — garantindo durabilidade, cobertura superior e resistência à umidade e intempéries.

Para cada projeto residencial em Sousas, realizamos uma avaliação técnica completa das superfícies, identificamos patologias como infiltrações, eflorescências e bolhas, e preparamos adequadamente o substrato antes de aplicar qualquer produto. O resultado é uma pintura uniforme, duradoura e com acabamento que valoriza o seu imóvel. Oferecemos garantia pós-serviço em todas as nossas obras residenciais em Sousas.`,
    alt: true,
  },
  {
    title: 'Casas de Alto Padrão em Sousas: Texturas e Técnicas Especiais',
    content: `Sousas é reconhecida por seus condomínios fechados de alto padrão, como Residencial EntreVerdes, Caminhos de San Conrado, Colinas do Ermitage e Notre Dame. A Valinhos Pinturas tem ampla experiência em pintura de casas de alto padrão nestes empreendimentos, atendendo às exigências estéticas mais sofisticadas.

Para residências premium em Sousas, oferecemos aplicação de texturas especiais como grafiato, cimento queimado, textura rústica e efeitos venezianos. Em imóveis com pé-direito duplo e paredes de grande extensão, contamos com equipamentos e técnicas apropriadas para garantir uniformidade e excelência no resultado final. Nossa equipe é treinada para trabalhar com o nível de exigência que os melhores condomínios de Sousas demandam.`,
    alt: false,
  },
  {
    title: 'Pintura Comercial em Sousas: Empresas e Estabelecimentos',
    content: `O ambiente comercial em Sousas e na Região Metropolitana de Campinas exige soluções de pintura que conciliem qualidade, velocidade de execução e mínima interferência nas operações do negócio. A Valinhos Pinturas oferece serviços de pintura comercial adaptados à realidade de cada cliente.

Atendemos escritórios, clínicas, consultórios, academias, restaurantes, lojas e estabelecimentos de todos os segmentos em Sousas. Trabalhamos com horários alternativos — incluindo fins de semana e períodos noturnos — para garantir que a reforma não impacte o atendimento ao público ou as operações da empresa. Utilizamos tintas laváveis e de alta resistência para ambientes com grande circulação de pessoas.`,
    alt: true,
  },
  {
    title: 'Pintura de Condomínios Fechados em Sousas e Região',
    content: `Os condomínios fechados de Sousas, como Quinta dos Jatobás, Ville Sainte Hélène, Reserva da Floresta, Portal da Mata e Arboreto dos Jequitibás, demandam serviços de pintura predial especializados. A Valinhos Pinturas possui toda a estrutura, certificações e experiência necessárias para atender condomínios de qualquer porte.

Nossa equipe é certificada para trabalho em altura conforme a NR-35, com uso de andaimes certificados, balancins e plataformas elevatórias. Elaboramos cronogramas detalhados por etapas para minimizar o impacto na rotina dos moradores. Oferecemos orçamentos especiais para síndicos e administradoras, com condições diferenciadas para obras de grande porte em Sousas e nos condomínios da região.`,
    alt: false,
  },
  {
    title: 'Preparação de Superfícies e Correção de Problemas em Sousas',
    content: `A durabilidade e o resultado de qualquer pintura dependem fundamentalmente da preparação adequada das superfícies. A Valinhos Pinturas realiza diagnóstico técnico completo antes de iniciar qualquer obra em Sousas, identificando e corrigindo infiltrações, manchas de umidade, bolhas, descascamentos, fissuras e eflorescências.

O processo de preparação inclui lixamento, selagem, aplicação de massa corrida niveladora e, quando necessário, impermeabilização de áreas críticas. Utilizamos produtos específicos para cada tipo de patologia, garantindo que os problemas sejam resolvidos definitivamente antes da pintura. Esta abordagem preventiva é o que diferencia um serviço de qualidade em Sousas de uma pintura superficial que logo se deteriora.`,
    alt: true,
  },
  {
    title: 'Pintura de Estruturas Metálicas e Madeiras em Sousas',
    content: `Além dos serviços de pintura de paredes, a Valinhos Pinturas oferece tratamento completo para estruturas metálicas e de madeira em imóveis de Sousas. Grades, portões, corrimãos, pergolados, decks e estruturas de aço recebem tratamento anticorrosivo e acabamento especializado.

Para superfícies metálicas, aplicamos primer anticorrosivo de alta performance antes do esmalte sintético ou tinta epóxi, garantindo proteção duradoura contra oxidação. Para madeiras externas e internas, utilizamos vernizes de alta resistência UV, stains pigmentados e óleos protetores que preservam a beleza natural da madeira e prolongam significativamente sua vida útil. Em Sousas, com a umidade característica da região, o tratamento adequado dessas superfícies é fundamental.`,
    alt: false,
  },
  {
    title: 'Texturas Decorativas e Efeitos Especiais em Sousas',
    content: `As texturas decorativas são uma das especialidades da Valinhos Pinturas em Sousas. Dominamos diversas técnicas de aplicação, incluindo grafiato rústico e liso, textura acrílica, cimento queimado decorativo, efeito veneziano, mármore artificial e diversas outras acabamentos especiais que transformam paredes comuns em elementos arquitetônicos distintos.

Cada técnica exige treinamento específico, ferramentas adequadas e materiais de qualidade. Nossa equipe em Sousas está capacitada para executar esses acabamentos com perfeição, seja em ambientes internos como salas de estar e quartos, seja em fachadas externas que precisam de personalidade e impacto visual. Apresentamos amostras e realizamos testes antes da aplicação para garantir sua satisfação com o resultado final.`,
    alt: true,
  },
  {
    title: 'Atendimento em Sousas e Região Metropolitana de Campinas',
    content: `A Valinhos Pinturas atende com excelência não apenas Sousas, mas toda a sua região. Em Sousas, cobrimos os principais condomínios e bairros: Residencial EntreVerdes, Caminhos de San Conrado, Colinas do Ermitage, Colinas do Ermitage II, Colinas do Ermitage III, Colinas do Atibaia, Quinta dos Jatobás, Ville Sainte Hélène, Reserva da Floresta, Portal da Mata, Parque das Araucárias, Jardim Botânico, Chácara Bela Vista, Arboreto dos Jequitibás, Fazenda Iracema, Fazenda Jaguari, Notre Dame, Jardim Atibaia, Parque das Hortênsias e Mirantes da Fazenda.

Nossa área de atendimento se estende para toda a Região Metropolitana de Campinas, incluindo Barão Geraldo, Campinas, Valinhos, Vinhedo, Sumaré, Hortolândia, Louveira, Itatiba, Indaiatuba, Paulínia, Holambra e Nova Odessa. Conte conosco para serviços de pintura de qualidade em toda a região.`,
    alt: false,
  },
  {
    title: 'Materiais de Qualidade e Garantia nos Serviços em Sousas',
    content: `A Valinhos Pinturas trabalha exclusivamente com materiais de primeira linha para garantir a satisfação dos clientes em Sousas e a durabilidade dos serviços prestados. Utilizamos tintas Suvinil, Coral, Sherwin-Williams e Lukscolor, marcas reconhecidas pela qualidade superior, cobertura excelente e resistência comprovada.

Todos os nossos serviços em Sousas contam com garantia pós-obra. Em caso de qualquer problema dentro do período de garantia — como descascamento, bolhas ou manchas —, nossa equipe retorna ao imóvel sem custo adicional para correção. Acreditamos que a confiança do cliente é construída não apenas na qualidade da execução, mas também no compromisso de estar presente caso seja necessário.`,
    alt: true,
  },
  {
    title: 'Orçamento Gratuito de Pintura em Sousas: Como Solicitar',
    content: `Solicitar um orçamento de pintura com a Valinhos Pinturas em Sousas é simples e sem compromisso. Basta entrar em contato pelo WhatsApp, telefone ou pelo formulário nesta página. Nossa equipe responde rapidamente e agenda uma visita técnica gratuita ao seu imóvel em Sousas.

Durante a visita, um de nossos especialistas realiza a avaliação completa do projeto, tira todas as suas dúvidas, apresenta opções de materiais e acabamentos, e elabora um orçamento detalhado e transparente. O orçamento é entregue por escrito, com todos os itens especificados — sem surpresas ou cobranças ocultas. Em Sousas, a Valinhos Pinturas é sinônimo de seriedade, qualidade e compromisso com o cliente.`,
    alt: false,
  },
];

const tips = [
  {
    icon: Sun,
    title: 'Melhor época para pintar',
    desc: 'Em Sousas e na Região Metropolitana de Campinas, os meses de inverno (maio a agosto) são ideais para pintura externa, com menos chuva e umidade. Para pintura interna, qualquer época do ano é adequada, desde que os ambientes tenham boa ventilação para a secagem.',
  },
  {
    icon: RefreshCw,
    title: 'Com que frequência pintar',
    desc: 'Ambientes internos devem ser repintados a cada 5 a 7 anos em condições normais. Fachadas externas em Sousas, expostas ao sol e chuva, recomendam-se repinturas a cada 3 a 5 anos, dependendo do tipo de tinta utilizado e das condições de exposição.',
  },
  {
    icon: Layers,
    title: 'Quantas demãos são necessárias',
    desc: 'Para um resultado profissional em Sousas, o padrão mínimo é uma demão de fundo (selador ou primer) e duas demãos de tinta acabamento. Em superfícies com muita irregularidade ou em troca de cor escura para clara, pode ser necessária uma terceira demão.',
  },
  {
    icon: Palette,
    title: 'Como escolher a cor ideal',
    desc: 'Para escolher a cor certa para seu imóvel em Sousas, considere a iluminação natural do ambiente, o estilo da decoração e o tamanho do espaço. Cores claras ampliam visualmente ambientes menores. Sempre teste a cor em uma pequena área e observe em diferentes horários antes de definir.',
  },
];

export default function ConteudoSEO() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-green-50 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full border border-green-100 mb-4">
            Saiba mais
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Pintura Profissional em Sousas e Região Metropolitana
          </h2>
          <p className="text-gray-500 text-lg max-w-3xl mx-auto">
            Conheça mais sobre nossos serviços, diferenciais e tudo que a Valinhos Pinturas oferece para o seu imóvel em Sousas.
          </p>
        </div>

        <div className="space-y-6">
          {sections.map(({ title, content, alt }) => (
            <div
              key={title}
              className={`p-8 rounded-2xl border ${alt ? 'bg-gray-50 border-gray-100' : 'bg-white border-gray-100 shadow-sm'}`}
            >
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">{title}</h3>
              {content.split('\n\n').map((paragraph, i) => (
                <p key={i} className={`text-gray-600 leading-relaxed ${i > 0 ? 'mt-4' : ''}`}>
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-10 p-8 bg-green-50 border-2 border-green-600 rounded-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Dicas de Pintura para o Seu Imóvel em Sousas</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tips.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4 p-5 bg-white rounded-xl border border-green-100 shadow-sm">
                <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1.5">{title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
