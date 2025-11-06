/*
  ROOT LAYOUT - Wraps all pages in the application
  
  This component provides:
  - HTML structure
  - Font configuration
  - Navigation bar (appears on all pages)
  - Footer (appears on all pages)
  - Error boundary for error handling
  
  Don't delete this file - it's required by Next.js!
*/

import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ErrorBoundary } from '@/components/error-boundary'
import './globals.css'

// Initialize Inter font - Google's modern sans-serif font
const inter = Inter({ subsets: ['latin'] })

// Viewport configuration (theme color in browser UI)
export const viewport: Viewport = {
  themeColor: '#1a4c45',
}

// Metadata for SEO and social sharing
// TO CUSTOMIZE: Change these values to match your site
export const metadata: Metadata = {
  title: {
    default: 'Tom\'s Journal',
    template: '%s | Tom\'s Journal'  // Template for page titles
  },
  description: 'This is where Tom tracks what he has done every day.',
  icons: {
    icon: '/favicon.ico',
  },
}

/*
  Main Layout Component
  
  Structure:
  - <html> with smooth scrolling
  - <body> with flex layout (pushes footer to bottom)
  - <Navigation> - Sticky header
  - <main> - Page content goes here (via {children})
  - <Footer> - Bottom links
*/
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        {/* Navigation bar - appears at top of all pages */}
        <Navigation />
        
        {/* Error boundary catches React errors and shows fallback UI */}
        <ErrorBoundary>
          {/* Main content area - flex-grow pushes footer down */}
          <main className="flex-grow">
            {children}
          </main>
        </ErrorBoundary>
        
        {/* Footer - appears at bottom of all pages */}
        <Footer />
      </body>
    </html>
  )
}

