export interface ProductItem {
  id: string;
  name: string;
  category: "cow" | "meal" | "product";
  price: number;
  unit: string;
  description: string;
  image: string;
  icon: string;
}

export interface CartItem {
  product: ProductItem;
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  image: string;
  iconName: string;
}
