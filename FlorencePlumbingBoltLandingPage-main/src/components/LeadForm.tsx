import { useState } from 'react';
import { CheckCircle, Loader2 } from 'lucide-react';
import { FadeIn } from './FadeIn';

export function LeadForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      }, 5000);
    }, 1500); // simulate network request for skeleton loading effect
  };

  const getValidationIcon = (value: string, type: 'email' | 'text' | 'tel' = 'text') => {
    if (!value) return null;
    let isValid = value.length > 2;
    if (type === 'email') isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (type === 'tel') isValid = value.replace(/\D/g, '').length >= 10;
    
    if (isValid) {
      return (
        <span className="absolute right-3 top-[50%] -translate-y-[50%] text-emerald-500 animate-[fade-in-up_0.3s_ease-out]">
          <CheckCircle className="w-5 h-5" />
        </span>
      );
    }
    return null;
  };

  return (
    <section id="quote-form" className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#111111] to-[#0a0a0a] pointer-events-none" />
      <div className="max-w-2xl mx-auto relative z-10">
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight relative inline-block group pb-2">
              Get Your Free Repair Quote
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-emerald-500 scale-x-50 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
            </h2>
            <p className="text-xl text-gray-400 leading-relaxed transition-opacity duration-300">
              Honest advice from local plumbing professionals.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="relative transform-gpu transition-all duration-500">
            {/* Glassmorphism Container with Animated Glow */}
            <div className={`
              bg-[#111111]/60 backdrop-blur-xl border border-gray-800/80 rounded-2xl p-8 
              shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] relative overflow-hidden
              transition-all duration-500 
              ${status === 'success' ? 'border-emerald-500/50 shadow-[0_0_40px_rgba(16,185,129,0.2)]' : ''}
              ${status === 'loading' ? 'animate-pulse' : ''}
            `}>
              
              {/* Form State Conditional Rendering with Slide Transitions */}
              <div className="relative">
                {status === 'success' ? (
                  <div className="text-center py-12 animate-[fade-in-up_0.5s_ease-out]">
                    <div className="w-20 h-20 bg-emerald-600/20 rounded-full flex items-center justify-center mx-auto mb-6 scale-0 animate-[scale-in_0.5s_ease-out_forwards_0.2s]">
                      <CheckCircle className="w-10 h-10 text-emerald-500" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-white">Thank you!</h3>
                    <p className="text-gray-300 text-lg">
                      Contacting you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form 
                    onSubmit={handleSubmit} 
                    className={`space-y-6 transition-opacity duration-300 ${status === 'loading' ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}
                  >
                    {[
                      { label: 'Full Name', key: 'name', type: 'text', placeholder: 'John Smith' },
                      { label: 'Email Address', key: 'email', type: 'email', placeholder: 'john@example.com' },
                      { label: 'Phone Number', key: 'phone', type: 'tel', placeholder: '(256) 555-0123' },
                    ].map((field) => (
                      <div key={field.key} className="relative group">
                        <label className="block text-sm font-medium mb-2 text-gray-300 group-focus-within:text-emerald-400 transition-colors">
                          {field.label}
                        </label>
                        <div className="relative">
                           <input
                            type={field.type}
                            required
                            value={formData[field.key as keyof typeof formData]}
                            onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                            className="w-full px-4 py-3 bg-[#0a0a0a]/50 backdrop-blur-sm border border-gray-700/80 rounded-lg focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all hover:bg-[#0a0a0a]/80"
                            placeholder={field.placeholder}
                          />
                          {getValidationIcon(formData[field.key as keyof typeof formData], field.type as 'email' | 'text' | 'tel')}
                        </div>
                      </div>
                    ))}

                    <div className="group">
                      <label className="block text-sm font-medium mb-2 text-gray-300 group-focus-within:text-emerald-400 transition-colors">
                        Type of Service Needed
                      </label>
                      <select
                        required
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0a0a0a]/50 backdrop-blur-sm border border-gray-700/80 rounded-lg focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all hover:bg-[#0a0a0a]/80 appearance-none"
                      >
                        <option value="" disabled>Select a service</option>
                        <option value="drain-cleaning">Drain Cleaning</option>
                        <option value="plumbing-repair">Plumbing Repair</option>
                        <option value="sewer-line">Sewer Line Repair</option>
                        <option value="emergency">Emergency Plumbing</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="group">
                      <label className="block text-sm font-medium mb-2 text-gray-300 group-focus-within:text-emerald-400 transition-colors">
                        Brief Description of Your Issue
                      </label>
                      <textarea
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows={4}
                        className="w-full px-4 py-3 bg-[#0a0a0a]/50 backdrop-blur-sm border border-gray-700/80 rounded-lg focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all hover:bg-[#0a0a0a]/80 resize-none"
                        placeholder="Tell us what's happening with your plumbing..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="relative w-full overflow-hidden px-8 py-4 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 rounded-lg text-lg font-bold transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] group/btn disabled:opacity-80"
                    >
                      <div className="absolute inset-0 w-full h-full -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover/btn:animate-[shimmer_1.5s_infinite]" />
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        {status === 'loading' ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Sending...
                          </>
                        ) : 'Get My Free Quote'}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
