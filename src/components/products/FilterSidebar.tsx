'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Backpack } from 'lucide-react';

interface FilterState {
  categories: string[];
  sizes: number[];
  colors: string[];
  brands: string[];
  genders: string[];
  priceRange: [number, number];
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'Backpack': <Backpack size={20} />,
  'Belt': <Backpack size={20} />,
  'Block Heel': <Backpack size={20} />,
  'Boot': <Backpack size={20} />,
};

const PRIMARY_CATEGORIES = ['Backpack', 'Belt', 'Block Heel', 'Boot'];

const ALL_SIZES = Array.from({ length: 29 }, (_, i) => i + 18); // 18 to 46
const VISIBLE_SIZES = ALL_SIZES.slice(0, 12); // First 12 sizes (18-26 with 4 per row, 3 rows)
const HIDDEN_SIZES = ALL_SIZES.slice(12);

const COLORS = [
  { name: 'Aqua Blue', hex: '#00BFFF' },
  { name: 'Baby Pink', hex: '#FFB6C1' },
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Navy', hex: '#000080' },
  { name: 'Red', hex: '#FF0000' },
  { name: 'Green', hex: '#00AA00' },
  { name: 'Yellow', hex: '#FFFF00' },
  { name: 'Brown', hex: '#8B4513' },
  { name: 'Gray', hex: '#808080' },
];

const BRANDS = ['Nike', 'Adidas', 'Puma', 'Reebok', 'Saucony', 'Asics', 'New Balance', 'Brooks'];

const GENDERS = ['Men', 'Women', 'Kids', 'Boy Kids', 'Girl Kids'];

interface CollapsibleSectionProps {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function CollapsibleSection({ title, isOpen, onToggle, children }: CollapsibleSectionProps) {
  return (
    <div className="border-b border-b-gray-200 pb-4 mb-4">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full hover:text-blue-600 transition"
      >
        <h3 className="font-bold text-sm">{title}</h3>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      {isOpen && <div className="mt-4">{children}</div>}
    </div>
  );
}

export default function FilterSidebar({ categories }: { categories: string[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filter, setFilter] = useState<FilterState>({
    categories: [],
    sizes: [],
    colors: [],
    brands: [],
    genders: [],
    priceRange: [0, 1000],
  });

  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    sizes: true,
    colors: true,
    brands: true,
    genders: true,
    price: true,
  });

  const [showMoreCategories, setShowMoreCategories] = useState(false);
  const [showMoreSizes, setShowMoreSizes] = useState(false);

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleCategoryChange = (cat: string) => {
    setFilter((prev) => ({
      ...prev,
      categories: prev.categories.includes(cat)
        ? prev.categories.filter((c) => c !== cat)
        : [...prev.categories, cat],
    }));
  };

  const handleSizeChange = (size: number) => {
    setFilter((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const handleColorChange = (color: string) => {
    setFilter((prev) => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter((c) => c !== color)
        : [...prev.colors, color],
    }));
  };

  const handleBrandChange = (brand: string) => {
    setFilter((prev) => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter((b) => b !== brand)
        : [...prev.brands, brand],
    }));
  };

  const handleGenderChange = (gender: string) => {
    setFilter((prev) => ({
      ...prev,
      genders: prev.genders.includes(gender)
        ? prev.genders.filter((g) => g !== gender)
        : [...prev.genders, gender],
    }));
  };

  const handlePriceChange = (index: 0 | 1, value: number) => {
    setFilter((prev) => ({
      ...prev,
      priceRange: index === 0
        ? [value, prev.priceRange[1]]
        : [prev.priceRange[0], value],
    }));
  };

  const clearFilters = () => {
    setFilter({
      categories: [],
      sizes: [],
      colors: [],
      brands: [],
      genders: [],
      priceRange: [0, 1000],
    });
    router.push('/products');
  };

  return (
    <div className="h-screen overflow-y-auto space-y-0 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Categories Filter */}
      <CollapsibleSection
        title="Categories"
        isOpen={expandedSections.categories}
        onToggle={() => toggleSection('categories')}
      >
        <div className="grid grid-cols-2 gap-3">
          {PRIMARY_CATEGORIES.map((cat, idx) => (
            <button
              key={`primary-${idx}`}
              onClick={() => handleCategoryChange(cat)}
              className={`flex items-center justify-center gap-2 p-3 border-2 rounded transition ${
                filter.categories.includes(cat)
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-300 hover:border-blue-400'
              }`}
            >
              <span className="text-gray-700">{CATEGORY_ICONS[cat]}</span>
              <span className="text-xs font-medium">{cat}</span>
            </button>
          ))}
        </div>

        {showMoreCategories && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            {categories
              .filter((cat) => !PRIMARY_CATEGORIES.includes(cat))
              .map((cat, idx) => (
                <button
                  key={`extra-${idx}`}
                  onClick={() => handleCategoryChange(cat)}
                  className={`flex items-center justify-center gap-2 p-2 border-2 rounded transition text-xs ${
                    filter.categories.includes(cat)
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-300 hover:border-blue-400'
                  }`}
                >
                  <span className="text-xs font-medium capitalize">{cat.replace('-', ' ')}</span>
                </button>
              ))}
          </div>
        )}

        {categories.length > PRIMARY_CATEGORIES.length && (
          <button
            onClick={() => setShowMoreCategories(!showMoreCategories)}
            className="text-blue-600 text-xs mt-3 hover:underline"
          >
            {showMoreCategories ? '- Show Less' : '+ Show More'}
          </button>
        )}
      </CollapsibleSection>

      {/* Sizes Filter */}
      <CollapsibleSection
        title="Sizes"
        isOpen={expandedSections.sizes}
        onToggle={() => toggleSection('sizes')}
      >
        <div className="grid grid-cols-4 gap-2">
          {VISIBLE_SIZES.map((size, idx) => (
            <button
              key={`visible-${idx}`}
              onClick={() => handleSizeChange(size)}
              className={`p-2 border-2 rounded transition font-medium ${
                filter.sizes.includes(size)
                  ? 'border-blue-600 bg-blue-50 text-blue-600'
                  : 'border-gray-300 hover:border-blue-400'
              }`}
            >
              {size}
            </button>
          ))}
        </div>

        {showMoreSizes && (
          <div className="grid grid-cols-4 gap-2 mt-3">
            {HIDDEN_SIZES.map((size, idx) => (
              <button
                key={`hidden-${idx}`}
                onClick={() => handleSizeChange(size)}
                className={`p-1 border-2 rounded transition text-xs font-medium ${
                  filter.sizes.includes(size)
                    ? 'border-blue-600 bg-blue-50 text-blue-600'
                    : 'border-gray-300 hover:border-blue-400'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        )}

        <button
          onClick={() => setShowMoreSizes(!showMoreSizes)}
          className="text-blue-600 text-sm mt-3 hover:underline"
        >
          {showMoreSizes ? '- Show Less' : '+ Show More'}
        </button>
      </CollapsibleSection>

      {/* Colors Filter */}
      <CollapsibleSection
        title="Colors"
        isOpen={expandedSections.colors}
        onToggle={() => toggleSection('colors')}
      >
        <div className="grid grid-cols-5 gap-4">
          {COLORS.map((color) => (
            <div key={color.name} className="flex flex-col items-center">
              <label className="cursor-pointer relative">
                <div
                  className={`w-6 h-6 rounded border-2 transition ${
                    filter.colors.includes(color.name)
                      ? 'border-blue-600 shadow-lg'
                      : 'border-gray-300'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
                <input
                  type="checkbox"
                  checked={filter.colors.includes(color.name)}
                  onChange={() => handleColorChange(color.name)}
                  className="hidden"
                />
              </label>
              <span className="text-[10px] text-center mt-1">{color.name}</span>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* Brands Filter */}
      <CollapsibleSection
        title="Brands"
        isOpen={expandedSections.brands}
        onToggle={() => toggleSection('brands')}
      >
        <div className="space-y-2">
          {BRANDS.map((brand) => (
            <label
              key={brand}
              className="flex items-center space-x-2 cursor-pointer hover:text-blue-600"
            >
              <input
                type="checkbox"
                checked={filter.brands.includes(brand)}
                onChange={() => handleBrandChange(brand)}
                className="w-4 h-4"
              />
              <span className="text-xs">{brand}</span>
            </label>
          ))}
        </div>
      </CollapsibleSection>

      {/* Gender Filter */}
      <CollapsibleSection
        title="Gender"
        isOpen={expandedSections.genders}
        onToggle={() => toggleSection('genders')}
      >
        <div className="space-y-2">
          {GENDERS.map((gender) => (
            <label
              key={gender}
              className="flex items-center space-x-2 cursor-pointer hover:text-blue-600"
            >
              <input
                type="checkbox"
                checked={filter.genders.includes(gender)}
                onChange={() => handleGenderChange(gender)}
                className="w-4 h-4"
              />
              <span className="text-xs">{gender}</span>
            </label>
          ))}
        </div>
      </CollapsibleSection>

      {/* Price Range Filter */}
      <CollapsibleSection
        title="Shop by Price"
        isOpen={expandedSections.price}
        onToggle={() => toggleSection('price')}
      >
        <div className="space-y-4">
          <div className="flex justify-between text-xs font-semibold mb-4">
            <span>Min: ${filter.priceRange[0]}</span>
            <span>Max: ${filter.priceRange[1]}</span>
          </div>
          
          <div className="relative h-2">
            <div className="absolute w-full h-2 bg-white rounded top-0"></div>
            <div
              className="absolute h-2 bg-yellow-600 rounded"
              style={{
                left: `${(filter.priceRange[0] / 1000) * 100}%`,
                right: `${100 - (filter.priceRange[1] / 1000) * 100}%`,
              }}
            ></div>
            <input
              type="range"
              min="0"
              max="1000"
              value={filter.priceRange[0]}
              onChange={(e) => handlePriceChange(0, parseInt(e.target.value))}
              className="absolute w-full h-2 top-0 appearance-none bg-transparent rounded cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-yellow-600 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-yellow-600 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-0"
            />
            <input
              type="range"
              min="0"
              max="1000"
              value={filter.priceRange[1]}
              onChange={(e) => handlePriceChange(1, parseInt(e.target.value))}
              className="absolute w-full h-2 top-0 appearance-none bg-transparent rounded cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-yellow-600 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-yellow-600 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border-0"
            />
          </div>
          
          <div className="text-xs text-gray-600 mt-4">
            Price Range: ${filter.priceRange[0]} - ${filter.priceRange[1]}
          </div>
        </div>
      </CollapsibleSection>

      {/* Clear Filters Button */}
      <button
        onClick={clearFilters}
        className="w-full mt-6 py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition font-semibold"
      >
        Clear All Filters
      </button>
    </div>
  );
}