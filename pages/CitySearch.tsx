import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, MapPin } from 'lucide-react';

export const CitySearch: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const suggestions = [
    'London, UK', 'Barcelona, Spain', 'New York, USA', 'Bangkok, Thailand', 'Rome, Italy'
  ].filter(s => s.toLowerCase().includes(query.toLowerCase()));

  const handleSelect = (cityStr: string) => {
      const city = cityStr.split(',')[0];
      navigate(`/builder?city=${city}`);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="p-6 pt-8 flex items-center gap-4 border-b border-gray-50 sticky top-0 bg-white z-10">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-50 rounded-full">
            <ArrowLeft size={24} className="text-slate-900" />
        </button>
        <div className="flex-1 bg-gray-100 rounded-xl flex items-center px-4 py-3">
            <Search size={20} className="text-gray-400 mr-3" />
            <input 
                autoFocus
                type="text" 
                placeholder="Search for a city..." 
                className="bg-transparent w-full outline-none text-slate-900 placeholder:text-gray-400"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Popular Destinations</h3>
        <div className="space-y-2">
            {suggestions.map((city) => (
                <button 
                    key={city} 
                    onClick={() => handleSelect(city)}
                    className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 rounded-2xl transition-colors text-left group"
                >
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-rose-100 group-hover:text-rose-500 transition-colors">
                        <MapPin size={20} />
                    </div>
                    <span className="font-medium text-slate-900 text-lg">{city}</span>
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};