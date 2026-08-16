import React, { useState } from 'react';
import { MessageCircle, X, Sparkles } from 'lucide-react';
import { StoreInfo } from '../types';
import { getGeneralWhatsAppUrl } from '../utils/helpers';

interface FloatingWhatsAppProps {
  storeInfo: StoreInfo;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ storeInfo }) => {
  const [showTooltip, setShowTooltip] = useState(true);

  const handleOpenWhatsApp = () => {
    const url = getGeneralWhatsAppUrl(storeInfo.whatsapp);
    window.open(url, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 group">
      
      {/* Floating Mini Prompt Tooltip */}
      {showTooltip && (
        <div className="relative bg-[#14141a] text-white px-4 py-2.5 rounded-2xl border border-emerald-500/40 shadow-2xl flex items-center gap-3 text-xs max-w-[260px] animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></div>
          <div>
            <p className="font-semibold text-emerald-300">J P Style Mantra</p>
            <p className="text-[11px] text-zinc-300">Ask for live photos or store directions</p>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="text-zinc-500 hover:text-white p-0.5"
            aria-label="Dismiss tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          {/* Triangle pointing to button */}
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-[#14141a] border-r border-b border-emerald-500/40 transform rotate-45"></div>
        </div>
      )}

      {/* Main Floating Button */}
      <button
        onClick={handleOpenWhatsApp}
        className="flex items-center gap-2.5 pl-4 pr-5 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-white/20"
        title="Chat with J P Style Mantra on WhatsApp"
        id="floating-whatsapp-btn"
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5 fill-white" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full animate-ping"></span>
        </div>
        <span className="tracking-wide">Chat on WhatsApp</span>
      </button>

    </div>
  );
};
