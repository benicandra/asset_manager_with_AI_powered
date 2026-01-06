import { NextRequest, NextResponse } from 'next/server';
import { uploadToCloudinary, getThumbnailUrl } from '@/lib/cloudinary';
import { analyzeImage, generateEmbedding } from '@/lib/gemini';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  const encoder = new TextEncoder();
  
  const stream = new ReadableStream({
    async start(controller) {
      const send = (data: object) => {
        controller.enqueue(encoder.encode(JSON.stringify(data) + '\n'));
      };

      try {
        const formData = await request.formData();
        const file = formData.get('file') as File;
        
        if (!file) {
          send({ error: 'No file provided' });
          controller.close();
          return;
        }

        send({ status: 'Uploading to Cloudinary...' });
        
        const buffer = Buffer.from(await file.arrayBuffer());
        const cloudinaryResult = await uploadToCloudinary(buffer, file.name);
        
        send({ status: 'Analyzing image with AI...' });
        
        const analysis = await analyzeImage(cloudinaryResult.secure_url);
        
        send({ status: 'Generating embeddings...' });
        
        const embeddingText = `${analysis.description} ${analysis.tags.join(' ')}`;
        const embedding = await generateEmbedding(embeddingText);
        
        send({ status: 'Saving to database...' });
        
        const thumbnailUrl = getThumbnailUrl(cloudinaryResult.public_id);
        
        const { error: dbError } = await supabase.from('assets').insert({
          cloudinary_id: cloudinaryResult.public_id,
          cloudinary_url: cloudinaryResult.secure_url,
          thumbnail_url: thumbnailUrl,
          filename: file.name,
          file_type: cloudinaryResult.format,
          file_size: cloudinaryResult.bytes,
          width: cloudinaryResult.width,
          height: cloudinaryResult.height,
          description: analysis.description,
          tags: analysis.tags,
          embedding: embedding,
        });

        if (dbError) {
          throw new Error(dbError.message);
        }

        send({ status: 'Complete!', success: true });
      } catch (err) {
        send({ error: err instanceof Error ? err.message : 'Upload failed' });
      } finally {
        controller.close();
      }
    },
  });

  return new NextResponse(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
    },
  });
}
