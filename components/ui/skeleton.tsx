/*
  SKELETON COMPONENT
  
  Loading placeholder that shows while content is being fetched.
  Creates a pulsing animation effect.
  
  USAGE:
  <Skeleton className="h-12 w-full" />
  <Skeleton className="h-4 w-[200px]" />
*/

import { cn } from "@/lib/utils"

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

export { Skeleton }

