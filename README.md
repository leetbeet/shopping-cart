# Shopping Cart

A browser-based **Shopping Cart application** built with **React**, allowing users to browse products, add items to a cart, adjust quantities, and simulate a checkout experience. This project focuses on state management, routing, accessibility, and testing in a modern Single Page Application (SPA).

## Features

- Browse a list of products fetched from an external API
- Add products to the cart with adjustable quantities
- Increase or decrease item quantities directly from the cart
- Automatic cart total calculation based on item price and quantity
- Remove individual items from the cart
- Clear the cart on checkout
- Persistent navigation bar with live cart item count
- Dedicated 404 Error Page for unknown routes
- Fully client-side routing using React Router
- Accessible interactions with proper semantic HTML and ARIA support
- Responsive layout for desktop and mobile screens
- Comprehensive unit and integration tests for core components

## Technologies Used

### Frontend

- **React**
  - Functional components
  - Hooks: `useState`, `useEffect`, `useContext`
  - Context API for global cart state management
- **React Router DOM**
  - Client-side routing with `createBrowserRouter`
  - SPA navigation without full page reloads
  - Catch-all route for 404 error handling

### State Management

- **React Context API**
  - Centralized cart state (`CartContext`)
  - Functions for adding items, updating quantities, deleting items, and clearing the cart
  - Ensures consistent state across all routes and components

### Styling

- **CSS Modules**
  - Scoped, component-based styles
  - Prevents global CSS conflicts
- **CSS3**
  - Flexbox layouts
  - Responsive design with media queries
  - Hover and focus states for better UX
- **Accessibility-focused styling**
  - Sufficient color contrast
  - Clear focus indicators

### Data Fetching

- **Fetch API**
  - Retrieves product data from `https://fakestoreapi.com`
  - Error handling and loading states
  - Client-side filtering for relevant categories

### Accessibility

- Semantic HTML elements (`nav`, `main`, `h1–h3`, `button`, `input`)
- Keyboard-accessible interactions
- Proper focus management for SPA navigation
- ARIA attributes where necessary

### Testing

- **Vitest**
  - Fast unit and component testing
- **@testing-library/react**
  - User-centric testing approach
  - Interaction-based tests (`fireEvent`)
- **@testing-library/jest-dom**
  - Extended DOM assertions
- Mocking:
  - CSS Modules
  - Fetch API
  - Context providers
- Test coverage includes:
  - Cart functionality
  - Product fetching and rendering
  - Quantity updates and total calculations
  - Navigation behavior

### Tooling & Build

- **Vite**
  - Fast development server
  - Optimized production builds
- **ES Modules**
  - Modern JavaScript syntax and imports

### Deployment

- **Vercel**
  - SPA-compatible routing using `vercel.json` rewrites
  - Continuous deployment
  - Optimized static asset delivery

## Live Demo

https://shopping-cart-leetbeet.vercel.app/
