import { useSchemaOrg } from './hooks/useSchemaOrg';
import Header from './components/Header';
import Hero from './components/Hero';
import Diferenciais from './components/Diferenciais';
import Servicos from './components/Servicos';
import Processo from './components/Processo';
import PorQueNosEscolher from './components/PorQueNosEscolher';
import CTA from './components/CTA';
import ConteudoSEO from './components/ConteudoSEO';
import Contato from './components/Contato';
import Footer from './components/Footer';

export default function App() {
  useSchemaOrg();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Diferenciais />
        <Servicos />
        <Processo />
        <PorQueNosEscolher />
        <CTA />
        <ConteudoSEO />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}
