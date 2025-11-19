import React, { useEffect, useState, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { generateItinerary } from '../services/geminiService';
import { UserPreferences, Itinerary } from '../types';
import { Loader2, CheckCircle2 } from 'lucide-react';

interface BuilderProps {
  userPrefs: UserPreferences;
  setItinerary: (itinerary: Itinerary) => void;
}

export const ItineraryBuilder: React.FC<BuilderProps> = ({ userPrefs, setItinerary }) => {
  const [searchParams] = useSearchParams();
  const city = searchParams.get('city') || 'Paris';
  const navigate = useNavigate();
  const [status, setStatus] = useState('Initializing AI...');
  const [error, setError] = useState('');
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const build = async () => {
      try {
        setStatus(`Searching for top spots in ${city}...`);
        // Artificial delay for UX to read messages
        await new Promise(r => setTimeout(r, 1500));
        
        setStatus('Checking opening hours & map data...');
        
        const result = await generateItinerary(city, userPrefs);
        
        setStatus('Finalizing your personal plan...');
        await new Promise(r => setTimeout(r, 1000));
        
        setItinerary(result);
        navigate('/itinerary');
      } catch (err) {
        setError('Something went wrong. Please try again.');
      }
    };
    
    build();
  }, [city, userPrefs, navigate, setItinerary]);

  if (error) {
      return (
          <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
              <p className="text-red-500 mb-4">{error}</p>
              <button onClick={() => navigate('/home')} className="text-slate-900 underline">Return Home</button>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-pastel-mint flex flex-col items-center justify-center p-8 relative overflow-hidden">
      <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-xl shadow-teal-500/20 mb-8 animate-bounce">
        <Loader2 size={40} className="text-teal-500 animate-spin" />
      </div>
      
      <h2 className="text-2xl font-bold text-slate-900 mb-2 text-center">Crafting your trip to {city}</h2>
      <p className="text-slate-500 text-center mb-8 max-w-xs">{status}</p>

      <div className="w-full max-w-xs space-y-3">
        <div className="flex items-center gap-3 text-slate-700 opacity-50 transition-opacity duration-500" style={{ opacity: 1 }}>
            <CheckCircle2 size={20} className="text-teal-500" />
            <span>Analyzing {userPrefs.travelStyle} preferences</span>
        </div>
        <div className={`flex items-center gap-3 text-slate-700 transition-opacity duration-500 ${status.includes('Searching') || status.includes('Checking') || status.includes('Finalizing') ? 'opacity-100' : 'opacity-30'}`}>
            <CheckCircle2 size={20} className="text-teal-500" />
            <span>Grounding with Google Maps</span>
        </div>
        <div className={`flex items-center gap-3 text-slate-700 transition-opacity duration-500 ${status.includes('Finalizing') ? 'opacity-100' : 'opacity-30'}`}>
            <CheckCircle2 size={20} className="text-teal-500" />
            <span>Building day-by-day timeline</span>
        </div>
      </div>
    </div>
  );
};