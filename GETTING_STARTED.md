# Getting Started - Quick Setup Guide

This is your clean template based on the tomsemple.uk website styling. Follow these steps to get started.

## 🚀 Quick Start (5 minutes)

### 1. Install Dependencies

```bash
cd export
npm install
```

### 2. Create Environment File

Copy the example environment file and add your API URL:

```bash
cp env.example .env.local
```

Then edit `.env.local` and add your backend URL:
```
NEXT_PUBLIC_API_URL=https://your-backend-url.com
```

### 3. Add Your Images

Place these images in the `public/` folder:
- `Stars.jpg` - Your hero background image
- `Tom-semple-pfp.jpg` - Your profile photo (square format recommended)
- `favicon.ico` - Your favicon

### 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 First Customizations

### Change Site Name & Colors

**File: `app/globals.css`**
- Edit the `:root` CSS variables to change colors
- Colors are in HSL format (easier to adjust than hex)

**File: `app/layout.tsx`**
- Change site title and description in the `metadata` object

### Update Home Page Content

**File: `app/page.tsx`**
- Replace the placeholder text in `tab1Content`, `tab2Content`, `tab3Content`
- Update the hero section heading and description
- Change button links and text

### Customize Navigation

**File: `components/navigation.tsx`**
- Edit the `links` array to add/remove navigation items
- Update the CTA button text and link

### Update Footer

**File: `components/footer.tsx`**
- Change email address
- Update footer links

## 🎨 Styling Guide

This template uses **Tailwind CSS**. Here are common classes you'll use:

### Spacing
- `p-4` = padding 1rem (16px)
- `m-4` = margin 1rem
- `gap-4` = gap between flex items

### Colors (use theme colors)
- `bg-background` = theme background
- `text-foreground` = theme text color
- `bg-primary` = theme primary color
- `text-accent` = theme accent color

### Responsive Design
- `md:` = applies on medium screens (768px+)
- `lg:` = applies on large screens (1024px+)

Example:
```jsx
<div className="p-4 md:p-8">  {/* 16px padding on mobile, 32px on desktop */}
  Content
</div>
```

## 🔌 Connecting to Your Backend

Your backend needs to provide these endpoints:

### GET /api/resources
Returns array of resources:
```json
[
  {
    "id": "resource-1",
    "type": "ai",
    "title": "Resource Title",
    "description": "Resource description",
    "imageUrl": "https://...",
    "dateAdded": "2024-03-15T10:00:00Z",
    "tags": ["tag1", "tag2"],
    "category": "Category",
    "tabs": [...]
  }
]
```

### GET /api/resources/:id
Returns single resource object (same structure as above)

## 📁 Project Structure

```
export/
├── app/                    # Pages & routes
│   ├── layout.tsx         # Wraps all pages (nav, footer)
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles & theme
│   └── resources/         # Resources page route
│       └── page.tsx
├── components/            # Reusable components
│   ├── navigation.tsx     # Top navbar
│   ├── footer.tsx         # Footer
│   ├── resource-card.tsx  # Resource card component
│   └── ui/               # Base UI components
├── lib/                   # Utilities
│   ├── api.ts            # API functions
│   └── utils.ts          # Helper functions
├── types/                # TypeScript definitions
│   └── resources.ts      # Resource data types
└── public/               # Static files (images, etc.)
```

## 🛠️ Common Tasks

### Add a New Page

1. Create a new folder in `app/`: `app/about/`
2. Create `page.tsx` in that folder:
```tsx
export default function AboutPage() {
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold">About</h1>
      <p>About content...</p>
    </div>
  )
}
```
3. Add link to navigation in `components/navigation.tsx`

### Change Theme Colors

Edit `app/globals.css` and change the HSL values:
```css
:root {
  --primary: 172 49% 20%;  /* Change these numbers */
}
```

Use [HSLPicker.com](https://hslpicker.com/) to find colors.

### Add More Resource Types

1. Edit `components/type-filter.tsx` - add new button
2. Edit `types/resources.ts` - add type to ResourceType
3. Backend must support the new type

## 🚢 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. Add environment variable `NEXT_PUBLIC_API_URL`
4. Deploy!

### Other Platforms

Build for production:
```bash
npm run build
npm run start
```

## 💡 Tips

1. **Use the existing components** - Button, Card, Input, etc. are already styled
2. **Check comments in files** - Each file has helpful comments explaining how it works
3. **Start small** - Customize one page at a time
4. **Test responsive** - Use browser dev tools to test mobile view

## 🆘 Need Help?

- Check inline comments in each file
- Read the main README.md for detailed explanations
- Each component has usage examples in comments

## ✅ Checklist

Before going live:
- [ ] Updated site title and description
- [ ] Added your content to home page
- [ ] Updated navigation links
- [ ] Changed colors/theme to your brand
- [ ] Added your images
- [ ] Connected to backend API
- [ ] Tested on mobile
- [ ] Set up environment variables for production

Happy coding! 🎉

