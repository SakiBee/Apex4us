import { fetchProducts, fetchCategories } from '@/lib/api';
import ProductsLayout from '@/components/products/ProductsLayout';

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
    <ProductsLayout
      categories={categories}
      initialProducts={productData.products}
      search={search}
      category={category}
    />
  );
}