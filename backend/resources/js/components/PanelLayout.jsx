import React from 'react';
import Footer from './Footer.jsx';

export default function PanelLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Banner */}
      <div className="w-full">
        {/* <Banner /> */}
      </div>
      {/* Panel principal */}
      <main className="flex-1 flex flex-col gap-6 py-8">
        {children}
      </main>
      {/* Footer */}
      <div className="w-full">
        <Footer />
      </div>
    </div>
  );
}
