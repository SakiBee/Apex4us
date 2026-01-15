import { fetchProducts, fetchCategories } from '@/lib/api';
import FilterSidebar from '@/components/products/FilterSidebar'
import InfiniteProductGrid from '@/components/products/InfiniteProductGrid';

interface ProductPageProps {
  searchParams: Promise<{ [Key: string]: string | string[] | undefined}>;
}

export default async function ProductsPage({searchParams} : ProductPageProps) {
  const resolvedParams = await searchParams;
  const search = typeof resolvedParams.search === 'string' ? resolvedParams.search : '';
  const category = typeof resolvedParams.category === 'string' ? resolvedParams.category : '';

  // Fetch Initial Data on Server
  const [productData, categories] = await Promise.all([
    fetchProducts({ limit: 20, skip: 0, search, category }),
    fetchCategories(),
  ]);

  return (
    <main className="container mx-auto p-4 flex flex-col md:flex-row gap-8">
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="sticky top-24">
          <FilterSidebar categories={categories} />
        </div>
      </aside>

      <section className="flex-1">
        <h1 className="text-2xl font-bold mb-6 capitalize">
          {category ? category.replace('-', ' ') : search ? `Search: ${search}` : 'All Products'}
        </h1>
        <InfiniteProductGrid 
          initialProducts={productData.products} 
          search={search}
          category={category}
        />
      </section>
    </main>
  );
}