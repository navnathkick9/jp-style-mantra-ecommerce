import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  MessageCircle, 
  Mail, 
  Clock, 
  Send, 
  Navigation, 
  CheckCircle2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { StoreInfo } from '../types';

interface ContactSectionProps {
  storeInfo: StoreInfo;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ storeInfo }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    accessoryType: 'Watches',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    // Build prefilled WhatsApp message to seamlessly connect customer to store
    const fullMessage = `Hi J P Style Mantra, my name is ${formData.name}. I am looking for ${formData.accessoryType}. Note: ${formData.message || 'Please share available collection and pricing.'}`;
    const whatsappUrl = `https://wa.me/${storeInfo.whatsapp}?text=${encodeURIComponent(fullMessage)}`;

    setSubmitted(true);
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setSubmitted(false);
      setFormData({ name: '', phone: '', accessoryType: 'Watches', message: '' });
    }, 800);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#08080b] relative scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#18181e] border border-white/10 text-xs text-[#d4af37] font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-serif">
            Let's Find Your Perfect Style
          </h2>
          <p className="mt-2 text-sm sm:text-base text-zinc-400">
            Have questions about product availability or want to reserve a piece? Reach out directly to our Dehu Road showroom.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
          
          {/* Left Column: Direct Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Contact Cards */}
            <div className="space-y-3">
              {/* Address */}
              <div className="p-4 rounded-2xl bg-[#121216] border border-white/10 flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#d4af37]/10 text-[#d4af37] shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Store Location</h4>
                  <p className="text-sm font-semibold text-white mt-0.5">{storeInfo.address}</p>
                  <p className="text-xs text-zinc-400">{storeInfo.area}, {storeInfo.city}, {storeInfo.state} - {storeInfo.pincode}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="p-4 rounded-2xl bg-[#121216] border border-white/10 flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Phone Support</h4>
                  <a href={`tel:${storeInfo.phone}`} className="text-sm font-semibold text-white hover:text-[#d4af37] transition-colors mt-0.5 block">
                    {storeInfo.phone}
                  </a>
                  <p className="text-xs text-zinc-400">Direct store desk calling</p>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="p-4 rounded-2xl bg-[#121216] border border-white/10 flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0 mt-0.5">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">WhatsApp Business</h4>
                  <a 
                    href={`https://wa.me/${storeInfo.whatsapp}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-emerald-400 hover:underline mt-0.5 block"
                  >
                    +91 {storeInfo.whatsapp.slice(-10)}
                  </a>
                  <p className="text-xs text-zinc-400">Instant photos, price quotes & store updates</p>
                </div>
              </div>

              {/* Email */}
              <div className="p-4 rounded-2xl bg-[#121216] border border-white/10 flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Email Enquiries</h4>
                  <a href={`mailto:${storeInfo.email}`} className="text-sm font-semibold text-white hover:underline mt-0.5 block">
                    {storeInfo.email}
                  </a>
                  <p className="text-xs text-zinc-400">For business proposals & customer queries</p>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons Row */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={`https://wa.me/${storeInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[130px] flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={`tel:${storeInfo.phone}`}
                className="flex-1 min-w-[130px] flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs transition-colors border border-white/10"
              >
                <Phone className="w-4 h-4 text-[#d4af37]" />
                <span>Call Store</span>
              </a>

              <a
                href={storeInfo.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[130px] flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-black font-bold text-xs transition-colors shadow-sm"
              >
                <Navigation className="w-4 h-4" />
                <span>Directions</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive WhatsApp & Store Message Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#121216] border border-white/10 shadow-2xl relative">
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white font-serif">
                  Send A Direct Store Enquiry
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Fill out this quick form to immediately connect with our Dehu Road team on WhatsApp.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-3 animate-in fade-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white">Opening WhatsApp Chat...</h4>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                    Transferring your message directly to J P Style Mantra's store desk.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-300">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-300">Contact Number</label>
                      <input
                        type="tel"
                        placeholder="e.g. 98220 00000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Looking For</label>
                    <select
                      value={formData.accessoryType}
                      onChange={(e) => setFormData({ ...formData, accessoryType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-xs text-white focus:outline-none focus:border-[#d4af37]"
                    >
                      <option value="Men's Watches">Men's Watches (Stainless Steel, Chronograph, Leather)</option>
                      <option value="Women's Watches">Women's Watches (Mesh, Petite, Jewelry)</option>
                      <option value="Men's Polarized Sunglasses">Men's Polarized Sunglasses (Square, Aviator)</option>
                      <option value="Women's Sunglasses">Women's Sunglasses (Cat-Eye, Hexagonal)</option>
                      <option value="Store Visit & Trial">Planning a Store Visit to Dehu Road</option>
                      <option value="Other Accessory Query">Other Accessory Query</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Your Message / Questions</label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Is the Classic Black Chronograph watch currently available in stock? What are today's store hours?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-emerald-600/20 active:scale-[0.99]"
                  >
                    <MessageCircle className="w-4 h-4 fill-white/20" />
                    <span>Send Message Directly On WhatsApp</span>
                  </button>

                  <p className="text-[11px] text-center text-zinc-500">
                    🔒 Zero spam guarantee. Your enquiry opens directly in your official WhatsApp app.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
