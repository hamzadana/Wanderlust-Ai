export interface UserPreferences {
  travelStyle: string; // 'Relaxed', 'Adventure', 'Foodie', 'Culture'
  budget: string; // 'Budget', 'Moderate', 'Luxury'
  duration: number;
  companions: string; // 'Solo', 'Couple', 'Family', 'Friends'
}

export interface Activity {
  time: string;
  title: string;
  description: string;
  location: string;
  imageKeyword: string; // For finding a placeholder
}

export interface DayPlan {
  day: number;
  title: string;
  activities: Activity[];
}

export interface Itinerary {
  city: string;
  summary: string;
  days: DayPlan[];
  groundingLinks?: { title: string; uri: string; type: 'map' | 'search' }[];
}

export interface Post {
  id: string;
  user: string;
  userAvatar: string;
  image: string;
  location: string;
  caption: string;
  likes: number;
}

export interface City {
  name: string;
  country: string;
  image: string;
  description: string;
}
