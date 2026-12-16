'use client';

import dynamic from 'next/dynamic';

// The app relies on browser APIs (localStorage, hash routing, Leaflet), so it renders on the client only.
const App = dynamic(() => import('../App'), { ssr: false });

export default function ClientApp() {
  return <App />;
}
