'use client';
import { useState, useEffect, use } from 'react';
import Image from 'next/image';
import { Minus, Plus, Heart, ShoppingBag, ChevronRight, ChevronDown, Loader2, Star } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import Link from 'next/link';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  // 1. Unwrap the ID from the URL
  const { id } = use(params);

  // 2. States
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | number | null>(null);
  const [quantity, setQuantity] = useState(1);
  
  const addToCart = useCartStore((state) => state.addToCart);

  // 3. Fetch from DummyJSON
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if (!response.ok) throw new Error('Product not found');
        const data = await response.json();
        setProduct(data);
        
        // Available sizes for this product
        const availableSizes = [40, 41, 42, 43, 44, 45];
        setSelectedSize(availableSizes[0]); 
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  // 4. Corrected Add to Cart Function
  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }

    const FALLBACK_IMG = "https://via.placeholder.com/600x800?text=No+Image";

    addToCart({
      id: product?.id || parseInt(id),
      title: product?.title || "Unknown Product",
      description: product?.description || "",
      price: product?.price ?? 0,
      quantity: quantity,
      thumbnail: product?.thumbnail || FALLBACK_IMG,
      category: product?.category || "",
      images: product?.images || [FALLBACK_IMG]
    });
    
    alert("Added to cart!");
  };

  if (loading) return (
    <div className="h-[70vh] flex flex-col items-center justify-center">
      <Loader2 className="w-10 h-10 animate-spin text-zinc-300" />
    </div>
  );

  if (error || !product) return (
    <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
      <h2 className="text-xl font-bold">Product not found</h2>
      <Link href="/products" className="text-blue-500 underline">Return to Shop</Link>
    </div>
  );

  return (
    <div className="container mx-auto px-4 lg:px-20 py-10">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-400 mb-10">
        <Link href="/">Home</Link> <ChevronRight className="w-3 h-3" />
        <Link href="/products">{product.category}</Link> <ChevronRight className="w-3 h-3" />
        <span className="text-black font-bold">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left: Image Gallery (DummyJSON images) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {product.images.map((img: string, idx: number) => (
              <div key={idx} className="relative aspect-[4/5] bg-gray-50 border border-gray-100 overflow-hidden">
                <Image 
                  src={img} 
                  alt={product.title} 
                  fill 
                  className="object-contain p-4 hover:scale-110 transition-transform duration-500" 
                  priority={idx === 0}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Product Content */}
        <div className="lg:col-span-5 space-y-8">
          <header className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-1">
                {product.brand || 'Premium Selection'}
              </span>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="w-3 h-3 fill-current" />
                <span className="text-xs font-bold text-black">{product.rating}</span>
              </div>
            </div>
            <h1 className="text-2xl font-black uppercase tracking-tighter leading-none">{product.title}</h1>
            <p className="text-xs text-gray-400 font-medium tracking-widest uppercase">SKU: {product.sku}</p>
          </header>

          <div className="flex items-baseline gap-4">
            <span className="text-xl font-black text-red-600">৳ {(product.price * 120).toLocaleString()}</span>
            {product.discountPercentage && (
              <span className="text-sm text-gray-400 line-through">
                ৳ {(product.price * 120 * (1 + product.discountPercentage/100)).toFixed(0)}
              </span>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em]">
              <span>Select Size</span>
              <button className="text-gray-400 underline decoration-gray-200">Size Chart</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {[40, 41, 42, 43, 44, 45].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-10 border-2 text-xs font-bold transition-all
                    ${selectedSize === size ? 'bg-black text-white border-black' : 'border-gray-300 text-gray-600 hover:border-black'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center border-2 border-black h-12">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 hover:bg-gray-100"><Minus className="w-3 h-3" /></button>
                <span className="px-3 font-black text-base min-w-[40px] text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 hover:bg-gray-100"><Plus className="w-3 h-3" /></button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-black text-white h-12 font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-zinc-800 transition-all active:scale-95"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Bag
              </button>
            </div>
            <button className="w-full border-2 border-black h-12 font-black uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-all">
              Instant Checkout
            </button>
          </div>

          <div className="border-t border-gray-100 pt-8 space-y-6">
            <details open className="group">
              <summary className="flex items-center justify-between list-none cursor-pointer">
                <span className="text-xs font-black uppercase tracking-widest">Product Description</span>
                <ChevronDown className="w-4 h-4 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="mt-4 text-sm text-gray-500 leading-relaxed italic">
                {product.description}
              </p>
            </details>
            
            <div className="grid grid-cols-2 gap-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              <div className="bg-gray-50 p-3 rounded">Shipping: {product.shippingInformation}</div>
              <div className="bg-gray-50 p-3 rounded">Return: {product.returnPolicy}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}