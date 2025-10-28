# Frontend - Transcript AI

Next.js 14 application with App Router, TypeScript, and TailwindCSS.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp env.example .env.local
# Edit .env.local with your Supabase credentials
```

3. Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Pages

- `/` - Feed showing all analyzed transcripts and icebreakers
- `/transcript` - Form to upload and analyze a transcript
- `/icebreaker` - Form to generate LinkedIn icebreakers

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Environment Variables

Create a `.env.local` file with:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Features

- **Feed Page**: Displays all analyzed transcripts and icebreakers
- **Transcript Analysis**: Upload transcripts and get AI-powered insights
- **Icebreaker Generator**: Generate LinkedIn outreach content based on bio and pitch deck
- **Real-time Updates**: Feed automatically refreshes after submitting new analysis

## Backend Integration

The frontend communicates with the FastAPI backend running on `http://localhost:8000`. Make sure the backend is running before using the application.
