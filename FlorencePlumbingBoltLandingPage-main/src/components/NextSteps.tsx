import { FadeIn } from './FadeIn';

export function NextSteps() {
  const steps = [
    {
      num: 1,
      title: "You Choose Your Contact Method",
      desc: "Select your preferred contact method."
    },
    {
      num: 2,
      title: "We Reach Out Within 24 Hours",
      desc: "We'll contact you within 24 hours."
    },
    {
      num: 3,
      title: "We Provide Clear Recommendations",
      desc: "Get honest advice and professional recommendations."
    },
    {
      num: 4,
      title: "You Decide the Next Step",
      desc: "Decide your next steps without pressure."
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 tracking-tight group relative inline-block left-1/2 -translate-x-1/2 overflow-hidden pb-2">
            What Happens Next?
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-emerald-500 to-cyan-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out" />
          </h2>
        </FadeIn>

        <div className="space-y-6">
          {steps.map((step, idx) => (
            <FadeIn key={idx} delay={idx * 150} direction="up" className="transform-gpu">
              <div className="group flex gap-4 p-4 rounded-xl hover:bg-[#111111]/80 hover:backdrop-blur stroke-emerald-500/20 transition-all duration-300 border border-transparent hover:border-emerald-600/30 hover:shadow-[0_10px_30px_rgba(16,185,129,0.05)] cursor-default">
                <div className="flex-shrink-0 w-12 h-12 bg-[#111111] border border-emerald-600/20 group-hover:border-emerald-500/50 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-600/20 transition-all duration-300 shadow-inner group-hover:shadow-emerald-500/20">
                  <span className="text-emerald-500 font-bold text-lg group-hover:animate-pulse">{step.num}</span>
                </div>
                <div className="flex-1 transform transition-transform duration-300 group-hover:translate-x-2">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                    {step.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
