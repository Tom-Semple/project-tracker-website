

// Main project type
export type Project = {
  id: string
  type: 'digital' | 'dirty'  // Add more types as needed
  title: string
  description: string
  thumbnail_url: string
  dateAdded: string                 // ISO date format
  category?: string
  tags: Array<string>                   // For search functionality
  markdownContent: string
}

// Collection of projects (if needed)
export type ProjectCollection = {
  [key: string]: Project
}

/*
  EXAMPLE PROJECT DATA:
  
  {
    "id": "intro-to-ai",
    "type": "digital",
    "title": "Introduction to AI",
    "description": "Learn the basics of artificial intelligence",
    "thumbnailUrl": "https://example.com/image.jpg",
    "dateAdded": "2024-03-15T10:00:00Z",
    "category": "Tutorials",
    "tags": ["ai", "beginner", "tutorial"],
    "markdownContent": "# AI Overview\n\nAI stands for..."
  }
*/

