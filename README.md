# Apex4us - E-Commerce Product Browser

A modern, responsive e-commerce application built with Next.js 16, React 19, and Tailwind CSS. Browse products with advanced filtering, infinite scroll pagination, and cart management.

## Table of Contents

- [Setup Instructions](#setup-instructions)
- [Architecture Explanation](#architecture-explanation)
- [Assumptions & Limitations](#assumptions--limitations)

---

## Setup Instructions

### Prerequisites

- **Node.js**: v16 or higher
- **npm**: v7 or higher (or yarn, pnpm, bun)
- **Git** (optional, for version control)

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd apex4u
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

---

## Architecture Explanation

### Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with white background
│   ├── page.tsx           # Home page (redirects to /products)
│   ├── globals.css        # Global styles with scrollbar hiding
│   ├── cart/              # Cart page route
│   └── products/          # Products page route with [id] dynamic route
├── components/            # Reusable React components
│   ├── layout/            # Layout components (Header, etc.)
│   ├── products/          # Product-specific components
│   │   ├── AddToCartButton.tsx         # Add to cart button with quantity
│   │   ├── FilterSidebar.tsx           # Advanced filter sidebar (scrollable, compact)
│   │   ├── InfiniteProductGrid.tsx     # Infinite scroll grid
│   │   ├── ProductCard.tsx             # Individual product card with hover shadow
│   │   ├── PromoBar.tsx                # Promotional bar with filter toggle
│   │   └── ProductsLayout.tsx          # Client layout managing sidebar visibility
│   └── ui/                # Generic UI components
├── lib/                   # Utility functions
│   └── api.ts            # API fetch functions for DummyJSON
├── store/                # State management
│   └── useCartStore.ts   # Zustand cart store with persistence
└── types/                # TypeScript type definitions
    └── index.ts          # Shared types
```

### Key Technologies

- **Next.js 16**: React framework with App Router, SSR, and API routes
- **React 19**: Latest React with improved features
- **TypeScript**: Type-safe development
- **Tailwind CSS 4**: Utility-first CSS framework
- **Zustand**: Lightweight state management with localStorage persistence
- **Lucide React**: Icon library
- **React Intersection Observer**: Infinite scroll implementation

### Data Flow

1. **Product Data**: Fetched from [DummyJSON API](https://dummyjson.com/products)
2. **Filtering**: Client-side filtering in `FilterSidebar.tsx` with URL search params
3. **Pagination**: Infinite scroll using `IntersectionObserver` in `InfiniteProductGrid.tsx`
4. **Cart Management**: Zustand store with localStorage persistence
5. **Routing**: Next.js App Router with dynamic product details route

### Key Components

#### FilterSidebar.tsx
- **Purpose**: Multi-category filter interface with collapsible sections
- **Features**:
  - Collapsible filter sections with light-gray dividers
  - Categories, sizes (compact), colors (checkbox-sized), brands, gender filters
  - Dual-handle price range slider on a single bar (min left, max right)
  - Scrollable sidebar (hidden scrollbar for clean UI)
  - Clear all filters button
  - Responsive and optimized for small screens
- **State**: Manages filter selections with URL query parameters

#### PromoBar.tsx
- **Purpose**: Top promotional bar with filter toggle and sort options
- **Features**:
  - **Left section**: Filter toggle button (shows/hides FilterSidebar) with slider icon
  - **Middle section**: Large promotional text ("Up to 60% off")
  - **Right section**: Sort dropdown (New Arrival, Price: Low to High, etc.)
  - Full viewport width spanning across all sections
  - Button moves to center when sidebar is hidden
- **State**: Receives filter visibility state from ProductsLayout

#### ProductsLayout.tsx
- **Purpose**: Client-side layout managing sidebar visibility state
- **Features**:
  - Manages show/hide state for FilterSidebar
  - Conditionally renders sidebar based on state
  - Passes toggle callback to PromoBar
  - Maintains responsive layout with full-width content when sidebar is hidden
- **State**: Manages `showFilter` boolean state

#### InfiniteProductGrid.tsx
- **Purpose**: Display products with infinite scroll pagination
- **Features**:
  - Responsive grid layout (1-4 columns based on screen size)
  - Lazy loading via Intersection Observer
  - Pagination with skip/limit parameters
  - Dynamic product loading on scroll
  - Featured product styles for visual hierarchy

#### ProductCard.tsx
- **Purpose**: Individual product card display
- **Features**:
  - Product image with hover shadow effect (black overlay at 30% opacity)
  - Product title, category, and price
  - Compact text sizing for better visual hierarchy
  - Click-through to product details page
  - Smooth hover transitions

#### useCartStore.ts
- **Purpose**: Global cart state management using Zustand
- **Features**:
  - Add/remove products from cart
  - Update quantities
  - Calculate total price
  - Persist cart to localStorage
  - Survive page refreshes

---

## Assumptions & Limitations

### Assumptions

1. **API Availability**: Assumes DummyJSON API is accessible and maintains current data structure
2. **Product Categories**: Categories are dynamically fetched but include preset options (Backpack, Belt, Block Heel, Boot)
3. **User Context**: No user authentication; all data is client-side and shared across all users
4. **Persistence**: Cart data persists in localStorage; cleared when cache is cleared
5. **Responsive Design**: Assumes modern browsers with CSS Grid/Flexbox support
6. **Image Hosting**: Product images are served from DummyJSON's external URLs

### Limitations

1. **Backend Integration**: Currently reads-only from DummyJSON; no real order processing or checkout
2. **Search Functionality**: Basic keyword search only; no advanced search or filters synced with URL
3. **Authentication**: No user accounts, login, or personalized features
4. **Performance**:
   - No caching strategy for API responses beyond client-side rendering
   - Infinite scroll loads all products without total count awareness
5. **Mobile Optimization**: Basic responsive design; sidebar toggle helps on small screens but not fully optimized
6. **Accessibility**: Limited ARIA labels and keyboard navigation support
7. **Price Filter**: Static range (0-1000); doesn't reflect actual product price ranges
8. **Color Filter**: Hardcoded color list; doesn't fetch from API
9. **Inventory**: No stock tracking or availability checks
10. **Analytics**: No tracking, logging, or error monitoring
11. **Testing**: No unit or E2E tests included
12. **Sort Functionality**: Sort dropdown is UI-only; sorting logic not yet implemented

### UI/UX Features

- **Clean White Design**: Entire application uses white backgrounds for a minimal aesthetic
- **Compact Sizing**: All text and components are optimized for space efficiency
- **Hidden Scrollbars**: Sidebar scrolls smoothly without showing scrollbars
- **Hover Effects**: Products display dark shadow overlay on hover for better interactivity
- **Responsive Sidebar**: Toggle button to hide/show filters on demand, expanding content area
- **Promotional Bar**: Eye-catching promo section that spans full viewport width

### Browser Compatibility

- **Modern browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **CSS Support**: Tailwind CSS 4 requires modern CSS features (not IE11 compatible)