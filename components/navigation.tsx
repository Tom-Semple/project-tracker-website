/*
  NAVIGATION BAR COMPONENT
  
  Features:
  - Sticky to top of page (follows you as you scroll)
  - Highlights the current page
  - Underline animation on hover and active page
  - Responsive design
  
  TO CUSTOMIZE:
  1. Edit the 'links' array to add/remove navigation items
  2. Edit the button text/link for the call-to-action button
*/

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from './ui/button'

export function Navigation() {
  // Get current page path to highlight active nav item
  const pathname = usePathname()

  /*
    NAVIGATION LINKS
    
    TO CUSTOMIZE: Add or remove links here
    Format: { href: '/page-url', label: 'Display Text' }
  */
  const links = [
    { href: '/', label: 'Home' },
    { href: '/resources', label: 'Resources' }
  ]

  return (
    /* 
      Header container with:
      - sticky top-0: Stays at top when scrolling
      - z-50: Appears above other content
      - backdrop-blur: Blurs background content
      - border-b: Bottom border for separation
    */
    <header className="sticky top-0 z-50 w-full border-b border-border/10 bg-background/50 backdrop-blur supports-[backdrop-filter]:bg-background/20">
      <div className="container flex h-16 items-center justify-between">
        
        {/* LEFT SIDE: Main navigation links */}
        <nav className="flex items-center space-x-8">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "relative py-4 text-sm font-medium transition-colors hover:text-foreground/80",
                // Highlight current page
                pathname === href ? "text-foreground" : "text-foreground/60",
                "group"
              )}
            >
              {label}
              
              {/* Underline indicator - shows on active page and hover */}
              <span
                className={cn(
                  "absolute inset-x-0 -bottom-[1px] h-0.5 bg-foreground transition-opacity",
                  // Full opacity if active, fade in on hover
                  pathname === href ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                )}
              />
            </Link>
          ))}
        </nav>

        {/* 
          RIGHT SIDE: Call-to-action button 
          
          TO CUSTOMIZE:
          - Change href to your desired link
          - Change button text
          - Remove this section if you don't need a CTA button
        */}
        <Button asChild variant="outline">
          <Link href="/resources">Browse Resources</Link>
        </Button>
      </div>
    </header>
  )
}

/*
  STYLING NOTES:
  
  The navigation uses these key Tailwind classes:
  - sticky top-0: Makes navbar stick to top when scrolling
  - backdrop-blur: Creates frosted glass effect
  - bg-background/50: Semi-transparent background
  - transition-colors: Smooth color changes on hover
  - group and group-hover: Allows child elements to react to parent hover
  
  The underline effect:
  - Uses an absolutely positioned <span>
  - Opacity changes based on active state and hover
  - Positioned at -bottom-[1px] to sit at bottom of link
*/

