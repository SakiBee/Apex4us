import Link from 'next/link';
import { Product } from '@/types';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link 
      href={`/products/${product.id}`} 
      className="bg-white rounded-lg transition flex flex-col h-full"
    >
      <div className="relative aspect-square overflow-hidden rounded-t-lg shadow-sm hover:shadow-2xl" style={{boxShadow: 'inset 0 0 0 9999px rgba(0, 0, 0, 0)', transition: 'box-shadow 0.3s'}} onMouseEnter={(e) => e.currentTarget.style.boxShadow = 'inset 0 0 0 9999px rgba(0, 0, 0, 0.3)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'inset 0 0 0 9999px rgba(0, 0, 0, 0)'}>
        <img 
          src={product.thumbnail} 
          alt={product.title} 
          className="object-cover w-full h-full hover:scale-120 transition-transform"
        />
      </div>
      <div className="p-3 flex flex-col flex-1">
        <h3 className="font-semibold text-xs line-clamp-1">{product.title}</h3>
        <p className="text-gray-500 text-[10px] capitalize">{product.category}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-bold text-xs">${product.price}</span>
        </div>
      </div>
    </Link>
  );
}