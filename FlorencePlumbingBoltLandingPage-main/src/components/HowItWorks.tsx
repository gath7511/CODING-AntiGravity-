import { FadeIn } from './FadeIn';

export function HowItWorks() {
  const steps = [
    {
      num: 1,
      title: "Understand Your Problem",
      desc: "We listen to your plumbing concerns.",
    },
    {
      num: 2,
      title: "Identify the Issue",
      desc: "We diagnose the cause of your issue.",
    },
    {
      num: 3,
      title: "Suggest Solutions",
      desc: "We suggest practical, transparent repair options.",
    },
    {
      num: 4,
      title: "Collaborate Together",
      desc: "We perform the repair at your convenience.",
    }
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden bg-[#0F172A]">
      {/* Dynamic Background */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] rounded-full bg-emerald-900/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-[600px] h-[600px] rounded-full bg-cyan-900/10 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <FadeIn>
          <div className="text-center group mb-16 relative">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight inline-block relative overflow-hidden pb-2 mb-2">
              How It Works
              <span className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-emerald-400 to-cyan-400 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700 ease-out" />
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mt-4 transition-colors group-hover:text-gray-300">
              Straightforward process from problem to solution.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <FadeIn key={idx} delay={idx * 150}>
              <div className="relative group perspective-1000 h-full">
                <div className="bg-[#111111]/80 backdrop-blur-md border border-gray-800 rounded-2xl p-8 h-full shadow-lg transition-all duration-500 ease-out group-hover:-translate-y-3 group-hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.3)] group-hover:border-emerald-600/30">
                  <div className="w-14 h-14 bg-emerald-600/10 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:bg-emerald-600/20 shadow-inner group-hover:shadow-emerald-500/20">
                    <span className="text-2xl font-bold text-emerald-500">{step.num}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-emerald-400 transition-colors pointer-events-none">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed pointer-events-none">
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
