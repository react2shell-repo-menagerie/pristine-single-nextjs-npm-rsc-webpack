/**
 * Simple React Server Components example using react-server-dom-webpack.
 *
 * This file demonstrates direct usage of the react-server-dom-webpack package
 * without Next.js, testing the CVE-2025-55182 vulnerability in isolation.
 */

// Note: This is a minimal example - in a real app you would:
// 1. Set up a webpack configuration for RSC
// 2. Create server components
// 3. Use react-server-dom-webpack/server to render them
// 4. Use react-server-dom-webpack/client to hydrate them

console.log('React Server Components (Webpack) test application');
console.log('This tests the standalone react-server-dom-webpack package vulnerability');

// Example of importing from the package (would require proper bundler setup)
// import { createFromFetch } from 'react-server-dom-webpack/client';

export function loadServerComponent(url) {
  // Example function that would use RSC
  console.log('Would load server component from:', url);
  return Promise.resolve(null);
}
