import { ChevronDown } from 'lucide-react';
import { FadeIn } from './FadeIn';

export function Hero({ scrollToForm }: { scrollToForm: () => void }) {
  return (
    <section className="relative pt-32 pb-24 px-6 min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-fixed bg-cover bg-center opacity-20 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at center, #064e3b 0%, #0a0a0a 100%)' }}
      />
      {/* Animated Gradient Shift Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/30 to-teal-950/30 animate-gradient-x pointer-events-none mix-blend-overlay" />

      {/* Subtle Floating Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-emerald-500 animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-3/4 left-1/3 w-3 h-3 rounded-full bg-cyan-500 animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 rounded-full bg-emerald-400 animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/3 right-1/3 w-2.5 h-2.5 rounded-full bg-teal-400 animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <FadeIn delay={200}>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-8 tracking-tight drop-shadow-lg">
            Emergency Busted Pipes?<br/>Regular Maintenance?
            <span className="block mt-2 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-x leading-normal">
               We Got You Covered.
            </span>
          </h1>
        </FadeIn>

        <FadeIn delay={400}>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto mb-12 drop-shadow-md">
            Clean. Professional. Skilled.
          </p>
        </FadeIn>

        <FadeIn delay={600}>
          <button
            onClick={scrollToForm}
            className="relative px-10 py-5 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-lg font-bold transition-all inline-flex items-center gap-2 group overflow-hidden shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)]"
          >
            {/* Button Ripple/Shine Effect element (simplified with group hover) */}
            <div className="absolute inset-0 w-full h-full -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
            <span className="relative z-10">Get Your Free Repair Quote</span>
            <ChevronDown className="relative z-10 w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </button>
        </FadeIn>

        {/* Bouncing Chevron down to continue */}
        <FadeIn delay={1200} className="mt-24">
          <ChevronDown className="w-8 h-8 mx-auto text-gray-500 animate-bounce cursor-pointer hover:text-emerald-400 transition-colors" onClick={() => window.scrollBy({top: 500, behavior: 'smooth'})} />
        </FadeIn>
      </div>
    </section>
  );
}
