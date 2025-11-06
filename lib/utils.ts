/*
  UTILITY FUNCTIONS
  
  Helper functions used throughout the application.
*/

import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/*
  cn() - Combines and merges Tailwind CSS classes
  
  Usage:
  cn("text-red-500", "bg-blue-500") 
  // Returns: "text-red-500 bg-blue-500"
  
  cn("text-red-500", condition && "font-bold")
  // Returns: "text-red-500 font-bold" if condition is true
  
  Why use this?
  - Handles conditional classes
  - Resolves conflicting Tailwind classes
  - Merges class strings properly
*/
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/*
  formatDate() - Converts ISO date string to readable format
  
  Usage:
  formatDate("2024-03-15T10:00:00Z")
  // Returns: "March 15, 2024"
  
  TO CUSTOMIZE: Edit the options object
*/
export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

/*
  ADD YOUR OWN UTILITY FUNCTIONS HERE
  
  Example - Truncate text:
  
  export function truncate(text: string, length: number): string {
    if (text.length <= length) return text;
    return text.slice(0, length) + '...';
  }
  
  Example - Slug generator:
  
  export function slugify(text: string): string {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
*/

