/*
  API CONFIGURATION & FUNCTIONS
  
  Handles all communication with your backend/Cloudflare R2 bucket.
  
  SETUP:
  1. Create a .env.local file in project root
  2. Add: NEXT_PUBLIC_API_URL=https://your-api-url.com
  
  Your backend should provide these endpoints:
  - GET /api/resources - Returns array of all resources
  - GET /api/resources/:id - Returns single resource by ID
*/

// Base API URL from environment variable
// Falls back to localhost if not set
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Default fetch configuration
const fetchConfig: RequestInit = {
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  mode: 'cors',
  cache: 'no-cache'
};

/* ============================================
   TYPE DEFINITIONS
   ============================================ */

// Single content item within a resource tab
export interface ResourceContentItem {
  type: 'text' | 'file' | 'video' | 'image';
  content: string;
  title?: string;
  description?: string;
  url?: string;
  width?: number;
  height?: number;
  thumbnail?: string;
}

// A tab within a resource (resources can have multiple tabs)
export interface ResourceTab {
  id: string;
  title: string;
  description?: string;
  content: ResourceContentItem[];
}

// Main resource object
export interface Resource {
  id: string;
  type: 'youtube' | 'ai' | 'tool';  // Type for filtering
  title: string;
  description: string;
  imageUrl: string;
  dateAdded: string;               // ISO date string
  category?: string;
  tags?: string[];                 // For search functionality
  tabs: ResourceTab[];
}

/* ============================================
   API FUNCTIONS
   ============================================ */

/*
  FETCH ALL RESOURCES
  
  GET /api/resources
  Returns array of all resources
*/
export async function fetchResources(): Promise<Resource[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/resources`, fetchConfig);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    
    return response.json();
  } catch (error) {
    console.error('Error fetching resources:', error);
    throw error;
  }
}

/*
  FETCH SINGLE RESOURCE BY ID
  
  GET /api/resources/:id
  Returns a single resource object
*/
export async function fetchResourceById(id: string): Promise<Resource> {
  try {
    console.log(`Fetching resource from ${API_BASE_URL}/api/resources/${id}`);
    const response = await fetch(`${API_BASE_URL}/api/resources/${id}`);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      
      if (response.status === 404) {
        throw new Error('Resource not found');
      }
      
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data) {
      throw new Error('No data received from server');
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching resource by ID:', error);
    throw error;
  }
}

/*
  TO ADD MORE API FUNCTIONS:
  
  Example - Create a new resource:
  
  export async function createResource(resource: Omit<Resource, 'id'>): Promise<Resource> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/resources`, {
        ...fetchConfig,
        method: 'POST',
        body: JSON.stringify(resource)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return response.json();
    } catch (error) {
      console.error('Error creating resource:', error);
      throw error;
    }
  }
*/

