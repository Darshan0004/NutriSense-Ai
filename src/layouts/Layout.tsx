import React from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--color-dark-bg)] text-white flex flex-col relative">
      <main className="flex-1 w-full max-w-[1200px] mx-auto relative overflow-hidden px-6 md:px-12 pb-12">
        {children}
      </main>
    </div>
  );
}
