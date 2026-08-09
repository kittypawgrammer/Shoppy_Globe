# ShoppyGlobe - E-commerce Application

A React-based e-commerce application built with Vite, Redux, and React Router.

**GitHub Repository:** https://github.com/kittypawgrammer/Shoppy_Globe

## Project Overview

ShoppyGlobe is a full-featured e-commerce application that demonstrates modern React development practices including state management with Redux, routing with React Router, data fetching with custom hooks, and performance optimization techniques.

## Features

- **Product Listing**: Browse products fetched from the DummyJSON API
- **Product Details**: View detailed information for each product
- **Shopping Cart**: Add/remove items, adjust quantities (min 1)
- **Search**: Filter products using Redux state
- **Checkout**: Form with order summary and order placement
- **Routing**: Client-side routing with React Router
- **Error Handling**: Graceful handling of failed API requests
- **Lazy Loading**: Code splitting with React.lazy and Suspense
- **Responsive Design**: Works on different screen sizes

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Redux Toolkit** - State management
- **React Router** - Routing
- **TailwindCSS** - Styling

## Project Structure

```
src/
├── components/     # Reusable UI components (Header, ProductItem, CartItem, etc.)
├── pages/          # Page components (Home, ProductDetail, Cart, Checkout, NotFound)
├── services/       # API services
├── hooks/          # Custom React hooks (useProducts, useProductDetail)
├── store/          # Redux store, slices, and selectors
├── utils/          # Utility functions
└── App.jsx         # Main application component
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## Component Architecture

### Core Components

- **App** - Main component with routing setup
- **Header** - Navigation menu and cart icon with item count
- **ProductList** - Displays grid of products with search
- **ProductItem** - Individual product card with "Add to Cart" button
- **ProductDetail** - Detailed product view with route parameters
- **Cart** - Shopping cart with item management
- **CartItem** - Individual cart item with quantity controls
- **Checkout** - Order form with summary and place order functionality
- **NotFound** - 404 error page

### Redux Store

- **cartSlice** - Manages cart state (items, add/remove/update quantity)
- **searchSlice** - Manages search filter state

### Custom Hooks

- **useProducts** - Fetches and manages product list from API
- **useProductDetail** - Fetches single product by ID

## API

Products are fetched from: `https://dummyjson.com/products`

## Routing

| Route | Component |
|-------|-----------|
| `/` | Home (ProductList) |
| `/product/:id` | ProductDetail |
| `/cart` | Cart |
| `/checkout` | Checkout |
| `*` | NotFound |

## Performance Optimizations

- Code splitting with `React.lazy` and `Suspense` for all page components
- Lazy loading for images
- Memoized selectors for Redux state

## Submission Requirements

- Application runs without errors
- Proper indentation and code comments
- Minimum 25 relevant commits
- GitHub repository link included in this README (see top)
- Node modules excluded from submission

## License

This project is for educational purposes.