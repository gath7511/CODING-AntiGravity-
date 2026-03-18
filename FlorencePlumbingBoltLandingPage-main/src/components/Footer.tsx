import { Phone, Mail } from 'lucide-react';
import { FadeIn } from './FadeIn';

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-gray-800 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <FadeIn delay={100}>
            <div>
              <h3 className="font-bold text-lg mb-4 text-emerald-400">Florence Plumbing</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                Professional residential plumbing services in Florence.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div>
              <h3 className="font-bold text-lg mb-4 text-white">Contact</h3>
              <div className="space-y-3 text-sm text-gray-400">
                <a href="tel:2565551234" className="flex items-center gap-3 hover:text-emerald-400 transition-colors group p-2 rounded-lg hover:bg-emerald-900/10 -ml-2 inline-flex w-auto">
                  <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-emerald-600/20 group-hover:scale-110 transition-all">
                     <Phone className="w-4 h-4 text-gray-300 group-hover:text-emerald-400" />
                  </div>
                  <span>(256) 555-FLOW</span>
                </a>
                <a href="mailto:service@florenceplumbing.com" className="flex items-center gap-3 hover:text-emerald-400 transition-colors group p-2 rounded-lg hover:bg-emerald-900/10 -ml-2 inline-flex w-auto">
                  <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-emerald-600/20 group-hover:scale-110 transition-all">
                     <Mail className="w-4 h-4 text-gray-300 group-hover:text-emerald-400" />
                  </div>
                  <span>service@florenceplumbing.com</span>
                </a>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={300}>
            <div>
              <h3 className="font-bold text-lg mb-4 text-white">Service Areas</h3>
              <ul className="text-sm text-gray-400 space-y-2">
                {['Florence, AL', 'Sheffield, AL', 'Muscle Shoals, AL', 'Tuscumbia, AL'].map((area, idx) => (
                  <li key={idx} className="flex items-center gap-2 hover:text-emerald-400 transition-colors group cursor-default">
                     <span className="w-1.5 h-1.5 rounded-full bg-gray-700 group-hover:bg-emerald-500 group-hover:scale-150 transition-all" />
                     <span className="group-hover:translate-x-1 transition-transform">{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={500}>
          <div className="pt-8 border-t border-gray-800/50 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 gap-4">
            <p>© {new Date().getFullYear()} Florence Plumbing Services. All rights reserved.</p>
            <div className="flex gap-4">
               <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
               <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
