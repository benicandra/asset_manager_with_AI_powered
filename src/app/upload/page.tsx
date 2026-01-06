import { Header } from '@/components/Header';
import { UploadDropzone } from '@/components/UploadDropzone';

export default function UploadPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      <section className="swiss-container py-12 md:py-18">
        <h1 className="text-display mb-4">Upload Asset</h1>
        <p className="text-lg text-neutral-500 dark:text-neutral-400 mb-12 max-w-xl">
          Upload an image and our AI will automatically analyze it, 
          generate descriptions, and make it searchable by meaning.
        </p>
        
        <div className="max-w-2xl">
          <UploadDropzone />
          
          <div className="mt-8 p-6 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <h2 className="text-sm font-medium mb-4">How it works</h2>
            <ol className="space-y-3 text-sm text-neutral-600 dark:text-neutral-400">
              <li className="flex gap-3">
                <span className="font-medium text-neutral-900 dark:text-neutral-100">1.</span>
                Your image is uploaded to Cloudinary for optimized storage
              </li>
              <li className="flex gap-3">
                <span className="font-medium text-neutral-900 dark:text-neutral-100">2.</span>
                Gemini Vision AI analyzes the content and generates descriptions
              </li>
              <li className="flex gap-3">
                <span className="font-medium text-neutral-900 dark:text-neutral-100">3.</span>
                Text embeddings are created for semantic search capability
              </li>
              <li className="flex gap-3">
                <span className="font-medium text-neutral-900 dark:text-neutral-100">4.</span>
                Everything is stored in Supabase with vector indexing
              </li>
            </ol>
          </div>
        </div>
      </section>
    </main>
  );
}
