# Asset Manager

AI-powered media library with semantic search capabilities. Built with Swiss Minimalism design aesthetic.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)

## Features

- **AI Image Analysis** - Automatic description and tag generation using Google Gemini
- **Semantic Search** - Search by meaning, not just keywords
- **Optimized Storage** - Auto-optimization via Cloudinary (WebP/AVIF)
- **Vector Database** - pgvector for fast similarity search
- **Swiss Minimalism UI** - Clean, left-aligned design with Inter typography

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Database | Supabase + pgvector |
| Storage | Cloudinary |
| AI | Google Gemini 2.5 Flash + text-embedding-004 |
| Deployment | Vercel |

## Getting Started

### Prerequisites

- Node.js 18+
- Supabase account
- Cloudinary account
- Google AI Studio API key

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/asset-manager.git
cd asset-manager
npm install
```

### 2. Setup Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Enable the `vector` extension: **Database → Extensions → vector**
3. Run the SQL schema in **SQL Editor**:

```sql
-- Copy contents from supabase/schema.sql
```

### 3. Setup Cloudinary

1. Create account at [cloudinary.com](https://cloudinary.com)
2. Get credentials from Dashboard

### 4. Setup Google Gemini

1. Get API key at [aistudio.google.com](https://aistudio.google.com)

### 5. Environment Variables

```bash
cp .env.local.example .env.local
```

Fill in your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
GEMINI_API_KEY=your_gemini_api_key
```

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home + Gallery
│   ├── upload/page.tsx       # Upload page
│   └── api/
│       ├── upload/           # Upload + AI processing
│       ├── search/           # Semantic search
│       └── assets/           # List assets
├── components/
│   ├── Header.tsx
│   ├── SearchBar.tsx
│   ├── AssetCard.tsx
│   ├── AssetModal.tsx
│   └── UploadDropzone.tsx
└── lib/
    ├── supabase.ts           # Database client
    ├── cloudinary.ts         # Media upload
    └── gemini.ts             # AI analysis + embeddings
```

## How It Works

```
Upload Image
    ↓
Cloudinary (optimize & store)
    ↓
Gemini Vision (analyze → description + tags)
    ↓
Gemini Embedding (text → 768d vector)
    ↓
Supabase pgvector (store metadata + vector)
    ↓
Semantic Search Ready
```

## License

MIT
