# Public Assets Folder

Place your static assets (images, icons, etc.) in this folder.

## Required Images

The template references these images:
- `Stars.jpg` - Hero background image
- `Tom-semple-pfp.jpg` - Profile photo (should be square, e.g., 500x500px)
- `favicon.ico` - Browser tab icon

## How to Use

1. Add your images to this folder
2. Reference them in your code with a leading slash: `/image-name.jpg`
3. Next.js will automatically serve files from this directory

## Example

In your code:
```jsx
<Image src="/Stars.jpg" alt="Background" />
```

This will load the file from `/public/Stars.jpg`

