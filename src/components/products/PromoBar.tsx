'use client';
import { SlidersHorizontal } from 'lucide-react';

interface PromoBarProps {
  showFilter: boolean;
  onToggleFilter: () => void;
}

export default function PromoBar({ showFilter, onToggleFilter }: PromoBarProps) {
  return (
    <div className="border-y border-gray-300 mb-6">
      <div className="container mx-auto px-4 flex items-center">
        {/* First Part - Filter */}
        <div className="flex px-2 py-4 border-r border-gray-300 text-medium font-medium justify-center flex-1 md:flex-none md:w-64">
          <button
            onClick={onToggleFilter}
            className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition"
          >
            <span>{showFilter ? 'Hide Filters' : 'Show Filters'}</span>
            <SlidersHorizontal size={22} />
          </button>
        </div>

        {/* Middle Part - Promo Text */}
        <div className="hidden md:flex flex-1 px-6 py-4 text-center">
          <h2 className="text-2xl font-bold text-gray-600">Up to 60% off</h2>
        </div>

        {/* Last Part - Sort Options */}
        <div className="flex items-center gap-2 md:gap-4 px-3 md:px-6 py-4 border-l border-gray-300 text-sm font-medium ml-auto">
          <span className="hidden sm:inline">Sort by:</span>
          <select className="bg-white border border-gray-300 rounded px-2 md:px-3 py-1 text-sm outline-none hover:border-blue-400">
            <option>New Arrival</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Top Rated</option>
          </select>
        </div>
      </div>
    </div>
  );
}
