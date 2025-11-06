/*
  FOOTER COMPONENT
  
  Simple footer with navigation links and contact
  
  TO CUSTOMIZE:
  - Edit links to match your pages
  - Change email address
  - Add social media icons
*/

import Link from "next/link"
import { Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full border-t border-border/10 bg-background">
      <div className="container flex items-center justify-center py-6">
        <nav className="flex items-center gap-8 text-sm">
          
          {/* Site name/logo */}
          <Link href="/" className="text-muted-foreground hover:text-foreground font-bold">
            Your Site Name
          </Link>
          
          {/* 
            FOOTER LINKS
            TO CUSTOMIZE: Edit these to match your navigation
          */}
          <Link href="/resources" className="text-muted-foreground hover:text-foreground">
            Resources
          </Link>
          
          {/* 
            EMAIL LINK WITH ICON
            TO CUSTOMIZE: Change the email address
          */}
          <a 
            href="mailto:your@email.com" 
            className="text-muted-foreground hover:text-foreground"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </nav>
      </div>
    </footer>
  )
}

/*
  TO ADD MORE FOOTER SECTIONS:
  
  You can expand the footer with multiple rows:
  
  <footer className="w-full border-t border-border/10 bg-background">
    <div className="container py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold mb-4">Column 1</h3>
          <ul className="space-y-2">
            <li><Link href="/">Link 1</Link></li>
          </ul>
        </div>
        <div>Column 2...</div>
        <div>Column 3...</div>
      </div>
    </div>
  </footer>
*/

