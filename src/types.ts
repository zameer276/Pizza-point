export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isVeg: boolean;
  image: string;
  rating: number;
  prepTime: string;
  isSpicy?: boolean;
  isBestSeller?: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
  role?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  category: 'pizza' | 'burger' | 'fries' | 'beverage' | 'interior' | 'customer';
}
