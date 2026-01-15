'use client';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { fetchProducts } from '@/lib/api';
import { Product } from '@/types';
import ProductCard from './ProductCard';

interface Props {
  initialProducts: Product[];
  search: string;
  category: string;
}

export default function InfiniteProductGrid({ initialProducts, search, category }: Props) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [page, setPage] = useState(0); // 0 because initial load is skip=0
  const [hasMore, setHasMore] = useState(true);
  const { ref, inView } = useInView();

  // Reset when filters change
  useEffect(() => {
    setProducts(initialProducts);
    setPage(0);
    setHasMore(true);
  }, [initialProducts, search, category]);

  // Load More
  useEffect(() => {
    if (inView && hasMore) {
      const nextSkip = (page + 1) * 20;
      fetchProducts({ skip: nextSkip, limit: 20, search, category })
        .then((data) => {
          if (data.products.length === 0) {
            setHasMore(false);
          } else {
            setProducts((prev) => [...prev, ...data.products]);
            setPage((prev) => prev + 1);
          }
        });
    }
  }, [inView, hasMore, page, search, category]);

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p, index) => {
          const position = (index + 1) % 18;
          const isFeatured = position === 1 || position === 12;
          
          return (
            <div
              key={`${p.id}-${page}`}
              className={`${isFeatured ? 'sm:col-span-2 lg:col-span-2 sm:row-span-2 lg:row-span-2' : 'col-span-1'}`}
            >
              <ProductCard product={p} />
            </div>
          );
        })}
      </div>

      {hasMore && (
        <div ref={ref} className="py-8 flex justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}
    </div>
  );
}