# Aasim Pasha - Animated Personal Portfolio

A modern, responsive, and animated personal portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Design**: Clean, professional aesthetic with soft cards and generous white space
- **Fully Responsive**: Mobile-first design that works on all devices
- **Dark Mode**: Toggle between light and dark themes with smooth transitions
- **Smooth Animations**: Tasteful micro-interactions using Framer Motion
- **Accessibility**: Semantic HTML, keyboard navigation, and ARIA labels
- **SEO Optimized**: Meta tags, Open Graph, and Twitter cards
- **Contact Form**: Functional contact form with serverless API
- **Performance**: Optimized images, code-splitting, and lazy loading

## 🛠️ Tech Stack

- **Framework**: Next.js 13+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Email**: Nodemailer (configurable)

## 🏃‍♂️ Quick Start

### Prerequisites

- Node.js 18+ and npm/pnpm/yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/aasim-portfolio.git
   cd aasim-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization

### Personal Information

Edit the following files to customize with your information:

1. **lib/projects.ts**: Update projects, skills, education, and certifications
2. **components/sections/hero.tsx**: Update name, title, and description
3. **components/sections/about.tsx**: Update contact information
4. **lib/seo.ts**: Update SEO metadata

### Resume

Replace `public/resume.pdf` with your actual resume PDF file.

### Profile Image

Replace the profile image URL in `components/sections/hero.tsx` with your photo:
```tsx
<AvatarImage src="your-photo-url" alt="Your Name" />
```

### Contact Form

To enable email functionality:

1. **Set up environment variables** (create `.env.local`):
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ```

2. **Uncomment and configure the email code** in `app/api/contact/route.ts`

3. **For Gmail**: Enable 2FA and create an App Password

### Colors and Styling

The site uses a blue and teal color palette. To change colors:

1. **Primary colors**: Edit the gradient classes in components (e.g., `from-blue-600 to-teal-600`)
2. **Theme colors**: Modify CSS variables in `app/globals.css`
3. **Tailwind config**: Update `tailwind.config.ts` for custom colors

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Configure environment variables if using contact form
   - Deploy!

### Other Platforms

- **Netlify**: Drag and drop the `out` folder after running `npm run build`
- **GitHub Pages**: Enable in repository settings (requires some configuration)

## 📊 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Core Web Vitals**: Optimized for LCP, FID, and CLS
- **Bundle Size**: Optimized with code-splitting and tree-shaking

## 🔧 Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 💬 Support

If you have any questions or need help customizing the portfolio:

- **Email**: aasimafsarpasha@gmail.com
- **LinkedIn**: [linkedin.com/in/aasimpasha](https://linkedin.com/in/aasimpasha/)
- **GitHub**: [github.com/Aasimpashaa](https://github.com/Aasimpashaa)

## ⭐ Acknowledgments

- **shadcn/ui** for beautiful UI components
- **Framer Motion** for smooth animations
- **Tailwind CSS** for utility-first styling
- **Next.js** for the amazing framework
- **Vercel** for seamless deployment

---

Made with ❤️ and lots of coffee by Aasim Pasha