export interface Product {
  id: number;
  name: string;
  category: "men" | "women" | "newArrivals";
  price: number;
  image: string;
  description: string;
  tag?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
