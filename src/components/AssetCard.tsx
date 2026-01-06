'use client';

import Image from 'next/image';
import type { Asset, SearchResult } from '@/lib/supabase';

type AssetCardProps = {
  asset: Asset | SearchResult;
  onClick: () => void;
};

export function AssetCard({ asset, onClick }: AssetCardProps) {
  const similarity = 'similarity' in asset ? asset.similarity : null;

  return (
    <button
      onClick={onClick}
      className="group text-left overflow-hidden rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 shadow-sm hover:shadow-lg transition-all duration-300"
    >
      <div className="aspect-square relative overflow-hidden bg-neutral-100 dark:bg-neutral-800">
        <Image
          src={asset.thumbnail_url}
          alt={asset.filename}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {similarity !== null && (
          <div className="absolute top-2 right-2">
            <span className="px-2 py-1 text-xs font-medium bg-white/90 dark:bg-black/70 backdrop-blur-sm rounded-full text-green-600 dark:text-green-400">
              {Math.round(similarity * 100)}%
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="text-sm font-medium truncate mb-1">{asset.filename}</p>
        {asset.description && (
          <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed">
            {asset.description}
          </p>
        )}
      </div>
    </button>
  );
}
