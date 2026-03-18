import { useEffect, useState } from 'react';
import { CheckCircle, X } from 'lucide-react';
import { FadeIn } from './FadeIn';

export function TargetAudience() {
  const [showCheck, setShowCheck] = useState(false);

  // Trigger drawing the checkmarks after mount
  useEffect(() => {
    const timer = setTimeout(() => setShowCheck(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-24 px-6 bg-[#111111] transition-colors duration-1000 ease-in-out">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center relative inline-block left-1/2 -translate-x-1/2 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Who This Is For
            </h2>
            <div className="absolute -bottom-4 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent scale-x-0 transition-transform duration-1000 origin-center data-[visible=true]:scale-x-100" />
            <div className="w-full h-1 bg-emerald-500 scale-x-0 animate-[scale-x-in_1s_ease-out_forwards]" style={{ transformOrigin: 'center' }} />
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8 relative">
          {/* Animated Background Blob */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-emerald-900/10 blur-[100px] pointer-events-none mix-blend-screen" />
          
          <FadeIn delay={200} className="relative z-10">
            <div className="group bg-[#1a1a1a]/80 backdrop-blur border border-emerald-600/30 rounded-2xl p-8 hover:shadow-[0_10px_40px_rgba(16,185,129,0.1)] hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 bg-emerald-600/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                <CheckCircle className="w-7 h-7 text-emerald-500" />
              </div>
              <h3 className="text-2xl font-bold mb-6">This Is Perfect For You If:</h3>
              <ul className="space-y-4 text-gray-300 text-lg">
                {[
                  "Florence homeowners needing drain cleaning.",
                  "People needing reliable, trusted plumbing.",
                  "Sewer line repair or replacement needs.",
                  "Emergency plumbing situations needing immediate attention.",
                  "Those wanting clear, transparent pricing."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4" style={{ animation: `fade-in-up 0.5s ease-out ${idx * 100}ms both` }}>
                    <div className="relative mt-1">
                      <svg className={`w-5 h-5 text-emerald-500 transition-all duration-1000 ${showCheck ? 'stroke-dashoffset-0' : 'stroke-dashoffset-100'}`} viewBox="0 0 24 24" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 100 }}>
                        <polyline points="20 6 9 17 4 12" stroke="currentColor"></polyline>
                      </svg>
                    </div>
                    <span className="group-hover:text-white transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={400} className="relative z-10">
            <div className="group bg-[#1a1a1a]/80 backdrop-blur border border-gray-800 rounded-2xl p-8 hover:shadow-[0_10px_40px_rgba(0,0,0,0.5)] hover:-translate-y-1 transition-all duration-300 hover:border-red-900/30">
              <div className="w-14 h-14 bg-gray-800 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-transform">
                <X className="w-7 h-7 text-red-500/80" />
              </div>
              <h3 className="text-2xl font-bold mb-6 text-gray-400 group-hover:text-gray-200 transition-colors">This Isn't For You If:</h3>
              <ul className="space-y-4 text-gray-400 text-lg">
                {[
                  "DIY fixes without professional help.",
                  "Experimenting with unproven plumbing methods.",
                  "Treating plumbing as a hobby project.",
                  "Expecting solutions without proper diagnosis.",
                  "Not ready for quality workmanship."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4 group-hover:text-gray-300 transition-colors" style={{ animation: `fade-in-up 0.5s ease-out ${(idx * 100) + 200}ms both` }}>
                    <span className="text-red-500/50 mt-1">×</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
