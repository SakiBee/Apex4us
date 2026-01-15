import { ProductResponse, Product } from '@/types';

const BASE_URL = 'https://dummyjson.com/products';

interface FetchParams {
  skip?: number;
  limit?: number;
  search?: string;
  category?: string;
}

export async function fetchProducts({ 
  skip = 0, 
  limit = 20, 
  search = '', 
  category = '' 
}: FetchParams): Promise<ProductResponse> {
  let url = `${BASE_URL}?limit=${limit}&skip=${skip}`;

  if (search) {
    url = `${BASE_URL}/search?q=${search}&limit=${limit}&skip=${skip}`;
  } else if (category) {
    url = `${BASE_URL}/category/${category}?limit=${limit}&skip=${skip}`;
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch data');
  return res.json();
}

export async function fetchCategories(): Promise<string[]> {
  const res = await fetch(`${BASE_URL}/categories`);
  const data = await res.json();
  // DummyJSON returns an array of objects or strings depending on endpoint version
  // If it returns objects like { slug: "beauty", name: "Beauty" }, map it. 
  // Standard endpoint usually returns simplified list.
  return data.map((c: any) => c.slug || c); 
}

export async function fetchProductById(id: string): Promise<Product> {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) throw new Error('Product not found');
  return res.json();
}