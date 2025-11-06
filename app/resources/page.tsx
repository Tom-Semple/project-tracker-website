/*
  RESOURCES PAGE - Full search and filter functionality
  
  Features:
  - Fetches resources from Cloudflare R2 via API
  - Search by title, description, tags, category
  - Sort by date (latest/oldest) or alphabetically (A-Z/Z-A)
  - Filter by type (YouTube, AI, Tool)
  - Infinite scroll pagination
  - Loading skeletons
  
  SETUP REQUIRED:
  1. Set NEXT_PUBLIC_API_URL in your .env.local file
  2. Backend should serve resources at /api/resources endpoint
*/

'use client'

import { ResourceCard } from "@/components/resource-card"
import { Input } from "@/components/ui/input"
import { useState, useEffect } from "react"
import { SortDropdown, SortOption } from "@/components/sort-dropdown"
import { TypeFilter, ResourceType } from "@/components/type-filter"
import { fetchResources, type Resource } from "@/lib/api"
import { Skeleton } from "@/components/ui/skeleton"
import InfiniteScroll from 'react-infinite-scroll-component'

// How many resources to show per "page" of infinite scroll
const ITEMS_PER_PAGE = 6

export default function ResourcesPage() {
  // State management
  const [searchQuery, setSearchQuery] = useState("")
  const [sortOption, setSortOption] = useState<SortOption>("latest")
  const [typeFilter, setTypeFilter] = useState<ResourceType>("all")
  const [resources, setResources] = useState<Resource[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [displayedItems, setDisplayedItems] = useState(ITEMS_PER_PAGE)

  // Fetch resources from API when component mounts
  useEffect(() => {
    const loadResources = async () => {
      try {
        setIsLoading(true)
        const data = await fetchResources()
        setResources(data)
        setError(null)
      } catch (err) {
        setError('Failed to load resources. Please try again later.')
        console.error('Error loading resources:', err)
      } finally {
        setIsLoading(false)
      }
    }

    loadResources()
  }, [])

  // Filter and sort logic
  const filteredAndSortedResources = resources
    // STEP 1: Filter by type and search query
    .filter(resource => {
      // Type filter (all, youtube, ai, tool)
      if (typeFilter !== 'all' && resource.type !== typeFilter) {
        return false
      }

      // Search filter - checks title, description, tags, category
      const searchLower = searchQuery.toLowerCase()
      return (
        resource.title.toLowerCase().includes(searchLower) ||
        resource.description.toLowerCase().includes(searchLower) ||
        resource.tags?.some(tag => tag.toLowerCase().includes(searchLower)) ||
        resource.category?.toLowerCase().includes(searchLower)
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
  const currentResources = filteredAndSortedResources.slice(0, displayedItems)
  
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
            Resources
          </h1>
          <p className="mt-2 text-muted-foreground">
            Browse and search through all resources
          </p>
        </div>

        {/* SEARCH, SORT, AND FILTER CONTROLS */}
        <div className="space-y-4">
          {/* Search bar and sort dropdown */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search input */}
            <Input
              type="search"
              placeholder="Search resources by title, description, or tags... 🔎"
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
          /* RESOURCE GRID - Shows actual resources */
          <InfiniteScroll
            dataLength={currentResources.length}
            next={loadMore}
            hasMore={currentResources.length < filteredAndSortedResources.length}
            loader={
              <div className="text-center py-4 text-muted-foreground">
                Loading more resources...
              </div>
            }
            endMessage={
              <div className="text-center py-4 text-muted-foreground">
                {currentResources.length > 0 
                  ? "That's all the resources!" 
                  : "No resources found matching your search."}
              </div>
            }
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {currentResources.map((resource) => (
              <ResourceCard
                key={resource.id}
                id={resource.id}
                title={resource.title}
                description={resource.description}
                imageUrl={resource.imageUrl}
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

