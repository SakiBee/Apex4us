'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function FilterSidebar({ categories }: { categories: string[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('search') || '');

  // Update local state when URL changes
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (search) params.set('search', search);
    else params.delete('search');
    params.delete('category'); // Reset category on search
    router.push(`/products?${params.toString()}`);
  };

  const handleCategory = (cat: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('category', cat);
    params.delete('search'); // Reset search on category select
    router.push(`/products?${params.toString()}`);
  };

  const clearFilters = () => {
    setSearch('');
    router.push('/products');
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSearch} className="space-y-2">
        <h3 className="font-bold text-lg">Search</h3>
        <input
          type="text"
          placeholder="Search products..."
          className="w-full border p-2 rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>

      <div>
        <h3 className="font-bold text-lg mb-2">Categories</h3>
        <ul className="space-y-2">
          <li 
            className={`cursor-pointer hover:text-blue-600 ${!searchParams.get('category') ? 'font-bold text-blue-600' : ''}`}
            onClick={clearFilters}
          >
            All Products
          </li>
          {categories.map((cat) => (
            <li
              key={cat}
              onClick={() => handleCategory(cat)}
              className={`cursor-pointer capitalize hover:text-blue-600 ${searchParams.get('category') === cat ? 'font-bold text-blue-600' : ''}`}
            >
              {cat.replace('-', ' ')}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}