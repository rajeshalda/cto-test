# Cloud Engineer Portfolio

A modern, responsive portfolio website built with Next.js and Tailwind CSS to showcase cloud engineering expertise and projects.

## 🚀 Features

- **Modern Design**: Clean, professional UI with gradient accents and smooth animations
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Dark Mode Support**: Automatic dark mode based on system preferences
- **SEO Optimized**: Comprehensive meta tags and semantic HTML
- **Performance**: Built with Next.js for optimal performance and fast page loads
- **Smooth Navigation**: Seamless scrolling between sections

## 📋 Sections

1. **Hero/Landing**: Eye-catching introduction with call-to-action buttons
2. **About**: Highlights cloud engineering expertise with key competencies
3. **Projects**: Showcase of 5 featured cloud projects with technologies and achievements
4. **Skills**: Comprehensive display of technical skills across 6 categories
5. **Contact**: Multiple ways to get in touch with social links
6. **Footer**: Professional footer with social media links

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (React 19)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: TypeScript
- **Deployment Ready**: Optimized for Vercel, AWS, Azure, or any cloud platform

## 🏗️ Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   ├── globals.css         # Global styles and animations
│   └── favicon.ico         # Favicon
├── components/
│   ├── Navigation.tsx      # Sticky navigation bar
│   ├── Hero.tsx           # Hero/landing section
│   ├── About.tsx          # About section
│   ├── Projects.tsx       # Projects showcase
│   ├── Skills.tsx         # Skills and certifications
│   ├── Contact.tsx        # Contact section
│   └── Footer.tsx         # Footer component
├── public/                 # Static assets
└── package.json           # Dependencies
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd project
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Customization

### Personal Information

Update the following files with your personal information:

1. **components/Hero.tsx**: Update name, title, and introduction
2. **components/About.tsx**: Modify experience, projects count, and certifications
3. **components/Projects.tsx**: Replace with your actual projects
4. **components/Skills.tsx**: Update skills and certifications
5. **components/Contact.tsx**: Add your contact information and social links
6. **app/layout.tsx**: Update metadata for SEO

### Styling

- Modify `app/globals.css` for global styles
- Update Tailwind colors in component files
- Adjust gradients, shadows, and spacing as needed

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy with one click

### AWS (S3 + CloudFront)

1. Build the project: `npm run build`
2. Export static files: `npm run build && npx next export` (if using static export)
3. Upload to S3 bucket
4. Configure CloudFront distribution

### Azure (Static Web Apps)

1. Push code to GitHub
2. Create Azure Static Web App
3. Connect to your repository
4. Configure build settings:
   - Build command: `npm run build`
   - Output location: `.next`

### Docker

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t cloud-portfolio .
docker run -p 3000:3000 cloud-portfolio
```

## 🔧 Environment Variables

Create a `.env.local` file for any environment-specific variables:

```env
NEXT_PUBLIC_SITE_URL=https://yoursite.com
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

## 📈 Performance Optimization

- ✅ Server-side rendering with Next.js
- ✅ Automatic code splitting
- ✅ Image optimization ready
- ✅ CSS optimization with Tailwind
- ✅ Font optimization with next/font

## 🎯 SEO Features

- Meta tags for social sharing
- Open Graph protocol support
- Semantic HTML structure
- Descriptive alt texts ready
- Sitemap generation ready

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📞 Support

For questions or issues, please open an issue in the repository.

---

Built with ❤️ by a Cloud Engineer
