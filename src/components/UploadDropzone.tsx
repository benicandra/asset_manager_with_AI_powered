'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';

type UploadStatus = 'idle' | 'uploading' | 'processing' | 'success' | 'error';

export function UploadDropzone() {
  const router = useRouter();
  const [status, setStatus] = useState<UploadStatus>('idle');
  const [progress, setProgress] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');

  const handleUpload = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const file = files[0];
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file');
      return;
    }

    setStatus('uploading');
    setProgress('Uploading to cloud...');
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Upload failed');
      }

      setStatus('processing');
      setProgress('Analyzing with AI...');

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          
          const text = decoder.decode(value);
          const lines = text.split('\n').filter(Boolean);
          
          for (const line of lines) {
            try {
              const data = JSON.parse(line);
              if (data.status) setProgress(data.status);
              if (data.error) throw new Error(data.error);
            } catch {}
          }
        }
      }

      setStatus('success');
      setProgress('Upload complete!');
      setTimeout(() => router.push('/'), 1500);
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Upload failed');
    }
  }, [router]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleUpload(e.dataTransfer.files);
  }, [handleUpload]);

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`
        border-2 border-dashed p-12 text-center transition-colors
        ${isDragging 
          ? 'border-neutral-900 dark:border-neutral-100 bg-neutral-50 dark:bg-neutral-800/50' 
          : 'border-neutral-300 dark:border-neutral-700'
        }
        ${status === 'error' ? 'border-red-500' : ''}
      `}
    >
      {status === 'idle' && (
        <>
          <svg 
            className="mx-auto mb-4 text-neutral-400" 
            xmlns="http://www.w3.org/2000/svg" 
            width="48" 
            height="48" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" x2="12" y1="3" y2="15"/>
          </svg>
          <p className="text-lg mb-2">Drag and drop your image here</p>
          <p className="text-sm text-neutral-500 mb-6">or click to browse</p>
          <label className="swiss-button cursor-pointer inline-block">
            Choose File
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleUpload(e.target.files)}
              className="hidden"
            />
          </label>
        </>
      )}

      {(status === 'uploading' || status === 'processing') && (
        <div>
          <div className="w-8 h-8 border-2 border-neutral-300 border-t-neutral-900 dark:border-neutral-600 dark:border-t-neutral-100 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-lg">{progress}</p>
        </div>
      )}

      {status === 'success' && (
        <div>
          <svg 
            className="mx-auto mb-4 text-green-600" 
            xmlns="http://www.w3.org/2000/svg" 
            width="48" 
            height="48" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
          <p className="text-lg text-green-600">{progress}</p>
        </div>
      )}

      {status === 'error' && (
        <div>
          <p className="text-red-500 mb-4">{error}</p>
          <button 
            onClick={() => { setStatus('idle'); setError(''); }}
            className="swiss-button"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}
