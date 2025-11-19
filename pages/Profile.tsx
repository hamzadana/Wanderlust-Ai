import React from 'react';
import { Settings, Bookmark, Award } from 'lucide-react';

export const Profile: React.FC = () => {
  return (
    <div className="min-h-screen bg-white pb-24">
       <div className="bg-pastel-sky h-48 relative">
            <div className="absolute -bottom-12 left-6">
                <div className="w-24 h-24 rounded-full border-4 border-white bg-gray-200 overflow-hidden">
                    <img src="https://picsum.photos/seed/avatar/200/200" className="w-full h-full object-cover" alt="Profile" />
                </div>
            </div>
            <button className="absolute top-6 right-6 p-2 bg-white/30 backdrop-blur-md rounded-full">
                <Settings size={20} className="text-slate-700" />
            </button>
       </div>
       
       <div className="pt-16 px-6">
            <h1 className="text-2xl font-bold text-slate-900">Alex Explorer</h1>
            <p className="text-slate-500 text-sm mb-6">Adventure seeker • Food enthusiast</p>
            
            <div className="flex gap-4 mb-8">
                <div className="flex-1 bg-gray-50 rounded-2xl p-4 text-center">
                    <p className="text-2xl font-bold text-slate-900">12</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">Trips</p>
                </div>
                <div className="flex-1 bg-gray-50 rounded-2xl p-4 text-center">
                    <p className="text-2xl font-bold text-slate-900">48</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">Saved</p>
                </div>
                <div className="flex-1 bg-gray-50 rounded-2xl p-4 text-center">
                    <p className="text-2xl font-bold text-slate-900">3</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">Countries</p>
                </div>
            </div>

            <h2 className="font-bold text-lg text-slate-900 mb-4">My Itineraries</h2>
            <div className="space-y-4">
                {[1, 2].map(i => (
                    <div key={i} className="flex gap-4 p-3 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="w-20 h-20 rounded-xl bg-gray-200 overflow-hidden shrink-0">
                            <img src={`https://picsum.photos/seed/trip${i}/200/200`} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 flex flex-col justify-center">
                            <h3 className="font-bold text-slate-900">Summer in Italy</h3>
                            <p className="text-xs text-slate-500 mb-2">Aug 2024 • 7 Days</p>
                            <div className="flex gap-2">
                                <span className="text-[10px] bg-rose-50 text-rose-600 px-2 py-1 rounded-md">Completed</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
       </div>
    </div>
  );
};