import { QuoteProvider } from '@/context/QuoteContext';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import ProductCatalog from '@/components/ProductCatalog';
import QuoteBuilderSection from '@/components/QuoteBuilderSection';
import BuyUsedSection from '@/components/BuyUsedSection';
import AboutAndLocation from '@/components/AboutAndLocation';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import QuoteToast from '@/components/QuoteToast';

export default function Home() {
  return (
    <QuoteProvider>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <TrustBar />
        <ProductCatalog />
        <QuoteBuilderSection />
        <BuyUsedSection />
        <AboutAndLocation />
      </main>
      <Footer />
      <QuoteToast />
      <FloatingWhatsApp />
    </QuoteProvider>
  );
}
