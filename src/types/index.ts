export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
  images: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ProductWithQuantity extends Product {
  quantity: number;
}

export interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}