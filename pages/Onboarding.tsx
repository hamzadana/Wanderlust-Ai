import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Coffee, Compass, Camera, Utensils } from 'lucide-react';
import { Button } from '../components/Button';
import { UserPreferences } from '../types';

interface OnboardingProps {
  setPreferences: (prefs: UserPreferences) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ setPreferences }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  
  const [prefs, setPrefsState] = useState<UserPreferences>({
    travelStyle: '',
    budget: 'Moderate',
    duration: 3,
    companions: 'Solo'
  });

  const styles = [
    { id: 'Relaxed', icon: Coffee, label: 'Relaxed', desc: 'Chill vibes & leisure' },
    { id: 'Adventure', icon: Compass, label: 'Adventure', desc: 'Active & outdoors' },
    { id: 'Culture', icon: Camera, label: 'Culture', desc: 'History & art' },
    { id: 'Foodie', icon: Utensils, label: 'Foodie', desc: 'Culinary journey' },
  ];

  const handleFinish = () => {
    setPreferences(prefs);
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-pastel-pink flex flex-col justify-between p-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-pastel-rose rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-pastel-sky rounded-full blur-3xl opacity-50" />

      <div className="relative z-10 pt-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Let's plan your <br/><span className="text-rose-500">dream trip.</span></h1>
        <p className="text-slate-500">Tell us your style to get started.</p>
        
        <div className="mt-8 flex gap-2 mb-8">
            {[1, 2, 3].map(i => (
                <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${step >= i ? 'w-8 bg-rose-500' : 'w-2 bg-gray-200'}`} />
            ))}
        </div>

        {step === 1 && (
          <div className="grid grid-cols-2 gap-4">
            {styles.map((style) => (
              <button
                key={style.id}
                onClick={() => setPrefsState({ ...prefs, travelStyle: style.id })}
                className={`p-4 rounded-3xl border-2 text-left transition-all duration-200 ${
                  prefs.travelStyle === style.id 
                    ? 'border-rose-500 bg-white shadow-lg scale-[1.02]' 
                    : 'border-transparent bg-white/50 hover:bg-white'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${prefs.travelStyle === style.id ? 'bg-rose-100 text-rose-500' : 'bg-gray-100 text-gray-500'}`}>
                  <style.icon size={20} />
                </div>
                <h3 className="font-semibold text-slate-900">{style.label}</h3>
                <p className="text-xs text-slate-500 mt-1">{style.desc}</p>
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">Budget Level</label>
                <div className="flex gap-3">
                    {['Budget', 'Moderate', 'Luxury'].map(b => (
                        <button key={b} onClick={() => setPrefsState({...prefs, budget: b})}
                            className={`flex-1 py-3 rounded-xl text-sm font-medium transition-colors ${prefs.budget === b ? 'bg-slate-900 text-white' : 'bg-white text-slate-600'}`}>
                            {b}
                        </button>
                    ))}
                </div>
             </div>
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-3">Duration: {prefs.duration} Days</label>
                <input 
                    type="range" min="1" max="14" value={prefs.duration}
                    onChange={(e) => setPrefsState({...prefs, duration: parseInt(e.target.value)})}
                    className="w-full accent-rose-500 h-2 bg-white rounded-lg appearance-none cursor-pointer"
                />
             </div>
          </div>
        )}

        {step === 3 && (
            <div className="space-y-4">
                 <label className="block text-sm font-medium text-slate-700 mb-3">Who are you traveling with?</label>
                 {['Solo', 'Couple', 'Friends', 'Family'].map(c => (
                    <button key={c} onClick={() => setPrefsState({...prefs, companions: c})}
                        className={`w-full p-4 rounded-2xl border-2 text-left transition-all ${prefs.companions === c ? 'border-rose-500 bg-white' : 'border-transparent bg-white/60'}`}>
                        <span className="font-medium text-slate-900">{c}</span>
                    </button>
                 ))}
            </div>
        )}
      </div>

      <div className="relative z-10 pb-6">
        <Button 
            fullWidth 
            onClick={() => step < 3 ? setStep(step + 1) : handleFinish()}
            disabled={step === 1 && !prefs.travelStyle}
        >
          {step === 3 ? 'Start Exploring' : 'Next Step'} <ArrowRight size={18} />
        </Button>
      </div>
    </div>
  );
};