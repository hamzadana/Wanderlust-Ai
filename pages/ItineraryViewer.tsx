import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Calendar, MapPin, Clock, ExternalLink } from 'lucide-react';
import { Itinerary } from '../types';
import { Button } from '../components/Button';
import { Paywall } from './Paywall';

interface ViewerProps {
  itinerary: Itinerary | null;
}

export const ItineraryViewer: React.FC<ViewerProps> = ({ itinerary }) => {
  const navigate = useNavigate();
  const [activeDay, setActiveDay] = useState(0);
  const [showPaywall, setShowPaywall] = useState(false);

  if (!itinerary) {
      return <div className="p-8">No itinerary found. <button onClick={() => navigate('/home')}>Go back</button></div>;
  }

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Hero Header */}
      <div className="relative h-72">
        <img 
            src={`https://picsum.photos/seed/${itinerary.city}/800/600`} 
            className="w-full h-full object-cover" 
            alt={itinerary.city} 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-white" />
        <div className="absolute top-0 left-0 right-0 p-6 pt-12 flex justify-between items-start text-white">
            <button onClick={() => navigate('/home')} className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30">
                <ArrowLeft size={24} />
            </button>
            <button className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30">
                <Share2 size={24} />
            </button>
        </div>
        <div className="absolute bottom-4 left-6 right-6">
            <h1 className="text-4xl font-bold text-slate-900 mb-1">{itinerary.city}</h1>
            <p className="text-slate-600 line-clamp-2 text-sm bg-white/80 backdrop-blur-sm p-2 rounded-lg inline-block">
                {itinerary.summary}
            </p>
        </div>
      </div>

      {/* Day Selector */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-6 py-4 overflow-x-auto no-scrollbar">
        <div className="flex gap-3">
            {itinerary.days.map((day, idx) => (
                <button 
                    key={idx}
                    onClick={() => setActiveDay(idx)}
                    className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                        activeDay === idx 
                        ? 'bg-slate-900 text-white shadow-md' 
                        : 'bg-gray-100 text-slate-600 hover:bg-gray-200'
                    }`}
                >
                    Day {day.day}
                </button>
            ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="px-6 py-6">
         <h2 className="text-xl font-bold text-slate-900 mb-6">{itinerary.days[activeDay]?.title}</h2>
         
         <div className="relative border-l-2 border-dashed border-gray-200 ml-3 space-y-8 pb-4">
            {itinerary.days[activeDay]?.activities.map((activity, i) => (
                <div key={i} className="relative pl-8">
                    {/* Timeline Dot */}
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-rose-400" />
                    
                    <div className="bg-white rounded-2xl p-4 shadow-[0_4px_20px_-5px_rgba(0,0,0,0.1)] border border-gray-50 mb-4">
                        <div className="flex items-center gap-2 text-xs font-bold text-rose-500 uppercase tracking-wider mb-2">
                            <Clock size={12} /> {activity.time}
                        </div>
                        <h3 className="font-bold text-lg text-slate-900 mb-1">{activity.title}</h3>
                        <p className="text-slate-500 text-sm mb-3 leading-relaxed">{activity.description}</p>
                        
                        {/* Mock Image for specific activity */}
                        <div className="h-32 w-full rounded-xl overflow-hidden mb-3">
                            <img src={`https://picsum.photos/seed/${activity.imageKeyword}${i}/400/200`} alt={activity.title} className="w-full h-full object-cover" />
                        </div>

                        <div className="flex items-center gap-2 text-xs text-slate-400 bg-gray-50 p-2 rounded-lg">
                            <MapPin size={14} className="shrink-0" />
                            <span className="truncate">{activity.location}</span>
                        </div>
                    </div>
                </div>
            ))}
         </div>

         {/* Maps Grounding References */}
         {itinerary.groundingLinks && itinerary.groundingLinks.length > 0 && (
             <div className="mt-8 bg-gray-50 rounded-2xl p-4">
                <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <MapPin size={16} /> Verified Locations (Google Maps)
                </h3>
                <div className="flex flex-wrap gap-2">
                    {itinerary.groundingLinks.map((link, idx) => (
                        <a key={idx} href={link.uri} target="_blank" rel="noreferrer" className="text-xs bg-white border border-gray-200 px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-gray-50 text-slate-700">
                            {link.title} <ExternalLink size={10} />
                        </a>
                    ))}
                </div>
             </div>
         )}
      </div>

      {/* Upsell Trigger */}
      <div className="px-6 mt-4">
        <div 
            onClick={() => setShowPaywall(true)}
            className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-5 text-white flex items-center justify-between shadow-xl shadow-slate-200 cursor-pointer"
        >
            <div>
                <p className="font-bold">Export to Google Maps</p>
                <p className="text-xs text-slate-400">Sync this itinerary instantly</p>
            </div>
            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                <ArrowLeft size={16} className="rotate-180" />
            </div>
        </div>
      </div>

      {showPaywall && <Paywall onClose={() => setShowPaywall(false)} />}
    </div>
  );
};