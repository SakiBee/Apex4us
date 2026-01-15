'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Search, User, Heart, Handbag, ChevronDown, Menu, X, History, MapPin, Headphones, Package, Building } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import Image from 'next/image';

const NAV_ITEMS = [
  { name: 'Up To 60% OFF', slug: 'x-percent-discount' },
  { name: 'Women', slug: 'womens-shoes', subItems: ['Heels', 'Flats', 'Sneakers', 'Sandals', 'Boots'] },
  { name: 'Men', slug: 'mens-shoes', subItems: ['Formal', 'Casual', 'Sports', 'Loafers', 'Boots'] },
  { name: 'Kids', slug: 'kids', subItems: ['Boys', 'Girls', 'Infants'] },
  { name: 'Gift Voucher', slug: 'gift-cards' },
  { name: 'Brands', slug: 'international-brands' },
  { name: 'Apparels', slug: 'womens-dresses' },
];

const UTILITY_LINKS = [
  { name: 'Find a Store', icon: <MapPin className="w-4 h-4" /> },
  { name: 'Support', icon: <Headphones className="w-4 h-4" /> },
  { name: 'Track Your Order', icon: <Package className="w-4 h-4" /> },
  { name: 'Corporate', icon: <Building className="w-4 h-4" /> },
];

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isAtTop, setIsAtTop] = useState(true);
  
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchHistory] = useState(['Loafers', 'Sneakers', 'Summer Collection']);

  const items = useCartStore((state) => state.items);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 0) {
        setIsAtTop(true);
        setIsVisible(true);
      } else {
        setIsAtTop(false);
        if (currentScrollY > lastScrollY && !isSearchOpen && !isMenuOpen) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY, isSearchOpen, isMenuOpen]);

  const itemCount = mounted ? items.reduce((acc, item) => acc + item.quantity, 0) : 0;

  const showHero = pathname === '/products' && !pathname.includes('/products/');

  return (
    <>
      {/* 1. MOBILE SIDEBAR MENU */}
      <div className={`fixed inset-0 z-[110] transition-all duration-500 ${isMenuOpen ? 'visible' : 'invisible'}`}>
        <div 
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`} 
          onClick={() => setIsMenuOpen(false)} 
        />
        <div className={`absolute left-0 top-0 h-full w-[80%] max-w-sm bg-white shadow-2xl transition-transform duration-500 transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col`}>
          <div className="p-6 flex justify-between items-center border-b">
            <span className="font-black italic text-xl">MENU</span>
            <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-gray-100 rounded-full"><X /></button>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {/* Category Items */}
            <nav className="p-4">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => (
                  <li key={item.name} className="border-b border-gray-50">
                    <Link 
                      href={`/products?category=${item.slug}`} 
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center justify-between py-4 text-sm font-bold uppercase tracking-wider text-gray-900"
                    >
                      {item.name}
                      {item.subItems && <ChevronDown className="w-4 h-4 opacity-50" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Top Utility Items (Integrated at bottom of Mobile Menu) */}
            <div className="bg-gray-50 p-6 space-y-4">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Help & Settings</p>
              <ul className="space-y-4">
                {UTILITY_LINKS.map((link) => (
                  <li key={link.name}>
                    <Link href="#" className="flex items-center gap-3 text-sm font-medium text-gray-600 hover:text-black">
                      {link.icon} {link.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="#" className="flex items-center gap-3 text-sm font-bold text-blue-600">
                    <User className="w-4 h-4" /> Sign In
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SEARCH DRAWER (Right Side) */}
      <div className={`fixed inset-0 z-[120] transition-all duration-500 ${isSearchOpen ? 'visible' : 'invisible'}`}>
        <div className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${isSearchOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setIsSearchOpen(false)} />
        <div className={`absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl transition-transform duration-500 transform ${isSearchOpen ? 'translate-x-0' : 'translate-x-full'} p-8`}>
           {/* ... Search Form Content (Same as previous) ... */}
           <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-bold italic tracking-tighter">SEARCH</h2>
              <button onClick={() => setIsSearchOpen(false)}><X /></button>
           </div>
           <form onSubmit={(e) => { e.preventDefault(); router.push(`/products?search=${searchQuery}`); setIsSearchOpen(false); }} className="relative border-b-2 border-black mb-10">
              <input autoFocus type="text" placeholder="Search..." className="w-full py-3 outline-none text-lg bg-transparent" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              <button type="submit" className="absolute right-0 top-3"><Search className="w-6 h-6" /></button>
            </form>
        </div>
      </div>

      <header className={`fixed top-0 left-0 w-full z-[100] transition-transform duration-500 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
        {/* TOP UTILITY BAR (Desktop Only) */}
        <div className={`bg-gray-100 transition-all duration-300 overflow-hidden hidden lg:block ${isAtTop ? 'h-8' : 'h-0'}`}>
          <div className="container mx-auto px-6 lg:px-20 h-full flex items-center justify-end">
            <ul className="flex items-center text-[10px] font-bold text-gray-900 gap-4 uppercase tracking-tighter">
              {UTILITY_LINKS.map(link => (
                <li key={link.name}><Link href="#" className="hover:text-blue-600">{link.name}</Link></li>
              ))}
              <span className="text-gray-300">|</span>
              <li><Link href="#" className="hover:text-blue-600 font-black">Sign In</Link></li>
            </ul>
          </div>
        </div>

        {/* MAIN NAVIGATION BAR */}
        <div className="bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 lg:px-20 h-16 lg:h-20 flex items-center justify-between relative">
            
            {/* Mobile Menu Trigger */}
            <button className="lg:hidden p-2 -ml-2 hover:bg-gray-50 rounded-lg transition-colors" onClick={() => setIsMenuOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>

            {/* LOGO */}
            <Link href="/products" className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 flex-shrink-0">
              <Image src="https://storage.apex4u.com/apex_logo_website_170x80.png" alt="Logo" width={140} height={60} priority className="h-8 lg:h-10 w-auto object-contain" />
            </Link>

            {/* DESKTOP NAV */}
            <nav className="hidden lg:flex flex-1 justify-center px-10">
              <ul className="flex items-center gap-[2vw]">
                {NAV_ITEMS.map((item, index) => (
                  <li key={item.name} onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)} className="h-20 flex items-center group cursor-pointer">
                    <Link href={`/products?category=${item.slug}`} className={`flex items-center gap-1 text-[13px] font-bold uppercase tracking-tight transition-all duration-300 ${hoveredIndex !== null && hoveredIndex !== index ? 'text-gray-300' : 'text-black'}`}>
                      {item.name}
                      {item.subItems && <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${hoveredIndex === index ? 'rotate-180' : ''}`} />}
                    </Link>

                    {/* MEGA DROPDOWN (Desktop Only) */}
                    {item.subItems && (
                      <div className={`absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-2xl transition-all duration-300 overflow-hidden ${hoveredIndex === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                        <div className="container mx-auto px-20 py-12 grid grid-cols-4 gap-12">
                          <div className="space-y-4">
                            <h3 className="text-black font-black text-sm uppercase border-b-2 border-black pb-2 inline-block">Category</h3>
                            <div className="flex flex-col gap-2">
                              {item.subItems.map(sub => <Link key={sub} href="#" className="text-sm text-gray-500 hover:text-black transition-all hover:translate-x-1">{sub}</Link>)}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            {/* ACTION ICONS */}
            <div className='flex items-center gap-1 lg:gap-3'>
              <button onClick={() => setIsSearchOpen(true)} className="p-2"><Search className="w-5 h-5 lg:w-6 h-6" /></button>
              <button className="hidden sm:block p-2"><Heart className="w-5 h-5 lg:w-6 h-6" /></button>
              <Link href="/cart" className="relative p-2">
                <Handbag className="w-5 h-5 lg:w-6 h-6" />
                {itemCount > 0 && <span className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-bold w-4 h-4 lg:w-5 h-5 flex items-center justify-center rounded-full">{itemCount}</span>}
              </Link>
              <button className="hidden sm:block p-2"><User className="w-5 h-5 lg:w-6 h-6" /></button>
            </div>
          </div>
        </div>
      </header>
       
      <div className="h-8 lg:h-10"></div>

      {/* HEADER SPACERS */}
      <div className="h-8 lg:h-20"></div>
      <div className={`transition-all duration-300 ${isAtTop ? 'h-4' : 'h-0'} hidden lg:block`}></div>

      {/* HERO SECTION - Now conditional based on Product section */}
      {showHero ? (
        <div className="relative w-full h-[35vh] sm:h-[45vh] lg:h-[55vh] overflow-hidden mb-8 animate-in fade-in slide-in-from-top-2 duration-700">
          <Image 
            src="https://storage.apex4u.com/ccbfd6cf-4867-4923-b49d-af8ade2a56c4.jpg" 
            alt="Campaign" 
            fill 
            priority 
            className="object-cover" 
            sizes="100vw" 
          />
          <div className="absolute inset-0 bg-black/10" /> 
        </div> ) : (
        <div className="h-10" /> )
      }
    </>
  );
}