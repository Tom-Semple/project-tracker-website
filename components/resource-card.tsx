/*
  RESOURCE CARD COMPONENT
  
  Displays a single resource as a clickable card with:
  - Image thumbnail
  - Title
  - Description
  - Hover effect (image zooms slightly)
  
  Used on the resources page to display a grid of resources.
*/

import { Card } from "@/components/ui/card"
import { Resource } from "@/types/resources"
import Image from "next/image"
import Link from "next/link"

// Type: Only needs id, title, description, imageUrl for display
type ResourceCardProps = Pick<Resource, 'id' | 'title' | 'description' | 'imageUrl'>

export function ResourceCard({
  id,
  title,
  description,
  imageUrl,
}: ResourceCardProps) {
  return (
    /* Link wrapper - entire card is clickable */
    <Link href={`/resources/${id}`}>
      <Card className="group overflow-hidden border-border/10 bg-background/40 backdrop-blur-sm hover:border-accent/50 transition-all">
        
        {/* Image container - 16:9 aspect ratio */}
        <div className="aspect-video relative overflow-hidden">
          <Image
            src={imageUrl}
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

/*
  STYLING EXPLAINED:
  
  - group: Marks container for group hover effects
  - overflow-hidden: Clips image zoom effect
  - aspect-video: Maintains 16:9 aspect ratio for images
  - group-hover:scale-105: Image zooms 5% on card hover
  - transition-transform: Smooth zoom animation
  - hover:border-accent/50: Border color changes on hover
*/

