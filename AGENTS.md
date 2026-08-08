# Agents Configuration

This file contains configuration for AI agents working on this project.

## Project Overview

Shoppy Globe - An e-commerce application built with React and Vite, implementing Redux for state management, React Router for navigation, and custom hooks for data fetching.

## Key Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Project Structure

```
src/
├── components/     # Reusable UI components (Header, ProductItem, CartItem, NotFound)
├── pages/          # Page components (Home, ProductDetail, Cart, Checkout)
├── services/       # API services (product API calls)
├── hooks/          # Custom React hooks (useProducts, useProductDetail)
├── store/          # Redux store configuration
│   ├── slices/     # Redux slices (cartSlice, searchSlice)
│   └── index.js    # Store configuration
├── utils/          # Utility functions
├── routes/         # Route definitions and lazy-loaded components
└── App.jsx         # Main application component with providers
```

## Development Guidelines

- Follow existing code style and conventions
- Use TypeScript for type safety (if configured)
- Write tests for new features
- Run lint before committing
- Use functional components with hooks
- Implement proper error boundaries
- Follow Redux Toolkit patterns for state management

## Implementation Requirements (from Spec)

### Component Structure (20 marks)
- App: Main component with routing
- Header: Navigation + cart icon
- ProductList: Product grid with search
- ProductItem: Single product with Add to Cart
- ProductDetail: Detailed view with route params
- Cart: Cart items with quantity controls
- CartItem: Individual cart item
- NotFound: 404 page with error details
- Checkout: Form + order summary + Place Order button

### Props (10 marks)
- Pass data via props parent to child
- Ensure reusability with appropriate prop types

### Data Fetching with useEffect (40 marks)
- ProductList: Fetch from `https://dummyjson.com/products` on mount, custom hook required
- ProductDetail: Fetch by ID from route params on mount
- Error handling for failed requests

### State Management (70 marks)
- Redux (50 marks): Actions, reducers, selectors for cart
- Search Feature (20 marks): Filter products using Redux state

### Event Handling (20 marks)
- Add to Cart button in ProductItem
- Remove button in CartItem
- Quantity adjustment (min 1)
- Redux integration for all cart operations

### React Routing (20 marks)
- React Router v6 with createBrowserRouter
- Routes: Home, Product Detail, Cart, Checkout
- Route parameters for product details
- Dynamic routing

### React Lists (10 marks)
- Render product list in ProductList
- Render cart items in Cart
- Unique keys for all lists

### Performance Optimization (20 marks)
- Code splitting with React.lazy + Suspense for all components
- Lazy loading for images

### Styling (20 marks)
- CSS styling
- Responsive design

### Submission Guidelines (20 marks)
- Run without errors
- Proper indentation and comments
- No node_modules in submission
- GitHub repo link in README
- Minimum 25 relevant commits

## Code Conventions

- Component names: PascalCase
- Hook names: camelCase starting with "use"
- Redux slices: camelCase ending with "Slice"
- File names: Match component/hook names
- Use default exports for components
- Named exports for utilities and hooks

## API Endpoints

- Products list: `GET https://dummyjson.com/products`
- Single product: `GET https://dummyjson.com/products/:id`

## Testing

- Run tests before committing (when test suite is available)
- Test cart operations, routing, and data fetching

## Git Workflow

- Minimum 25 commits
- Descriptive commit messages
- Feature branches for major changes
- Clean history for submission