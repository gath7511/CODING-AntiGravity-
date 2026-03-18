import { ScrollProgress } from './components/ScrollProgress';
import { Hero } from './components/Hero';
import { TargetAudience } from './components/TargetAudience';
import { HowItWorks } from './components/HowItWorks';
import { Credibility } from './components/Credibility';
import { LeadForm } from './components/LeadForm';
import { NextSteps } from './components/NextSteps';
import { Footer } from './components/Footer';

function App() {
  const scrollToForm = () => {
    document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-emerald-500/30">
      <ScrollProgress />
      
      <header className="fixed top-0 left-0 right-0 z-[50] bg-[#0a0a0a]/80 backdrop-blur-md border-b border-gray-800/50 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Florence Plumbing</div>
          <button
            onClick={scrollToForm}
            className="relative px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 rounded-lg font-medium transition-all shadow-lg hover:shadow-emerald-500/30 overflow-hidden group border border-emerald-500/20"
          >
            <div className="absolute inset-0 w-full h-full -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
            <span className="relative z-10">Get Free Quote</span>
          </button>
        </div>
      </header>

      <main>
        <Hero scrollToForm={scrollToForm} />
        <TargetAudience />
        <HowItWorks />
        <Credibility />
        <NextSteps />
        <LeadForm />
      </main>

      <Footer />
    </div>
  );
}

export default App;
