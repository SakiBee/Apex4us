'use client';
import { useState } from 'react';
import FilterSidebar from '@/components/products/FilterSidebar';
import InfiniteProductGrid from '@/components/products/InfiniteProductGrid';
import PromoBar from '@/components/products/PromoBar';
import { Product } from '@/types';

interface ProductsLayoutProps {
  categories: string[];
  initialProducts: Product[];
  search: string;
  category: string;
}

export default function ProductsLayout({
  categories,
  initialProducts,
  search,
  category,
}: ProductsLayoutProps) {
  const [showFilter, setShowFilter] = useState(true);

  return (
    <>
      <PromoBar showFilter={showFilter} onToggleFilter={() => setShowFilter(!showFilter)} />
      <main className="container mx-auto p-4 flex flex-col md:flex-row gap-8">
        {showFilter && (
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="sticky top-24">
              <FilterSidebar categories={categories} />
            </div>
          </aside>
        )}

        <section className="flex-1">
          <h1 className="text-2xl font-bold mb-6 capitalize">
            {category ? category.replace('-', ' ') : search ? `Search: ${search}` : 'All Products'}
          </h1>
          <InfiniteProductGrid
            initialProducts={initialProducts}
            search={search}
            category={category}
          />
        </section>
      </main>
    </>
  );
}
