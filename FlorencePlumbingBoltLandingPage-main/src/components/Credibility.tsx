import { Clock, Users, MapPin, ShieldCheck, Star } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { AnimatedCounter } from './AnimatedCounter';

export function Credibility() {
  return (
    <section className="py-24 px-6 bg-[#111111]">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 tracking-tight relative overflow-hidden inline-block left-1/2 -translate-x-1/2 group">
            Trusted by Florence Homeowners
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-emerald-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <FadeIn delay={100}>
            <div className="text-center group">
              <div className="w-16 h-16 bg-emerald-600/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-600/20 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all duration-300">
                <Clock className="w-8 h-8 text-emerald-500 group-hover:animate-[spin_4s_linear_infinite]" />
              </div>
              <div className="text-4xl font-bold mb-2 flex justify-center items-center">
                <AnimatedCounter end={15} suffix="+" duration={2000} />
                <span className="ml-2 text-2xl font-medium text-emerald-400">Years</span>
              </div>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Serving the Shoals area for years.</p>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <div className="text-center group">
              <div className="w-16 h-16 bg-emerald-600/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-600/20 group-hover:shadow-[0_0_200px_rgba(16,185,129,0.3)] transition-all duration-300">
                <Users className="w-8 h-8 text-emerald-500 group-hover:animate-pulse" />
              </div>
              <div className="text-4xl font-bold mb-2 flex justify-center items-center">
                <AnimatedCounter end={2500} suffix="+" duration={2500} />
              </div>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Reliable repairs for local homeowners.</p>
            </div>
          </FadeIn>

          <FadeIn delay={500}>
            <div className="text-center group">
              <div className="w-16 h-16 bg-emerald-600/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-600/20 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all duration-300">
                <MapPin className="w-8 h-8 text-emerald-500 group-hover:-translate-y-2 transition-transform" />
              </div>
              <div className="text-4xl font-bold mb-2">
                Local
              </div>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Licensed service in the Shoals area.</p>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={700}>
          <div className="relative p-[1px] rounded-2xl overflow-hidden group shadow-2xl">
            {/* Gold/Emerald Gradient Border */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-emerald-500 to-amber-400 animate-gradient-x opacity-40 group-hover:opacity-100 transition-opacity duration-1000" />
            
            <div className="bg-[#0a0a0a] rounded-[15px] p-10 text-center relative z-10 glass-effect border border-white/5">
              {/* Official Seal Style Header */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)] animate-[pulse_2s_infinite]" style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
              </div>

              <div className="relative inline-block mb-6">
                 <ShieldCheck className="w-16 h-16 text-emerald-500 mx-auto mb-4 drop-shadow-[0_0_20px_rgba(16,185,129,0.4)]" />
                 <div className="absolute top-0 right-0 w-4 h-4 bg-amber-400 rounded-full border-2 border-[#0a0a0a] shadow-[0_0_10px_rgba(251,191,36,0.8)]" />
              </div>

              <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-widest mb-4">Official Licensed Service</h3>
              
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto leading-relaxed border-t border-b border-white/10 py-4 uppercase font-bold tracking-tighter">
                Professional. Certified. Guaranteed Success.
              </p>

              <div className="flex justify-center flex-wrap gap-4">
                {['Licensed Professional', 'Fully Insured', 'Guaranteed Quality'].map((badge, idx) => (
                  <div key={idx} className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-b from-white/10 to-transparent border border-white/10 rounded-lg text-sm font-bold text-white shadow-xl backdrop-blur-sm cursor-default hover:border-amber-400/50 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                    {badge}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
