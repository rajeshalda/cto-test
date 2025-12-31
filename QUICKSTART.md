# Quick Start Guide

Get your Cloud Engineer Portfolio running in 5 minutes!

## Prerequisites

- Node.js 18 or higher
- npm (comes with Node.js)

## Installation

### 1. Clone or Download

```bash
git clone <repository-url>
cd cloud-engineer-portfolio
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- Next.js 16
- React 19
- Tailwind CSS 4
- TypeScript
- Lucide React (icons)
- All development dependencies

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

You should see the portfolio website running!

## Customization (5 Minutes)

### Step 1: Update Personal Information

**File: `components/Hero.tsx`**
```typescript
// Change the title and description
<h1>Your Name</h1>
<h2>Your Title</h2>
<p>Your introduction...</p>
```

**File: `components/Contact.tsx`**
```typescript
// Update your contact information
{
  label: "Email",
  value: "your.email@example.com",
  link: "mailto:your.email@example.com",
}
```

### Step 2: Update Projects

**File: `components/Projects.tsx`**

Replace the sample projects with your own:
```typescript
{
  title: "Your Project Name",
  description: "What you built...",
  technologies: ["AWS", "Kubernetes", "etc"],
  highlights: [
    "Achievement 1",
    "Achievement 2",
  ],
  github: "https://github.com/yourrepo",
  demo: "https://yourproject.com",
}
```

### Step 3: Update Skills

**File: `components/Skills.tsx`**

Adjust your skill levels:
```typescript
{ name: "AWS", level: 95 },
```

Add your certifications:
```typescript
"Your Certification Name",
```

### Step 4: Update Metadata for SEO

**File: `app/layout.tsx`**
```typescript
export const metadata: Metadata = {
  title: "Your Name | Cloud Engineer",
  description: "Your professional summary...",
};
```

## Build for Production

```bash
npm run build
```

This creates an optimized production build.

## Test Production Build Locally

```bash
npm run build
npm start
```

Visit [http://localhost:3000](http://localhost:3000)

## Deploy

### Quick Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

Done! Your site will be live in ~2 minutes.

### Other Deployment Options

See [DEPLOYMENT.md](DEPLOYMENT.md) for:
- AWS deployment
- Azure deployment
- GCP deployment
- Docker deployment
- Kubernetes deployment

## Environment Variables (Optional)

Create `.env.local`:
```env
NEXT_PUBLIC_SITE_URL=https://yourportfolio.com
NEXT_PUBLIC_GA_ID=your-analytics-id
```

## Troubleshooting

### Port 3000 is already in use

```bash
# Kill the process using port 3000
kill $(lsof -ti:3000)

# Or use a different port
PORT=3001 npm run dev
```

### Build errors

```bash
# Clear cache and rebuild
rm -rf .next
rm -rf node_modules
npm install
npm run build
```

### Styling not working

Tailwind CSS v4 is included. If styles aren't applying:
```bash
# Verify Tailwind is installed
npm list tailwindcss

# Restart dev server
npm run dev
```

## Development Tools

### Linting
```bash
npm run lint
```

### Type Checking
```bash
npm run type-check
```

### Fix Lint Issues
```bash
npm run lint:fix
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout (update metadata here)
│   ├── page.tsx            # Main page (component composition)
│   └── globals.css         # Global styles
├── components/
│   ├── Navigation.tsx      # Top navigation
│   ├── Hero.tsx           # Landing section (update name/title)
│   ├── About.tsx          # About section
│   ├── Projects.tsx       # Projects (update with your projects)
│   ├── Skills.tsx         # Skills (update your skills)
│   ├── Contact.tsx        # Contact info (update your details)
│   └── Footer.tsx         # Footer
└── public/                # Add your images/assets here
```

## Next Steps

1. ✅ Customize your content
2. ✅ Add your own projects
3. ✅ Update contact information
4. ✅ Add your profile photo to `public/`
5. ✅ Update favicon in `app/`
6. ✅ Test on mobile devices
7. ✅ Deploy to production
8. ✅ Set up custom domain
9. ✅ Add analytics (optional)

## Need Help?

- Check [README.md](README.md) for detailed documentation
- See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment guides
- See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidelines
- Open an issue on GitHub

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev)

---

Happy building! 🚀

Your portfolio should now be running at http://localhost:3000
