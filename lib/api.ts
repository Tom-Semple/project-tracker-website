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

import { Project } from '@/types/projects';

// Base API URL from environment variable
// Falls back to localhost if not set
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8787';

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

// Project type is imported from @/types/projects
export type { Project };

/* ============================================
   API FUNCTIONS
   ============================================ */

/*
  FETCH ALL RESOURCES
  
  GET /api/resources
  Returns array of all resources
*/
export async function fetchProjects(): Promise<Project[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/projects`, fetchConfig);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    
    return response.json();
  } catch (error) {
    console.error('Error fetching projects:', error);
    throw error;
  }
}

/*
  FETCH SINGLE PROJECT BY ID
  
  GET /api/projects/:id
  Returns a single project object
*/
export async function fetchProjectById(id: string): Promise<Project> {
  try {
    console.log(`Fetching project from ${API_BASE_URL}/api/projects/${id}`);
    const response = await fetch(`${API_BASE_URL}/api/projects/${id}`);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      
      if (response.status === 404) {
        throw new Error('Project not found');
      }
      
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data) {
      throw new Error('No data received from server');
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching project by ID:', error);
    throw error;
  }
}

/*
  TO ADD MORE API FUNCTIONS:
  
  Example - Create a new project:
  
  export async function createProject(project: Omit<Project, 'id'>): Promise<Project> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/projects`, {
        ...fetchConfig,
        method: 'POST',
        body: JSON.stringify(resource)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return response.json();
    } catch (error) {
      console.error('Error creating project:', error);
      throw error;
    }
  }
*/

