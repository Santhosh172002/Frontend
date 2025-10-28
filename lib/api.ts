const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export interface TranscriptRequest {
  transcript: string
  company_name: string
  attendees: string
  date: string
}

export interface IcebreakerRequest {
  username: string
  role: string
  linkedin_bio: string
  deck_url: string
}

export interface FeedItem {
  id: string
  type: 'transcript' | 'icebreaker'
  title: string
  description: string
  date?: string
  analysis: any
  created_at: string
}

export async function analyzeTranscript(data: TranscriptRequest) {
  const response = await fetch(`${API_URL}/analyze_transcript`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error('Failed to analyze transcript')
  }

  return response.json()
}

export async function generateIcebreaker(data: IcebreakerRequest) {
  const response = await fetch(`${API_URL}/generate_icebreaker`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error('Failed to generate icebreaker')
  }

  return response.json()
}

export async function getFeed(): Promise<FeedItem[]> {
  const response = await fetch(`${API_URL}/feed`)
  
  if (!response.ok) {
    throw new Error('Failed to fetch feed')
  }

  const data = await response.json()
  return data.items
}

