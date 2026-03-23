// Utrecht, Netherlands map center
export const UTRECHT_LOCATION = {
  latitude: 52.0907,
  longitude: 5.1214,
  latitudeDelta: 0.03,
  longitudeDelta: 0.03,
};

// Category keys used for filtering — must match CATEGORIES in home screen
export type CategoryKey =
  | 'pizza'
  | 'sushi'
  | 'burgers'
  | 'mexican'
  | 'noodles'
  | 'healthy';

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  address: string;
  distance: string;
  rating: string;
  reviews: string;
  time: string;
  offer?: string;
  image: string;
  latitude: number;
  longitude: number;
  mapsUrl: string;
  categories: CategoryKey[];
}

export const UTRECHT_RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Gys Utrecht',
    cuisine: 'Burgers & Fries',
    address: 'Oudegracht 81, Utrecht',
    distance: '0.3 km',
    rating: '4.7',
    reviews: '3.2k',
    time: '15-25 min',
    offer: '20% OFF',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600',
    latitude: 52.0920,
    longitude: 5.1190,
    mapsUrl: 'https://maps.google.com/?q=Oudegracht+81,+Utrecht',
    categories: ['burgers'],
  },
  {
    id: '2',
    name: 'Restaurant Lokaal',
    cuisine: 'Dutch · Healthy',
    address: 'Springweg 64, Utrecht',
    distance: '0.6 km',
    rating: '4.8',
    reviews: '1.8k',
    time: '20-30 min',
    offer: 'Free Delivery',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600',
    latitude: 52.0895,
    longitude: 5.1225,
    mapsUrl: 'https://maps.google.com/?q=Springweg+64,+Utrecht',
    categories: ['healthy'],
  },
  {
    id: '3',
    name: 'Sushi Yama',
    cuisine: 'Japanese · Sushi',
    address: 'Lange Viestraat 32, Utrecht',
    distance: '0.8 km',
    rating: '4.6',
    reviews: '2.1k',
    time: '25-35 min',
    offer: '15% OFF',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=600',
    latitude: 52.0880,
    longitude: 5.1200,
    mapsUrl: 'https://maps.google.com/?q=Lange+Viestraat+32,+Utrecht',
    categories: ['sushi'],
  },
  {
    id: '4',
    name: 'Tanoshii Ramen',
    cuisine: 'Japanese · Ramen',
    address: 'Nobelstraat 6, Utrecht',
    distance: '1.1 km',
    rating: '4.9',
    reviews: '4.5k',
    time: '20-30 min',
    offer: '25% OFF',
    image: 'https://images.unsplash.com/photo-1556040220-4096d522378d?auto=format&fit=crop&q=80&w=600',
    latitude: 52.0860,
    longitude: 5.1175,
    mapsUrl: 'https://maps.google.com/?q=Nobelstraat+6,+Utrecht',
    categories: ['noodles', 'sushi'],
  },
  {
    id: '5',
    name: 'De Pizzabakkers',
    cuisine: 'Italian · Pizza',
    address: 'Mariaplaats 14, Utrecht',
    distance: '1.3 km',
    rating: '4.5',
    reviews: '5.1k',
    time: '20-35 min',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=600',
    latitude: 52.0905,
    longitude: 5.1245,
    mapsUrl: 'https://maps.google.com/?q=Mariaplaats+14,+Utrecht',
    categories: ['pizza'],
  },
  {
    id: '6',
    name: "Gallo d'Oro",
    cuisine: 'Italian · Pizza · Pasta',
    address: 'Zadelstraat 7, Utrecht',
    distance: '0.9 km',
    rating: '4.7',
    reviews: '2.8k',
    time: '25-40 min',
    offer: '10% OFF',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600',
    latitude: 52.0912,
    longitude: 5.1218,
    mapsUrl: 'https://maps.google.com/?q=Zadelstraat+7,+Utrecht',
    categories: ['pizza'],
  },
  {
    id: '7',
    name: 'Taco Shop Utrecht',
    cuisine: 'Mexican · Tacos',
    address: 'Voorstraat 55, Utrecht',
    distance: '1.4 km',
    rating: '4.4',
    reviews: '1.2k',
    time: '15-20 min',
    offer: 'Free Delivery',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=600',
    latitude: 52.0870,
    longitude: 5.1190,
    mapsUrl: 'https://maps.google.com/?q=Voorstraat+55,+Utrecht',
    categories: ['mexican'],
  },
  {
    id: '8',
    name: 'Green Kitchen',
    cuisine: 'Vegan · Healthy',
    address: 'Biltstraat 102, Utrecht',
    distance: '1.7 km',
    rating: '4.6',
    reviews: '980',
    time: '20-30 min',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=600',
    latitude: 52.0940,
    longitude: 5.1300,
    mapsUrl: 'https://maps.google.com/?q=Biltstraat+102,+Utrecht',
    categories: ['healthy'],
  },
  {
    id: '9',
    name: 'Wok to Walk',
    cuisine: 'Asian · Noodles',
    address: 'Oudegracht 232, Utrecht',
    distance: '0.5 km',
    rating: '4.3',
    reviews: '6.7k',
    time: '10-15 min',
    offer: '30% OFF',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=600',
    latitude: 52.0902,
    longitude: 5.1196,
    mapsUrl: 'https://maps.google.com/?q=Oudegracht+232,+Utrecht',
    categories: ['noodles'],
  },
  {
    id: '10',
    name: 'Big Smoke Burger',
    cuisine: 'American · Burgers',
    address: 'Potterstraat 14, Utrecht',
    distance: '1.0 km',
    rating: '4.5',
    reviews: '3.5k',
    time: '20-25 min',
    offer: '15% OFF',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=600',
    latitude: 52.0890,
    longitude: 5.1210,
    mapsUrl: 'https://maps.google.com/?q=Potterstraat+14,+Utrecht',
    categories: ['burgers'],
  },
];

/** Filter restaurants by a category key. Returns all if category is null. */
export function filterByCategory(
  restaurants: Restaurant[],
  category: CategoryKey | null,
): Restaurant[] {
  if (!category) return restaurants;
  return restaurants.filter((r) => r.categories.includes(category));
}
