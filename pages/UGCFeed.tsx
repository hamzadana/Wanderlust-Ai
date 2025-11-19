import React from 'react';
import { Heart, MessageCircle, MapPin } from 'lucide-react';

const posts = [
  { id: 1, user: 'Sarah Travels', avatar: 'https://picsum.photos/seed/u1/50', image: 'https://picsum.photos/seed/p1/600/600', caption: 'Hidden gem in Kyoto! 🌸 #Japan #Travel', likes: 124, location: 'Kyoto, Japan' },
  { id: 2, user: 'Mike Adventurer', avatar: 'https://picsum.photos/seed/u2/50', image: 'https://picsum.photos/seed/p2/600/800', caption: 'Best coffee I have ever had. ☕️', likes: 89, location: 'Rome, Italy' },
  { id: 3, user: 'Nomad Life', avatar: 'https://picsum.photos/seed/u3/50', image: 'https://picsum.photos/seed/p3/600/600', caption: 'Sunset views from the rooftop.', likes: 230, location: 'Lisbon, Portugal' },
];

export const UGCFeed: React.FC = () => {
  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
        <div className="pt-12 px-6 pb-4 bg-white sticky top-0 z-10 border-b border-gray-100">
            <h1 className="text-xl font-bold text-slate-900">Community</h1>
        </div>
        
        <div className="p-4 space-y-6">
            {posts.map(post => (
                <div key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-sm">
                    <div className="p-4 flex items-center gap-3">
                        <img src={post.avatar} className="w-10 h-10 rounded-full bg-gray-200" alt={post.user} />
                        <div>
                            <p className="font-bold text-sm text-slate-900">{post.user}</p>
                            <p className="text-xs text-slate-500 flex items-center gap-1"><MapPin size={10} /> {post.location}</p>
                        </div>
                    </div>
                    <img src={post.image} className="w-full aspect-[4/5] object-cover bg-gray-100" alt="Post" />
                    <div className="p-4">
                        <div className="flex items-center gap-4 mb-3">
                            <button className="flex items-center gap-1 text-rose-500"><Heart size={24} fill="currentColor" /> <span className="text-sm font-bold">{post.likes}</span></button>
                            <button className="text-slate-400"><MessageCircle size={24} /></button>
                        </div>
                        <p className="text-slate-800 text-sm"><span className="font-bold mr-2">{post.user}</span>{post.caption}</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
};