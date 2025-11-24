/*
  RESOURCES PAGE - Full search and filter functionality
  
  Features:
  - Fetches projects from Cloudflare R2 via API
  - Search by title, description, tags, category
  - Sort by date (latest/oldest) or alphabetically (A-Z/Z-A)
  - Filter by type (YouTube, AI, Tool)
  - Infinite scroll pagination
  - Loading skeletons
  
  SETUP REQUIRED:
  1. Set NEXT_PUBLIC_API_URL in your .env.local file
  2. Backend should serve projects at /api/projects endpoint
*/

'use client'

import { ProjectCard } from "@/components/project-card"
import { Input } from "@/components/ui/input"
import { useState, useEffect } from "react"
import { SortDropdown, SortOption } from "@/components/sort-dropdown"
import { TypeFilter, ProjectType } from "@/components/type-filter"
import { Skeleton } from "@/components/ui/skeleton"
import InfiniteScroll from 'react-infinite-scroll-component'
import { fetchProjects, Project } from "@/lib/api"

// How many projects to show per "page" of infinite scroll
const ITEMS_PER_PAGE = 6

export default function ProjectsPage() {
  // State management
  const [searchQuery, setSearchQuery] = useState("")
  const [sortOption, setSortOption] = useState<SortOption>("latest")
  const [typeFilter, setTypeFilter] = useState<ProjectType>("all")
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [displayedItems, setDisplayedItems] = useState(ITEMS_PER_PAGE)

  // Fetch projects from API when component mounts
  useEffect(() => {
    const loadProjects = async () => {
      try {
        setIsLoading(true)
        const data = await fetchProjects()
        setProjects(data)
        setError(null)
      } catch (err) {
        setError('Failed to load projects. Please try again later.')
        console.error('Error loading projects:', err)
      } finally {
        setIsLoading(false)
      }
    }

    loadProjects()
  }, [])

  // Filter and sort logic
  const filteredAndSortedProjects = projects
    // STEP 1: Filter by type and search query
    .filter(project => {
      // Type filter (all, youtube, ai, tool)
      if (typeFilter !== 'all' && project.type !== typeFilter) {
        return false
      }

      // Search filter - checks title, description, tags, category
      const searchLower = searchQuery.toLowerCase()
      return (
        project.title.toLowerCase().includes(searchLower) ||
        project.description.toLowerCase().includes(searchLower) ||
        project.tags?.some(tag => tag.toLowerCase().includes(searchLower)) ||
        project.category?.toLowerCase().includes(searchLower)
      )
    })
    // STEP 2: Sort by selected option
    .sort((a, b) => {
      switch (sortOption) {
        case "latest":
          return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
        case "oldest":
          return new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime()
        case "a-z":
          return a.title.localeCompare(b.title)
        case "z-a":
          return b.title.localeCompare(a.title)
        default:
          return 0
      }
    })

  // Get only the items to display (for infinite scroll)
  const currentProjects = filteredAndSortedProjects.slice(0, displayedItems)
  
  // Load more items when user scrolls to bottom
  const loadMore = () => {
    setDisplayedItems(prev => prev + ITEMS_PER_PAGE)
  }

  return (
    <div className="container py-12">
      <div className="space-y-8">
        
        {/* HEADER SECTION */}
        <div>
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Projects
          </h1>
          <p className="mt-2 text-muted-foreground">
            Have a look at the projects that I have worked on.
          </p>
        </div>

        {/* SEARCH, SORT, AND FILTER CONTROLS */}
        <div className="space-y-4">
          {/* Search bar and sort dropdown */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search input */}
            <Input
              type="search"
              placeholder="Search projects by title, description, or tags... 🔎"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setDisplayedItems(ITEMS_PER_PAGE) // Reset pagination
              }}
              className="flex-1"
            />
            {/* Sort dropdown */}
            <SortDropdown 
              value={sortOption} 
              onSort={(option) => {
                setSortOption(option)
                setDisplayedItems(ITEMS_PER_PAGE)
              }} 
            />
          </div>
          
          {/* Type filter buttons */}
          <TypeFilter 
            value={typeFilter} 
            onChange={(type) => {
              setTypeFilter(type)
              setDisplayedItems(ITEMS_PER_PAGE)
            }}
          />
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="text-center text-red-500 py-4">
            {error}
          </div>
        )}

        {/* LOADING STATE - Shows skeleton placeholders while fetching */}
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="space-y-4 p-6 border rounded-lg">
                <Skeleton className="aspect-video w-full rounded-lg" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        ) : (
          /* RESOURCE GRID - Shows actual projects */
          <InfiniteScroll
            dataLength={currentProjects.length}
            next={loadMore}
            hasMore={currentProjects.length < filteredAndSortedProjects.length}
            loader={
              <div className="text-center py-4 text-muted-foreground">
                Loading more projects...
              </div>
            }
            endMessage={
              <div className="text-center py-4 text-muted-foreground">
                {currentProjects.length > 0 
                  ? "That's all the projects!" 
                  : "No projects found matching your search."}
              </div>
            }
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {currentProjects.map((project) => (
              <ProjectCard
                key={project.id}
                id={project.id}
                title={project.title}
                description={project.description}
                thumbnail_url={project.thumbnail_url}
              />
            ))}
          </InfiniteScroll>
        )}
      </div>
    </div>
  )
}

/*
  HOW TO CUSTOMIZE:
  
  1. Change items per page:
     Edit ITEMS_PER_PAGE at the top
  
  2. Change grid layout:
     Edit "sm:grid-cols-2 lg:grid-cols-3" to:
     - "sm:grid-cols-1 lg:grid-cols-2" for fewer columns
     - "sm:grid-cols-3 lg:grid-cols-4" for more columns
  
  3. Modify search behavior:
     Edit the .filter() logic around line 60
  
  4. Add more filter options:
     Create new filter components like TypeFilter
  
  5. Change sort options:
     Edit SortDropdown component
*/

