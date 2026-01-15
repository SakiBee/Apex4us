import Link from 'next/link';
import { Product } from '@/types';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link 
      href={`/products/${product.id}`} 
      className="bg-white rounded-lg hover:bg-[gray-200] hover:opacity-70 transition flex flex-col h-full"
    >
      <div className="relative aspect-square overflow-hidden rounded-t-lg ">
        <img 
          src={product.thumbnail} 
          alt={product.title} 
          className="object-cover w-full h-full hover:scale-120 transition-transform"
        />
      </div>
      <div className="p-3 flex flex-col flex-1">
        <h3 className="font-semibold text-sm line-clamp-1">{product.title}</h3>
        <p className="text-gray-500 text-xs capitalize">{product.category}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-bold text-sm">${product.price}</span>
        </div>
      </div>
    </Link>
  );
}