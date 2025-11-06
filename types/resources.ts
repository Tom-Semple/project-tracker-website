/*
  RESOURCE TYPE DEFINITIONS
  
  TypeScript types for the resource data structure.
  These match the data from your Cloudflare R2 bucket.
  
  TO CUSTOMIZE: Edit these types to match your data structure
*/

// Single content item within a resource tab
export type ResourceContentItem = {
  type: 'text' | 'file' | 'video' | 'image'
  content: string        // For text: markdown content. For others: URL
  title?: string
  description?: string
  url?: string           // Download/external link
  width?: number         // For images/videos
  height?: number        // For images/videos
  thumbnail?: string     // Thumbnail URL for videos
}

// A tab within a resource (resources can have multiple tabs)
export type ResourceTab = {
  id: string
  title: string
  description?: string
  content: ResourceContentItem[]
}

// Main resource type
export type Resource = {
  id: string
  type: 'youtube' | 'ai' | 'tool'  // Add more types as needed
  title: string
  description: string
  imageUrl: string
  tabs: ResourceTab[]
  dateAdded: string                 // ISO date format
  category?: string
  tags?: string[]                   // For search functionality
}

// Collection of resources (if needed)
export type ResourceCollection = {
  [key: string]: Resource
}

/*
  EXAMPLE RESOURCE DATA:
  
  {
    "id": "intro-to-ai",
    "type": "ai",
    "title": "Introduction to AI",
    "description": "Learn the basics of artificial intelligence",
    "imageUrl": "https://example.com/image.jpg",
    "dateAdded": "2024-03-15T10:00:00Z",
    "category": "Tutorials",
    "tags": ["ai", "beginner", "tutorial"],
    "tabs": [
      {
        "id": "overview",
        "title": "Overview",
        "content": [
          {
            "type": "text",
            "content": "# AI Overview\n\nAI stands for..."
          }
        ]
      }
    ]
  }
*/

