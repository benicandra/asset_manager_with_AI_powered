'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Header } from '@/components/Header';
import { SearchBar } from '@/components/SearchBar';
import { AssetCard } from '@/components/AssetCard';
import { AssetModal } from '@/components/AssetModal';
import type { Asset, SearchResult } from '@/lib/supabase';

function AssetGrid() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  
  const [assets, setAssets] = useState<(Asset | SearchResult)[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<Asset | SearchResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchAssets() {
      setLoading(true);
      setError('');
      
      try {
        const url = query 
          ? `/api/search?q=${encodeURIComponent(query)}`
          : '/api/assets';
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.error || 'Failed to fetch');
        }
        
        setAssets(query ? data.results : data.assets);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load assets');
      } finally {
        setLoading(false);
      }
    }

    fetchAssets();
  }, [query]);

  return (
    <>
      <section className="swiss-container py-10 md:py-16">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-3">
            {query ? 'Search Results' : 'Media Library'}
          </h1>
          <p className="text-lg text-neutral-500 dark:text-neutral-400 mb-8">
            {query 
              ? <>Showing results for <span className="text-neutral-900 dark:text-neutral-100 font-medium">&ldquo;{query}&rdquo;</span></>
              : 'AI-powered asset management with semantic search'
            }
          </p>
          <SearchBar />
        </div>
      </section>

      <section className="swiss-container pb-16">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="rounded-xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                <div className="aspect-square bg-neutral-100 dark:bg-neutral-800 animate-pulse" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-neutral-100 dark:bg-neutral-800 animate-pulse rounded-md w-3/4" />
                  <div className="h-3 bg-neutral-100 dark:bg-neutral-800 animate-pulse rounded-md w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500">
                <circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>
              </svg>
            </div>
            <p className="text-red-500 mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="px-6 py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-lg font-medium hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-all"
            >
              Try Again
            </button>
          </div>
        ) : assets.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-400">
                <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
              </svg>
            </div>
            <p className="text-xl font-medium text-neutral-900 dark:text-neutral-100 mb-2">
              {query ? 'No matching assets found' : 'No assets yet'}
            </p>
            <p className="text-neutral-500 mb-6">
              {query ? 'Try a different search term' : 'Upload your first asset to get started'}
            </p>
            {!query && (
              <a 
                href="/upload" 
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-lg font-medium hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>
                </svg>
                Upload Asset
              </a>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {assets.map((asset) => (
              <AssetCard
                key={asset.id}
                asset={asset}
                onClick={() => setSelectedAsset(asset)}
              />
            ))}
          </div>
        )}
      </section>

      <AssetModal 
        asset={selectedAsset} 
        onClose={() => setSelectedAsset(null)} 
      />
    </>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Suspense fallback={
        <div className="swiss-container py-18 text-center">
          <div className="w-8 h-8 border-2 border-neutral-300 border-t-neutral-900 rounded-full animate-spin mx-auto" />
        </div>
      }>
        <AssetGrid />
      </Suspense>
    </main>
  );
}
