# Contributing Guide

Thank you for your interest in contributing to the Cloud Engineer Portfolio project!

## Getting Started

1. **Fork the repository**
2. **Clone your fork**:
   ```bash
   git clone https://github.com/your-username/cloud-engineer-portfolio.git
   cd cloud-engineer-portfolio
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Create a branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Code Quality

Before committing, ensure your code passes all checks:

```bash
# Linting
npm run lint

# Type checking
npm run type-check

# Build test
npm run build
```

### Code Style

- Use TypeScript for all new code
- Follow the existing code structure and patterns
- Use meaningful variable and function names
- Keep components focused and reusable
- Use Tailwind CSS for styling (avoid custom CSS when possible)

### Component Guidelines

1. **File Organization**:
   - Place reusable components in `/components`
   - Use PascalCase for component files (e.g., `Hero.tsx`)
   - Keep one component per file

2. **Component Structure**:
   ```typescript
   "use client"; // If using React hooks or browser APIs
   
   import { Icon } from "lucide-react";
   
   export default function ComponentName() {
     // Component logic
     return (
       <section className="...">
         {/* Component JSX */}
       </section>
     );
   }
   ```

3. **Styling Guidelines**:
   - Use Tailwind utility classes
   - Maintain responsive design (mobile-first)
   - Support dark mode with `dark:` prefix
   - Use gradients consistently with brand colors

## Making Changes

### Adding New Sections

1. Create a new component in `/components`
2. Import and add to `app/page.tsx`
3. Update navigation in `components/Navigation.tsx`
4. Ensure responsive design
5. Test dark mode

### Updating Content

Content is directly in the components. Update:
- **Personal info**: `Hero.tsx`, `About.tsx`, `Contact.tsx`
- **Projects**: `Projects.tsx`
- **Skills**: `Skills.tsx`

### Adding Features

1. Discuss major changes in an issue first
2. Keep changes focused and atomic
3. Update documentation as needed
4. Add comments for complex logic

## Commit Guidelines

Use conventional commit messages:

```
feat: add new project showcase
fix: correct navigation mobile menu
docs: update deployment guide
style: improve hero section spacing
refactor: simplify skills component
perf: optimize image loading
```

## Pull Request Process

1. **Update documentation** for any changed functionality
2. **Test thoroughly**:
   - All pages load correctly
   - Responsive design works
   - Dark mode functions properly
   - No console errors
3. **Ensure CI passes**:
   - Linting
   - Type checking
   - Build process
4. **Provide clear PR description**:
   - What changed
   - Why it changed
   - Any breaking changes

## Testing

### Manual Testing Checklist

- [ ] Desktop view (1920x1080)
- [ ] Tablet view (768x1024)
- [ ] Mobile view (375x667)
- [ ] Dark mode toggle
- [ ] All navigation links
- [ ] Smooth scrolling
- [ ] External links
- [ ] Cross-browser (Chrome, Firefox, Safari, Edge)

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page composition
│   ├── globals.css         # Global styles
│   └── favicon.ico         # Site favicon
├── components/
│   ├── Navigation.tsx      # Navigation bar
│   ├── Hero.tsx           # Landing section
│   ├── About.tsx          # About section
│   ├── Projects.tsx       # Projects showcase
│   ├── Skills.tsx         # Skills display
│   ├── Contact.tsx        # Contact section
│   └── Footer.tsx         # Footer component
├── public/                 # Static assets
└── .github/               # GitHub workflows
```

## Common Tasks

### Adding a New Project

Edit `components/Projects.tsx`:

```typescript
{
  title: "Your Project Title",
  description: "Project description...",
  technologies: ["Tech1", "Tech2"],
  highlights: [
    "Achievement 1",
    "Achievement 2",
  ],
  github: "#",
  demo: "#",
}
```

### Adding a New Skill Category

Edit `components/Skills.tsx`:

```typescript
{
  category: "Category Name",
  skills: [
    { name: "Skill Name", level: 90 },
  ],
}
```

### Updating Contact Information

Edit `components/Contact.tsx` and `components/Footer.tsx`

### Modifying Colors

The portfolio uses a blue-purple gradient theme. To change:

1. Update gradient classes throughout components:
   - `from-blue-600 to-purple-600`
   - `from-blue-50 to-purple-50`
2. Update accent colors:
   - `text-blue-600`
   - `bg-blue-600`

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Lucide Icons](https://lucide.dev)

## Questions?

Feel free to open an issue for:
- Bug reports
- Feature requests
- Documentation improvements
- General questions

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).

---

Thank you for contributing! 🎉
