'use client';
import { SlidersHorizontal } from 'lucide-react';

interface PromoBarProps {
  showFilter: boolean;
  onToggleFilter: () => void;
}

export default function PromoBar({ showFilter, onToggleFilter }: PromoBarProps) {
  return (
    <div className="flex items-center border-y border-gray-300 mb-6 ml-40 mr-30">
      {/* First Part - Filter */}
      <div className="flex px-2 py-4 border-r border-gray-300 text-medium font-medium justify-center flex-1">
        <button
          onClick={onToggleFilter}
          className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition"
        >
          <span>{showFilter ? 'Hide Filters' : 'Show Filters'}</span>
          <SlidersHorizontal size={22} />
        </button>
      </div>

      {/* Middle Part - Promo Text */}
      <div className="flex-1 px-80 py-4 text-center">
        <h2 className="text-2xl font-bold text-gray-600">Up to 60% off</h2>
      </div>

      {/* Last Part - Sort Options */}
      <div className="flex items-center gap-4 px-6 py-4 border-l border-gray-300 text-sm font-medium flex-shrink-0">
        <span>Sort by:</span>
        <select className="bg-white border border-gray-300 rounded px-3 py-1 text-sm outline-none hover:border-blue-400">
          <option>New Arrival</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Top Rated</option>
        </select>
      </div>
    </div>
  );
}
