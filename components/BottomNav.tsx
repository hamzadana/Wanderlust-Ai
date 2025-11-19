import React from 'react';
import { Home, Map, User, PlusCircle, Compass } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const BottomNav: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  // Don't show on onboarding or builder loading
  if (location.pathname === '/' || location.pathname === '/builder') return null;

  const navItems = [
    { path: '/home', icon: Home, label: 'Home' },
    { path: '/search', icon: Compass, label: 'Explore' },
    { path: '/ugc', icon: PlusCircle, label: 'Feed' }, // In a real app this might be a Create modal
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-100 pb-6 pt-4 px-6 flex justify-between items-center z-40">
      {navItems.map((item) => (
        <Link key={item.path} to={item.path} className="flex flex-col items-center gap-1">
          <item.icon 
            size={24} 
            className={`transition-colors ${isActive(item.path) ? 'text-rose-500 fill-rose-500/10' : 'text-gray-400'}`} 
            strokeWidth={isActive(item.path) ? 2.5 : 2}
          />
          {isActive(item.path) && <span className="w-1 h-1 rounded-full bg-rose-500 mt-1" />}
        </Link>
      ))}
    </div>
  );
};