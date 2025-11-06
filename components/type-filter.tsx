/*
  TYPE FILTER COMPONENT
  
  Button group to filter resources by type:
  - All (no filter)
  - AI (AI-related resources)
  - YouTube (video content)
  - Tools (software/tools)
  
  TO CUSTOMIZE: Add or remove filter types
*/

import { Button } from "@/components/ui/button"

// Available resource types
export type ResourceType = 'all' | 'youtube' | 'ai' | 'tool'

interface TypeFilterProps {
  value: ResourceType
  onChange: (type: ResourceType) => void
}

export function TypeFilter({ value, onChange }: TypeFilterProps) {
  return (
    <div className="flex gap-2">
      {/* 
        Each button:
        - Shows 'default' style when selected
        - Shows 'outline' style when not selected
      */}
      
      <Button
        variant={value === 'all' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onChange('all')}
      >
        All
      </Button>
      
      <Button
        variant={value === 'ai' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onChange('ai')}
      >
        AI
      </Button>
      
      <Button
        variant={value === 'youtube' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onChange('youtube')}
      >
        YouTube
      </Button>
      
      <Button
        variant={value === 'tool' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onChange('tool')}
      >
        Tools
      </Button>
    </div>
  )
}

/*
  TO ADD MORE FILTER TYPES:
  
  1. Add new type to ResourceType:
     export type ResourceType = 'all' | 'youtube' | 'ai' | 'tool' | 'article'
  
  2. Add new Button:
     <Button
       variant={value === 'article' ? 'default' : 'outline'}
       size="sm"
       onClick={() => onChange('article')}
     >
       Articles
     </Button>
  
  3. Make sure your Resource type in types/resources.ts includes the new type
*/

