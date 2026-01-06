'use client';

import { useEffect, useCallback } from 'react';
import Image from 'next/image';
import type { Asset, SearchResult } from '@/lib/supabase';

type AssetModalProps = {
  asset: Asset | SearchResult | null;
  onClose: () => void;
};

export function AssetModal({ asset, onClose }: AssetModalProps) {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [handleKeyDown]);

  if (!asset) return null;

  const similarity = 'similarity' in asset ? asset.similarity : null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
      
      <div 
        className="relative bg-white dark:bg-neutral-900 max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-all"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
          </svg>
        </button>

        <div className="flex-1 relative bg-neutral-100 dark:bg-neutral-800 min-h-[300px] md:min-h-[500px] md:rounded-l-2xl overflow-hidden">
          <Image
            src={asset.cloudinary_url}
            alt={asset.filename}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 60vw"
            priority
          />
        </div>

        <div className="w-full md:w-96 p-8 overflow-y-auto">
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-1 truncate">{asset.filename}</h2>
            {similarity !== null && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                {Math.round(similarity * 100)}% match
              </span>
            )}
          </div>
          
          {asset.description && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-400">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>
                </svg>
                Description
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed bg-neutral-50 dark:bg-neutral-800/50 p-4 rounded-xl">
                {asset.description}
              </p>
            </div>
          )}

          {asset.tags && asset.tags.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-3 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-400">
                  <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/>
                </svg>
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {asset.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
            <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-3 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-400">
                <circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
              </svg>
              Details
            </h3>
            <dl className="text-sm space-y-2">
              {asset.file_type && (
                <div className="flex justify-between items-center py-2 px-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg">
                  <dt className="text-neutral-500">Type</dt>
                  <dd className="font-medium">{asset.file_type.toUpperCase()}</dd>
                </div>
              )}
              {asset.width && asset.height && (
                <div className="flex justify-between items-center py-2 px-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg">
                  <dt className="text-neutral-500">Dimensions</dt>
                  <dd className="font-medium">{asset.width} x {asset.height}</dd>
                </div>
              )}
              {asset.file_size && (
                <div className="flex justify-between items-center py-2 px-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg">
                  <dt className="text-neutral-500">Size</dt>
                  <dd className="font-medium">{(asset.file_size / 1024).toFixed(1)} KB</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
