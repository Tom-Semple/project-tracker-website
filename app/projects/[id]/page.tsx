'use client'

import { notFound } from 'next/navigation'
import { fetchProjectById, type Project } from '@/lib/api'
import { useState, useEffect } from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent } from '@/components/ui/card'
import Image from 'next/image'
import { formatDate } from '@/lib/utils'

export default function ProjectDetails({ params }: { params: { id: string } }) {
  const [project, setProject] = useState<Project | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadProject = async () => {
      try {
        setIsLoading(true)
        const data = await fetchProjectById(params.id)
        setProject(data)
        setError(null)
      } catch (err) {
        setError('Failed to load project details. Please try again later.')
        console.error('Error loading project:', err)
      } finally {
        setIsLoading(false)
      }
    }

    loadProject()
  }, [params.id])

  // Show error state
  if (error) {
    return (
      <div className="container py-12">
        <div className="text-center space-y-4">
          <p className="text-red-500">{error}</p>
          <button
            onClick={() => window.history.back()}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Go back
          </button>
        </div>
      </div>
    )
  }

  // Show loading state
  if (isLoading) {
    return (
      <div className="container py-12">
        <Card>
          <CardContent className="p-6">
            {/* Title and Thumbnail Row Skeleton */}
            <div className="flex gap-6 items-start mb-4">
              {/* Title Section Skeleton */}
              <div className="flex-1">
                <Skeleton className="h-12 w-3/4" />
              </div>
              
              {/* Thumbnail Section Skeleton */}
              <div className="flex-shrink-0 w-48 h-32">
                <Skeleton className="h-full w-full rounded-md" />
              </div>
            </div>

            {/* Date Skeleton */}
            <div className="mb-4">
              <Skeleton className="h-4 w-32" />
            </div>

            {/* Description Skeleton */}
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!project) {
    return notFound()
  }

  return (
    <div className="container py-12">
      <Card>
        <CardContent className="p-6">
          {/* Title and Thumbnail Row */}
          <div className="flex gap-6 items-start mb-4">
            {/* Title Section */}
            <div className="flex-1">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                {project.title}
              </h1>
            {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </div>
            
            {/* Thumbnail Section */}
            <div className="flex-shrink-0 w-48 h-32 relative rounded-md overflow-hidden border">
              <Image
                preload={true}
                src={project.thumbnail_url}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 192px"
              />
            </div>
          </div>

          {/* Date, Tags and Category Row*/}
          <div className="flex gap-6 justify-between">

            {/* Category/Type */}
            <div>
              <p className="text-xs text-muted-foreground mb-2">Type</p>
              <span className="inline-flex items-center rounded-full border border-border/50 bg-muted/50 px-3 py-1 text-xs font-medium text-foreground capitalize">
                {project.type === 'dirty' ? 'Dirty' : 'Digital'}
              </span>
            </div>

            {/* Tags */}
            <div>
              <p className="text-xs text-muted-foreground mb-2">Tags</p>
              <div className="flex flex-wrap gap-2">
                {project.tags?.map((tag) => (
                  <span key={tag} className="inline-flex items-center rounded-full border border-border/50 bg-muted/50 px-3 py-1 text-xs font-medium text-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Date */}
            <div>
              <p className="text-xs text-muted-foreground mb-2">Published</p>
              <p className="text-sm font-medium">
                {formatDate(project.dateAdded)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
