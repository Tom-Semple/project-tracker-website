/*
  RESOURCE CARD COMPONENT
  
  Displays a single project as a clickable card with:
  - Image thumbnail
  - Title
  - Description
  - Hover effect (image zooms slightly)
  
  Used on the projects page to display a grid of projects.
*/

import { Card } from "@/components/ui/card"
import { Project } from "@/types/projects"
import Image from "next/image"
import Link from "next/link"

// Type: Only needs id, title, description, thumbnailUrl for display
type ProjectCardProps = Pick<Project, 'id' | 'title' | 'description' | 'thumbnail_url'>

export function ProjectCard({
  id,
  title,
  description,
  thumbnail_url,  
}: ProjectCardProps) {
  return (
    /* Link wrapper - entire card is clickable */
    <Link href={`/projects/${id}`}>
      <Card className="group overflow-hidden border-border/10 bg-background/40 backdrop-blur-sm hover:border-accent/50 transition-all">
        
        {/* Image container - 16:9 aspect ratio */}
        <div className="aspect-video relative overflow-hidden">
          <Image
            src={thumbnail_url || "https://tomsemple.uk/tester-directory/231A2E35-8DDD-461A-8073-F880989F7519_1_105_c.jpeg"}
            alt={title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
        </div>
        
        {/* Text content */}
        <div className="space-y-2 p-4">
          <h3 className="font-bold text-xl leading-tight">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </Card>
    </Link>
  )
}
<Image src="https://tomsemple.uk/project-images/IMG_2611.jpeg" alt="Test" width={100} height={100} />
/*
  STYLING EXPLAINED:
  
  - group: Marks container for group hover effects
  - overflow-hidden: Clips image zoom effect
  - aspect-video: Maintains 16:9 aspect ratio for images
  - group-hover:scale-105: Image zooms 5% on card hover
  - transition-transform: Smooth zoom animation
  - hover:border-accent/50: Border color changes on hover
*/

