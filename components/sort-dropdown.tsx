/*
  SORT DROPDOWN COMPONENT
  
  Dropdown menu to sort resources by:
  - Latest First
  - Oldest First
  - A to Z
  - Z to A
  
  TO CUSTOMIZE: Add more sort options in the Select component
*/

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// Available sort options
export type SortOption = "latest" | "oldest" | "a-z" | "z-a"

interface SortDropdownProps {
  onSort: (value: SortOption) => void
  value: SortOption
}

export function SortDropdown({ onSort, value }: SortDropdownProps) {
  return (
    <Select value={value} onValueChange={onSort}>
      {/* Dropdown trigger button */}
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Sort by..." />
      </SelectTrigger>
      
      {/* Dropdown menu items */}
      <SelectContent>
        <SelectItem value="latest">Latest First</SelectItem>
        <SelectItem value="oldest">Oldest First</SelectItem>
        <SelectItem value="a-z">A to Z</SelectItem>
        <SelectItem value="z-a">Z to A</SelectItem>
      </SelectContent>
    </Select>
  )
}

/*
  TO ADD MORE SORT OPTIONS:
  
  1. Add new option to SortOption type:
     export type SortOption = "latest" | "oldest" | "a-z" | "z-a" | "popular"
  
  2. Add new SelectItem:
     <SelectItem value="popular">Most Popular</SelectItem>
  
  3. Add sorting logic in resources/page.tsx switch statement
*/

