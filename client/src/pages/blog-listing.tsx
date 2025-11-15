import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import logoImage from "@assets/Frame 1171274983_1762264065341.png";
import zkPaySphereBanner from "@assets/Twitter post - 38_1762295098752.png";
import fheBanner from "@assets/Twitter post - 44_1762378682157.png";
import zkencryptZamaBanner from "@assets/Twitter post - 51_1763222946840.png";
import InteractiveDots from "@/components/InteractiveDots";

interface BlogArticle {
  id: string;
  title: string;
  description: string;
  banner: string;
  slug: string;
  date: string;
}

const articles: BlogArticle[] = [
  {
    id: "1",
    title: "ZKEncrypt AI vs Zama: Building the Infrastructure Layer for Encrypted AI on Solana",
    description: "Understanding the distinction between cryptographic primitives and production infrastructure. How ZKEncrypt AI extends Zama's TFHE technology into deployable, autonomous AI agents.",
    banner: zkencryptZamaBanner,
    slug: "zkencrypt-vs-zama",
    date: "November 15, 2025"
  },
  {
    id: "2",
    title: "Introducing ZKPaySphere: The Autonomous Payment Intelligence Platform",
    description: "A groundbreaking advancement in blockchain payment infrastructure, specifically engineered as an Autonomous Payment Intelligence Platform built upon the ZKEncrypt AI foundation.",
    banner: zkPaySphereBanner,
    slug: "zkpaysphere",
    date: "November 2025"
  },
  {
    id: "3",
    title: "ZKEncrypt AI: The First-Mover in Production FHE on Solana",
    description: "Discover how Fully Homomorphic Encryption is revolutionizing privacy technology on Solana, enabling computation on encrypted data without ever decrypting it.",
    banner: fheBanner,
    slug: "fhe-production-solana",
    date: "November 2025"
  }
];

export default function BlogListing() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden" style={{ fontFamily: 'Share Tech Mono, monospace' }}>
      {/* Interactive Dot Pattern Background */}
      <InteractiveDots />
      
      {/* Grid Pattern Background */}
      <div className="fixed inset-0 grid-pattern opacity-20 pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-primary/20 bg-black/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex h-14 items-center justify-between text-xs">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 cursor-pointer" data-testid="link-home-logo">
              <img src={logoImage} alt="ZKEncrypt AI" className="w-8 h-8 sm:w-10 sm:h-10" data-testid="img-logo-nav" />
              <span className="text-sm sm:text-lg font-bold text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>ZKEncrypt AI</span>
            </Link>

            {/* Left Menu */}
            <div className="hidden lg:flex items-center gap-6 text-white/60">
              <Link href="/" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-home">
                Home
              </Link>
              <Link href="/blog" className="hover:text-primary cursor-pointer transition-colors text-primary" data-testid="link-blog">
                Blog
              </Link>
            </div>

            {/* Right Menu */}
            <div className="hidden lg:flex items-center gap-6 text-white/60">
              <a href="https://zkencrypt-ai.gitbook.io/zkencrypt-ai" target="_blank" rel="noopener noreferrer" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-docs">Documentation</a>
              <a href="https://github.com/ZKEncrypt-AI" target="_blank" rel="noopener noreferrer" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-github-nav">GitHub</a>
            </div>

            {/* CTA Button */}
            <a href="mailto:support@zk-labs.network" data-testid="link-contact-email">
              <Button className="bg-primary text-black hover:bg-primary/90 text-xs font-bold px-4 sm:px-6" data-testid="button-contact">
                <span className="hidden sm:inline">Contact Us</span>
                <span className="sm:hidden">Contact</span>
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Blog Listing Content */}
      <main className="relative pt-20 pb-16 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <Link href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-primary transition-colors mb-8" data-testid="link-back-home">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Home</span>
          </Link>

          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12 space-y-4"
          >
            <h1 className="text-3xl sm:text-5xl font-bold text-primary break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-blog-title">
              ZKEncrypt AI Blog
            </h1>
            <p className="text-base sm:text-lg text-white/70 max-w-3xl break-words" data-testid="text-blog-subtitle">
              Explore the latest insights, innovations, and developments in privacy-preserving AI infrastructure, Fully Homomorphic Encryption, and autonomous payment systems on Solana.
            </p>
          </motion.div>

          {/* Articles Grid */}
          <div className="grid gap-8 md:grid-cols-2">
            {articles.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Link href={`/blog/${article.slug}`} data-testid={`link-article-${article.slug}`}>
                  <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/30 rounded-2xl overflow-hidden hover:border-primary/60 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 cursor-pointer h-full flex flex-col">
                    {/* Banner Image */}
                    <div className="relative overflow-hidden aspect-video">
                      <img 
                        src={article.banner} 
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        data-testid={`img-article-banner-${article.slug}`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    </div>

                    {/* Article Content */}
                    <div className="p-6 sm:p-8 flex-1 flex flex-col space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-primary font-bold tracking-wider" data-testid={`text-article-date-${article.slug}`}>
                          {article.date}
                        </span>
                      </div>

                      <h2 className="text-xl sm:text-2xl font-bold text-white break-words group-hover:text-primary transition-colors" style={{ fontFamily: 'Orbitron, monospace' }} data-testid={`text-article-title-${article.slug}`}>
                        {article.title}
                      </h2>

                      <p className="text-sm sm:text-base text-white/70 leading-relaxed break-words flex-1" data-testid={`text-article-description-${article.slug}`}>
                        {article.description}
                      </p>

                      <div className="flex items-center gap-2 text-primary font-bold text-sm group-hover:gap-4 transition-all" data-testid={`link-read-more-${article.slug}`}>
                        <span>Read Article</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
