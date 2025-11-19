import React from 'react';
import { X, Check, Star } from 'lucide-react';
import { Button } from '../components/Button';

interface PaywallProps {
  onClose: () => void;
}

export const Paywall: React.FC<PaywallProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4">
       <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden relative animate-slide-up">
          <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full z-10">
            <X size={20} className="text-slate-500" />
          </button>

          <div className="relative h-48 bg-slate-900 flex items-center justify-center overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 to-purple-500/20" />
             <Star size={64} className="text-amber-300 fill-amber-300 drop-shadow-[0_0_15px_rgba(253,230,138,0.6)]" />
          </div>

          <div className="p-8">
            <h2 className="text-2xl font-bold text-center text-slate-900 mb-2">Unlock Wanderlust Pro</h2>
            <p className="text-center text-slate-500 mb-8">Take your travel planning to the next level.</p>

            <div className="space-y-4 mb-8">
                {[
                    'Export Itineraries to Google Maps',
                    'Offline Access to Plans',
                    'Unlimited AI Trip Generation',
                    'Premium City Guides'
                ].map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-rose-100 flex items-center justify-center shrink-0">
                            <Check size={14} className="text-rose-500" strokeWidth={3} />
                        </div>
                        <span className="text-slate-700 font-medium">{feature}</span>
                    </div>
                ))}
            </div>

            <Button fullWidth onClick={onClose} className="mb-3">
                Start Free Trial
            </Button>
            <p className="text-center text-xs text-slate-400">$4.99/month after 7-day trial</p>
          </div>
       </div>
    </div>
  );
};