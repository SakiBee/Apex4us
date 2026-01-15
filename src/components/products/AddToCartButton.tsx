'use client';
import { Product } from '@/types';
import { useCartStore } from '@/store/useCartStore';

export default function AddToCartButton({ product }: { product: Product }) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <button
      onClick={() => {
        addToCart(product);
        alert('Added to cart!');
      }}
      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition w-full md:w-auto"
    >
      Add to Cart
    </button>
  );
}