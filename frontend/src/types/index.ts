export interface Hotel {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  reviewCount: number;
  location: string;
  city: string;
  country: string;
  amenities: string[];
  images: string[];
  roomTypes: RoomType[];
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface RoomType {
  id: string;
  name: string;
  description: string;
  price: number;
  capacity: number;
  amenities: string[];
  images: string[];
}

export interface Booking {
  id: string;
  hotelId: string;
  roomTypeId: string;
  userId: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  totalPrice: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: Date;
}

export interface SearchFilters {
  destination: string;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: number;
  rooms: number;
  minPrice: number;
  maxPrice: number;
  rating: number;
  amenities: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bookings: string[];
}
