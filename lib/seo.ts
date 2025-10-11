import { Metadata } from 'next';

export const defaultSEO: Metadata = {
  metadataBase: new URL('https://aasimpasha.vercel.app'),
  title: 'Aasim Pasha — AI & ML Student | Full Stack Enthusiast',
  description: 'Third-year BE student in Artificial Intelligence & Machine Learning, passionate about building practical ML systems and full-stack tools. Based in Bengaluru, India.',
  keywords: [
    'Aasim Pasha',
    'AI student',
    'Machine Learning',
    'Full Stack Developer',
    'TensorFlow',
    'Python',
    'Portfolio',
    'Bengaluru',
    'India'
  ],
  authors: [{ name: 'Aasim Pasha' }],
  creator: 'Aasim Pasha',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aasimpasha.vercel.app',
    title: 'Aasim Pasha — AI & ML Student | Full Stack Enthusiast',
    description: 'Third-year BE student in Artificial Intelligence & Machine Learning, passionate about building practical ML systems and full-stack tools.',
    siteName: 'Aasim Pasha Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Aasim Pasha Portfolio'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aasim Pasha — AI & ML Student | Full Stack Enthusiast',
    description: 'Third-year BE student in Artificial Intelligence & Machine Learning, passionate about building practical ML systems and full-stack tools.',
    images: ['/og-image.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};