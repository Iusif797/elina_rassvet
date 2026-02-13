export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'course' | 'session' | 'retreat' | 'accessory';
  duration?: string;
  features: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum ViewState {
  HOME = 'HOME',
  CATALOG = 'CATALOG',
  ABOUT = 'ABOUT',
  CONTACT = 'CONTACT',
  CART = 'CART'
}
