import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import HowItWorks from '@/components/HowItWorks';
import Areas from '@/components/Areas';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';

function App() {
  return (
    <div className="min-h-screen bg-stone-bg font-sans text-ink antialiased">
      <Header />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <Areas />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
