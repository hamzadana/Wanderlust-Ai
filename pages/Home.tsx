import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles, MapPin } from 'lucide-react';
import { City, UserPreferences } from '../types';

const featuredCities: City[] = [
  { name: 'Kyoto', country: 'Japan', image: 'https://picsum.photos/seed/kyoto/400/500', description: 'Ancient temples & gardens' },
  { name: 'Paris', country: 'France', image: 'https://picsum.photos/seed/paris/400/500', description: 'City of lights & romance' },
  { name: 'Reykjavik', country: 'Iceland', image: 'https://picsum.photos/seed/iceland/400/500', description: 'Nature & northern lights' },
  { name: 'Lisbon', country: 'Portugal', image: 'https://picsum.photos/seed/lisbon/400/500', description: 'Coastal hills & tiles' },
];

export const Home: React.FC<{ userPrefs: UserPreferences }> = ({ userPrefs }) => {
  const navigate = useNavigate();

  return (
    <div className="pb-24 bg-pastel-blue min-h-screen">
      {/* Header */}
      <div className="pt-12 px-6 mb-6">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-slate-500 text-sm font-medium mb-1">Welcome back,</p>
                <h1 className="text-2xl font-bold text-slate-900">Ready for your <br/> next <span className="text-rose-500">{userPrefs.travelStyle.toLowerCase()}</span> trip?</h1>
            </div>
            <div className="w-10 h-10 rounded-full bg-white border-2 border-white shadow-sm overflow-hidden">
                <img src="https://picsum.photos/seed/avatar/100/100" alt="User" />
            </div>
        </div>
      </div>

      {/* Search Trigger */}
      <div className="px-6 mb-8">
        <div 
            onClick={() => navigate('/search')}
            className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3 text-slate-400 cursor-pointer hover:shadow-md transition-shadow"
        >
            <Search size={20} />
            <span>Where do you want to go?</span>
        </div>
      </div>

      {/* Recommended Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between px-6 mb-4">
            <h2 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                <Sparkles size={18} className="text-amber-400" fill="currentColor" />
                Curated for you
            </h2>
            <span className="text-sm text-slate-500">See all</span>
        </div>
        
        <div className="overflow-x-auto flex gap-4 px-6 pb-4 no-scrollbar">
            {featuredCities.map((city) => (
                <div 
                    key={city.name}
                    onClick={() => navigate(`/builder?city=${city.name}`)}
                    className="min-w-[240px] h-[320px] rounded-3xl overflow-hidden relative group cursor-pointer shadow-lg shadow-slate-200/50"
                >
                    <img src={city.image} alt={city.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 p-5 text-white">
                        <p className="text-xs font-medium opacity-90 uppercase tracking-wider mb-1">{city.country}</p>
                        <h3 className="text-2xl font-bold mb-1">{city.name}</h3>
                        <p className="text-sm opacity-80 line-clamp-1">{city.description}</p>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Recent Saved */}
      <div className="px-6">
        <h2 className="font-bold text-lg text-slate-900 mb-4">Saved Places</h2>
        <div className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm mb-3">
             <div className="w-16 h-16 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                <img src="https://picsum.photos/seed/tokyo/100/100" className="w-full h-full object-cover" />
             </div>
             <div className="flex-1">
                <h4 className="font-bold text-slate-900">Tokyo Highlights</h4>
                <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                    <MapPin size={12} /> <span>12 Locations</span> • <span>4 Days</span>
                </div>
             </div>
             <button className="px-4 py-2 bg-pastel-rose text-rose-600 rounded-lg text-sm font-medium">View</button>
        </div>
      </div>
    </div>
  );
};