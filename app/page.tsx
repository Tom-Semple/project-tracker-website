/*
  HOME PAGE TEMPLATE
  
  This is a starter template with the styling structure in place.
  Replace the placeholder content with your own text and images.
  
  Structure:
  1. Hero banner image
  2. Hero content (heading + profile image + buttons)
  3. Tabs section with different content areas
*/

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import Image from "next/image"
import ReactMarkdown from 'react-markdown'

// CUSTOMIZE: Replace these with your content
// You can use Markdown formatting (# for headers, ** for bold, etc.)
const tab1Content = `
## Your First Tab Title

Add your content here. You can use:
- Bullet points
- **Bold text**
- *Italic text*
- [Links](https://example.com)

Delete this placeholder and add your own content!
`

const tab2Content = `
## Your Second Tab Title

More content goes here.
`

const tab3Content = `
## Your Third Tab Title

Even more content!
`

export default function Home() {
  return (
    <div>
      {/* 
        HERO BANNER IMAGE
        
        TO CUSTOMIZE:
        1. Replace '/Stars.jpg' with your image path
        2. Place your image in the /public folder
        3. Adjust h-[40vh] to change height (40vh = 40% of viewport height)
        4. The -mt-[64px] makes the image start behind the navbar
      */}
      <div className="relative w-full h-[40vh] -mt-[64px] overflow-hidden">
        <Image
          src="/Stars.jpg"
          alt="Hero background"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* 
        HERO CONTENT SECTION
        
        Contains your main heading, description, and profile image
      */}
      <section className="relative w-full py-8 md:py-10 mt-[64px]">
        <div className="container px-4 md:px-6">
          {/* Flex container - stacks vertically on mobile, horizontally on desktop */}
          <div className="flex flex-col-reverse md:flex-row items-center md:items-start md:justify-between gap-8">
            
            {/* TEXT CONTENT */}
            <div className="space-y-6 w-full md:max-w-[70%] pt-4 md:pt-0">
              <div className="space-y-2">
                {/* 
                  MAIN HEADING
                  TO CUSTOMIZE: Replace the text between the <h1> tags
                */}
                <h1 className="text-2xl font-bold tracking-tighter text-center md:text-left sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Tom's Journal
                </h1>
                
                {/* 
                  SUBTITLE
                  TO CUSTOMIZE: Replace the text between the <h2> tags
                */}
                <h2 className="text-lg font-bold tracking-tighter text-center md:text-left sm:text-2xl md:text-xl lg:text-2xl/none">
                  This website is where Tom tracks what he has done every day.
                </h2>
                
                {/* 
                  DESCRIPTION
                  TO CUSTOMIZE: Replace the markdown text or delete this section
                */}
                <div className="text-center md:text-left text-muted-foreground py-3 md:py-5 md:text-xl prose prose-invert max-w-none">
                  <p>This site is for 3 main reasons. </p>
                  <p>1 - A collection for me to look back on, and remember everything that I have done.</p>
                  <p>2 - A place for other people to look at my skills, projects and achievements for a variety of reasons.</p>
                  <p>3 - To give nosy people that look up my email domain something to look at.</p>
                </div>
              </div>
              
              {/* 
                CALL-TO-ACTION BUTTONS
                TO CUSTOMIZE: Change the href and button text
              */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-4 items-center md:items-start">
                <Button className="w-full sm:w-auto" asChild>
                  <Link href="/resources">
                    Primary Button Text
                  </Link>
                </Button>
                <Button className="w-full sm:w-auto" variant="outline" asChild>
                  <Link href="/resources">
                    Secondary Button Text
                  </Link>
                </Button>
              </div>
            </div>
            
            {/* 
              PROFILE IMAGE
              
              TO CUSTOMIZE:
              1. Replace '/Tom-semple-pfp.jpg' with your image path
              2. Place your image in the /public folder
              3. Make it square for best results (e.g., 500x500px)
            */}
            <div className="relative w-[200px] h-[200px] md:w-[300px] md:h-[300px] rounded-full overflow-hidden">
              <Image
                src="/Tom-semple-pfp.jpg"
                alt="Profile"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* 
        TABS SECTION
        
        Provides multiple content areas users can switch between.
        
        TO CUSTOMIZE:
        1. Change tab labels in <TabsTrigger>
        2. Edit content in tab1Content, tab2Content, tab3Content above
        3. Add/remove tabs by copying the pattern
      */}
      <section className="w-full py-12 md:py-24 lg:py-10">
        <div className="container px-4 md:px-6">
          {/* 
            defaultValue determines which tab shows first
            Change it to "tab2" or "tab3" to show a different tab by default
          */}
          <Tabs defaultValue="tab1" className="w-full mx-auto">
            
            {/* TAB BUTTONS - The clickable tab headers */}
            <TabsList className="grid w-full grid-cols-3 h-auto p-0 rounded-t-lg rounded-b-none">
              <TabsTrigger 
                value="tab1"
                className="py-4 text-lg font-medium data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-b-none rounded-t-lg"
              >
                Tab 1 Title
              </TabsTrigger>
              <TabsTrigger 
                value="tab2"
                className="py-4 text-lg font-medium data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-b-none rounded-t-lg"
              >
                Tab 2 Title
              </TabsTrigger>
              <TabsTrigger 
                value="tab3"
                className="py-4 text-lg font-medium data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-b-none rounded-t-lg"
              >
                Tab 3 Title
              </TabsTrigger>
            </TabsList>
            
            {/* TAB CONTENT PANELS - The content for each tab */}
            <TabsContent value="tab1" className="-mt-[2px]">
              <div className="border-2 border-accent rounded-b-lg rounded-t-none">
                <div className="p-6 prose prose-invert max-w-none">
                  <ReactMarkdown>{tab1Content}</ReactMarkdown>
                  {/* Optional button at the end of tab content */}
                  <Button asChild className="mt-4">
                    <Link href="/resources">Learn More</Link>
                  </Button>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="tab2" className="-mt-[2px]">
              <div className="border-2 border-accent rounded-b-lg rounded-t-none">
                <div className="p-6 prose prose-invert max-w-none">
                  <ReactMarkdown>{tab2Content}</ReactMarkdown>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="tab3" className="-mt-[2px]">
              <div className="border-2 border-accent rounded-b-lg rounded-t-none">
                <div className="p-6 prose prose-invert max-w-none">
                  <ReactMarkdown>{tab3Content}</ReactMarkdown>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}

/*
  QUICK REFERENCE - Tailwind CSS Classes Used Here:
  
  SPACING:
  - p-4 = padding 1rem (16px)
  - py-8 = padding top/bottom 2rem (32px)
  - gap-4 = gap between flex items 1rem
  - space-y-6 = vertical gap between children 1.5rem
  
  RESPONSIVE:
  - md: = applies on medium screens (768px) and up
  - lg: = applies on large screens (1024px) and up
  
  LAYOUT:
  - flex = flexbox container
  - flex-col = stack children vertically
  - items-center = center items horizontally
  - justify-between = space items evenly
  
  TEXT:
  - text-2xl = font size 1.5rem
  - font-bold = bold text
  - text-center = center align text
  
  COLORS:
  - bg-background = use theme background color
  - text-foreground = use theme text color
  - text-muted-foreground = use muted text color
*/

