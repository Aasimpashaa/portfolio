# Portfolio Customization Guide

This guide will help you customize the portfolio with your own information, images, and content.

## 🔧 Essential Changes

### 1. Personal Information

**File: `lib/projects.ts`**

Update the following sections with your information:

```typescript
// Education
export const education = [
  {
    id: 'your-degree',
    title: 'Your Degree Title',
    institution: 'Your University/College',
    period: 'Start Year - End Year',
    grade: 'Your Grade/GPA',
    type: 'degree'
  }
];

// Certifications
export const certifications = [
  {
    id: 'cert-id',
    title: 'Certification Name',
    issuer: 'Issuing Organization',
    date: 'Month Year',
    type: 'certification'
  }
];

// Skills - Update percentages based on your proficiency
export const skills = [
  {
    category: 'Your Skill Category',
    skills: [
      { name: 'Skill Name', level: 85 } // 0-100
    ]
  }
];
```

### 2. Projects

**File: `lib/projects.ts`**

Replace the sample projects with your own:

```typescript
export const projects: Project[] = [
  {
    id: 'your-project-id',
    title: 'Your Project Title',
    description: 'Short project description for cards',
    longDescription: 'Detailed project description for modal',
    technologies: ['Tech1', 'Tech2', 'Tech3'],
    category: 'ML' | 'AI' | 'Web' | 'IoT', // Choose one
    date: 'Month Year',
    status: 'completed' | 'in-progress',
    githubUrl: 'https://github.com/yourusername/project',
    liveUrl: 'https://your-project-demo.com', // Optional
    imageUrl: 'https://your-image-url.com/image.jpg',
    role: 'Your Role in Project',
    keyFeatures: [
      'Feature 1',
      'Feature 2',
      'Feature 3'
    ],
    learnings: [
      'What you learned 1',
      'What you learned 2'
    ]
  }
];
```

### 3. Hero Section

**File: `components/sections/hero.tsx`**

Update your profile information:

```tsx
// Replace with your information
<h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
  <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
    Your Name
  </span>
</h1>
<h2 className="text-xl sm:text-2xl lg:text-3xl font-medium text-muted-foreground mb-2">
  Your Title | Your Expertise
</h2>
<p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
  Your Location
</p>

// Update your bio
<motion.p>
  Your personal introduction and current focus...
</motion.p>
```

### 4. About Section

**File: `components/sections/about.tsx`**

Update contact information and bio:

```tsx
const contactInfo = [
  { icon: MapPin, label: 'Location', value: 'Your City, Country' },
  { icon: Mail, label: 'Email', value: 'your.email@example.com', link: 'mailto:your.email@example.com' },
  { icon: Phone, label: 'Phone', value: 'Your Phone Number', link: 'tel:+1234567890' },
  { icon: Globe, label: 'Languages', value: 'Language1, Language2, Language3' },
];

// Update your bio paragraphs
<p className="text-lg leading-relaxed text-muted-foreground mb-6">
  Your detailed bio paragraph 1...
</p>
<p className="text-lg leading-relaxed text-muted-foreground">
  Your detailed bio paragraph 2...
</p>

// Update interests
{['Interest1', 'Interest2', 'Interest3'].map((interest) => (
  // ...
))}
```

### 5. Contact Section

**File: `components/sections/contact.tsx`**

Update contact methods:

```tsx
const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: 'your.email@example.com',
    href: 'mailto:your.email@example.com',
    color: 'from-red-500 to-pink-500'
  },
  {
    icon: Phone,
    label: 'Phone',
    value: 'Your Phone Number',
    href: 'tel:+1234567890',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/yourprofile',
    href: 'https://linkedin.com/in/yourprofile/',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/yourusername',
    href: 'https://github.com/yourusername',
    color: 'from-gray-500 to-gray-700'
  }
];
```

### 6. Footer

**File: `components/layout/footer.tsx`**

Update social links and contact info:

```tsx
const socialLinks = [
  {
    icon: Github,
    href: 'https://github.com/yourusername',
    label: 'GitHub'
  },
  {
    icon: Linkedin,
    href: 'https://linkedin.com/in/yourprofile/',
    label: 'LinkedIn'
  },
  {
    icon: Mail,
    href: 'mailto:your.email@example.com',
    label: 'Email'
  }
];

// Update contact info in footer
<div className="space-y-2 text-sm text-muted-foreground">
  <p>Your Location</p>
  <a href="mailto:your.email@example.com">your.email@example.com</a>
  <a href="tel:+1234567890">Your Phone Number</a>
</div>
```

### 7. SEO Information

**File: `lib/seo.ts`**

Update SEO metadata:

```tsx
export const defaultSEO: Metadata = {
  title: 'Your Name — Your Title | Your Expertise',
  description: 'Your professional description for search engines...',
  keywords: [
    'Your Name',
    'Your Skills',
    'Your Location',
    'Your Field'
  ],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
  openGraph: {
    url: 'https://yourdomain.com',
    title: 'Your Name — Your Title | Your Expertise',
    description: 'Your professional description...',
    siteName: 'Your Name Portfolio',
    // Update image path when you add your OG image
  },
  // Add your Google Search Console verification code
  verification: {
    google: 'your-google-verification-code',
  },
};
```

## 🖼️ Image Assets

### Profile Photo
Replace the placeholder avatar in `components/sections/hero.tsx`:
```tsx
<AvatarImage src="/images/profile.jpg" alt="Your Name" />
```
Add your profile photo to `public/images/profile.jpg`

### Project Images
Update project image URLs in `lib/projects.ts` or add images to `public/images/projects/`

### Open Graph Image
Add `public/og-image.jpg` (1200x630px) for social media previews

## 📄 Resume

Replace `public/resume.pdf` with your actual resume file.

## 🎨 Styling Customization

### Colors
The default theme uses blue and teal. To change:

1. **Update gradient classes** throughout components:
   - `from-blue-600 to-teal-600` → `from-your-color to-your-other-color`

2. **Update CSS variables** in `app/globals.css` for theme colors

### Fonts
To change fonts, update `app/layout.tsx`:
```tsx
import { YourFont } from 'next/font/google';

const yourFont = YourFont({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-your-font',
});
```

## 📧 Contact Form Setup

### Environment Variables
Create `.env.local`:
```
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=your-email@gmail.com
EMAIL_TO=your-email@gmail.com
```

### Email Provider Setup (Gmail)
1. Enable 2-Factor Authentication
2. Generate App Password
3. Use App Password in `EMAIL_PASS`

### Uncomment Email Code
In `app/api/contact/route.ts`, uncomment and configure the transporter code.

## 🔍 Analytics (Optional)

### Google Analytics
Add to `app/layout.tsx`:
```tsx
import Script from 'next/script'

// Add to head
<Script src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID" />
<Script id="google-analytics">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  `}
</Script>
```

## ✅ Pre-Deployment Checklist

- [ ] Updated all personal information
- [ ] Replaced project data with your projects
- [ ] Added your profile photo
- [ ] Replaced resume PDF
- [ ] Updated contact information
- [ ] Configured contact form (if needed)
- [ ] Updated SEO metadata
- [ ] Added OG image
- [ ] Tested all links
- [ ] Verified responsive design
- [ ] Checked accessibility
- [ ] Updated README with your information

## 🚀 Deployment

Once customized, deploy to Vercel:
1. Push to GitHub
2. Import to Vercel
3. Add environment variables (if using contact form)
4. Deploy!

---

Need help? Check the main README or contact the template creator.