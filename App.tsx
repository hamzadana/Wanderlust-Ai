import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Onboarding } from './pages/Onboarding';
import { Home } from './pages/Home';
import { CitySearch } from './pages/CitySearch';
import { ItineraryBuilder } from './pages/ItineraryBuilder';
import { ItineraryViewer } from './pages/ItineraryViewer';
import { UGCFeed } from './pages/UGCFeed';
import { Profile } from './pages/Profile';
import { BottomNav } from './components/BottomNav';
import { UserPreferences, Itinerary } from './types';

const App: React.FC = () => {
  const [userPrefs, setUserPrefs] = useState<UserPreferences>({
    travelStyle: '',
    budget: 'Moderate',
    duration: 3,
    companions: 'Solo'
  });

  const [currentItinerary, setCurrentItinerary] = useState<Itinerary | null>(null);

  return (
    <HashRouter>
      <div className="font-sans text-slate-900 antialiased max-w-md mx-auto bg-white min-h-screen shadow-2xl relative overflow-hidden">
        <Routes>
          <Route path="/" element={<Onboarding setPreferences={setUserPrefs} />} />
          <Route 
            path="/home" 
            element={userPrefs.travelStyle ? <Home userPrefs={userPrefs} /> : <Navigate to="/" />} 
          />
          <Route path="/search" element={<CitySearch />} />
          <Route 
            path="/builder" 
            element={<ItineraryBuilder userPrefs={userPrefs} setItinerary={setCurrentItinerary} />} 
          />
          <Route 
            path="/itinerary" 
            element={<ItineraryViewer itinerary={currentItinerary} />} 
          />
          <Route path="/ugc" element={<UGCFeed />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        <BottomNav />
      </div>
    </HashRouter>
  );
};

export default App;