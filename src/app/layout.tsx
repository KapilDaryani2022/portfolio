import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.scss";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v13-appRouter';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme.js'
import Header from "./components/Header";
import SpaceBackdrop from "./components/SpaceBackdrop";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://kapildaryani.in"),
  title: "Kapil Daryani | Frontend Engineer",
  description: "Kapil Daryani is a Frontend Engineer with 4.5+ years of experience building AI-powered products in React.js, Next.js, React Native, and TypeScript. Specializes in performance optimization, SEO, and production-grade mobile and web applications. Explore projects, experience, and skills.",
  keywords: [
    "Kapil Daryani",
    "Frontend Engineer",
    "Frontend Developer",
    "React.js",
    "Next.js",
    "React Native",
    "TypeScript",
    "JavaScript",
    "Portfolio",
    "Ahmedabad",
  ],
  openGraph: {
    title: "Kapil Daryani | Frontend Engineer",
    description: "Kapil Daryani is a Frontend Engineer with 4.5+ years of experience building AI-powered products in React.js, Next.js, React Native, and TypeScript. Specializes in performance optimization, SEO, and production-grade mobile and web applications. Explore projects, experience, and skills.",
    url: "https://kapildaryani.in",
    siteName: "Kapil Daryani Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kapil Daryani | Frontend Engineer",
    description: "Kapil Daryani is a Frontend Engineer with 4.5+ years of experience building AI-powered products in React.js, Next.js, React Native, and TypeScript. Specializes in performance optimization, SEO, and production-grade mobile and web applications. Explore projects, experience, and skills.",
  },
  creator: "Kapil Daryani",
  publisher: "Kapil Daryani",
  authors: [
    {
      name: "Kapil Daryani",
      url: "https://kapildaryani.in",
    },
  ],
};

 const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Kapil Daryani",
    url: "https://kapildaryani.in",
    image: "https://kapildaryani.in/images/kapil-daryani.jpg",
    jobTitle: "Frontend Engineer",
    description:
      "Frontend Engineer specializing in React.js, Next.js, React Native, TypeScript, and modern web development.",
    email: "mailto:kapildaryani5802@gmail.com",
    sameAs: [
      "https://github.com/KapilDaryani2022",
      "https://www.linkedin.com/in/kapildaryani/",
      "https://www.instagram.com/kapil_daryani05/"
    ],
    knowsAbout: [
      "React",
      "Next.js",
      "React Native",
      "TypeScript",
      "JavaScript",
      "SEO",
      "Frontend Development"
    ]
  };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,100..900;1,100..900&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Martel:wght@200;300;400;600;700;800;900&family=Philosopher:ital,wght@0,400;0,700;1,400;1,700&display=swap" />
      </head>
      <body className={inter.className}>
         <Script
          id="person-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd),
          }}
        />
      <Header />
      <SpaceBackdrop />
      <AppRouterCacheProvider>
        <ThemeProvider theme={theme}>
          {children} 
        </ThemeProvider>
      </AppRouterCacheProvider>
      </body>
    </html>
  );
}
