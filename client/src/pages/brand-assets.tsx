import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, Check, X } from "lucide-react";
import { Link } from "wouter";
import logoImage from "@assets/Frame 1171274983_1762264065341.png";
import InteractiveDots from "@/components/InteractiveDots";

export default function BrandAssets() {
  const colors = [
    {
      name: "Primary Green",
      hex: "#D2FD84",
      hsl: "81 97% 76%",
      usage: "Primary actions, accent highlights, logo, interactive elements",
      variable: "--primary"
    },
    {
      name: "Background Black",
      hex: "#000000",
      hsl: "0 0% 0%",
      usage: "Main backgrounds, dark mode base",
      variable: "--background"
    },
    {
      name: "White",
      hex: "#FFFFFF",
      hsl: "0 0% 100%",
      usage: "Primary text, high contrast elements",
      variable: "--foreground"
    },
    {
      name: "White/60",
      hex: "#FFFFFF99",
      hsl: "0 0% 100% / 60%",
      usage: "Secondary text, muted content",
      variable: "white/60"
    },
    {
      name: "Primary/20",
      hex: "#D2FD8433",
      hsl: "81 97% 76% / 20%",
      usage: "Subtle backgrounds, borders, hover states",
      variable: "primary/20"
    }
  ];

  const fonts = [
    {
      name: "Orbitron",
      weights: ["Regular (400)", "Medium (500)", "Bold (700)", "Black (900)"],
      usage: "Headings, logos, accent text, CTAs",
      example: "ZKEncrypt AI",
      fontFamily: "Orbitron"
    },
    {
      name: "Share Tech Mono",
      weights: ["Regular (400)"],
      usage: "Body text, code, technical content",
      example: "Encrypted computation on Solana",
      fontFamily: "Share Tech Mono"
    }
  ];

  const guidelines = {
    dos: [
      "Use the logo on dark backgrounds for maximum contrast",
      "Maintain minimum clear space around the logo equal to the height of the 'Z' character",
      "Use official color codes from the palette",
      "Keep typography hierarchy consistent with Orbitron for headings",
      "Ensure sufficient contrast between text and backgrounds (WCAG AA minimum)"
    ],
    donts: [
      "Do not stretch, squish, or distort the logo",
      "Do not recolor the logo outside the official palette",
      "Do not add effects like shadows, outlines, or gradients to the logo",
      "Do not rotate the logo at non-standard angles",
      "Do not place the logo on busy or low-contrast backgrounds"
    ]
  };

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
              <Link href="/blog" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-blog">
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

      {/* Brand Assets Content */}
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
            className="mb-12 sm:mb-16"
          >
            <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4 break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-page-title">
              Brand Assets
            </h1>
            <p className="text-base sm:text-lg text-white/60 max-w-3xl break-words" data-testid="text-page-description">
              Official ZKEncrypt AI brand resources including logos, color palette, typography, and usage guidelines for consistent brand representation.
            </p>
          </motion.div>

          {/* Logos Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-6 break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-section-logos">
              Logos
            </h2>
            <div className="bg-black/40 border border-primary/20 rounded-2xl p-8 sm:p-12">
              <p className="text-white/70 mb-8 text-sm sm:text-base break-words" data-testid="text-logos-description">
                High-resolution ZKEncrypt AI logos available in PNG format. Download for use in your projects while following our usage guidelines.
              </p>
              
              {/* Logo Display */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Logo on Dark */}
                <div className="bg-black border border-primary/30 rounded-xl p-8 sm:p-12 flex flex-col items-center justify-center" data-testid="card-logo-dark">
                  <img src={logoImage} alt="ZKEncrypt AI Logo" className="w-32 h-32 sm:w-40 sm:h-40 mb-6" data-testid="img-logo-dark" />
                  <p className="text-white/60 text-sm mb-4" data-testid="text-logo-dark-label">Logo on Dark Background</p>
                  <a href={logoImage} download="zkencrypt-ai-logo.png" data-testid="link-download-logo-dark">
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 text-sm" data-testid="button-download-logo-dark">
                      <Download className="w-4 h-4 mr-2" />
                      Download PNG
                    </Button>
                  </a>
                </div>

                {/* Logo on Light */}
                <div className="bg-white border border-primary/30 rounded-xl p-8 sm:p-12 flex flex-col items-center justify-center" data-testid="card-logo-light">
                  <img src={logoImage} alt="ZKEncrypt AI Logo" className="w-32 h-32 sm:w-40 sm:h-40 mb-6" data-testid="img-logo-light" />
                  <p className="text-black/60 text-sm mb-4" data-testid="text-logo-light-label">Logo on Light Background</p>
                  <a href={logoImage} download="zkencrypt-ai-logo.png" data-testid="link-download-logo-light">
                    <Button variant="outline" className="border-black text-black hover:bg-black/10 text-sm" data-testid="button-download-logo-light">
                      <Download className="w-4 h-4 mr-2" />
                      Download PNG
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Color Palette Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-6 break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-section-colors">
              Color Palette
            </h2>
            <div className="bg-black/40 border border-primary/20 rounded-2xl p-6 sm:p-8">
              <p className="text-white/70 mb-8 text-sm sm:text-base break-words" data-testid="text-colors-description">
                Official hex codes and HSL values for the ZKEncrypt AI color system. Use these exact values to maintain brand consistency.
              </p>

              <div className="grid gap-4">
                {colors.map((color, index) => (
                  <div
                    key={color.name}
                    className="bg-black/40 border border-primary/10 rounded-xl p-4 sm:p-6 hover:border-primary/30 transition-colors"
                    data-testid={`card-color-${index}`}
                  >
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
                      {/* Color Preview */}
                      <div
                        className="w-20 h-20 rounded-lg border-2 border-white/20 flex-shrink-0"
                        style={{ backgroundColor: color.hex }}
                        data-testid={`preview-color-${index}`}
                      />
                      
                      {/* Color Details */}
                      <div className="flex-1 space-y-2">
                        <h3 className="text-lg font-bold text-white break-words" data-testid={`text-color-name-${index}`}>
                          {color.name}
                        </h3>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="text-white/60">HEX:</span>
                            <span className="text-primary ml-2 font-mono" data-testid={`text-color-hex-${index}`}>{color.hex}</span>
                          </div>
                          <div>
                            <span className="text-white/60">HSL:</span>
                            <span className="text-primary ml-2 font-mono" data-testid={`text-color-hsl-${index}`}>{color.hsl}</span>
                          </div>
                        </div>
                        <p className="text-white/60 text-sm break-words" data-testid={`text-color-usage-${index}`}>
                          <span className="text-white/80 font-semibold">Usage:</span> {color.usage}
                        </p>
                        <p className="text-white/40 text-xs font-mono" data-testid={`text-color-variable-${index}`}>
                          CSS Variable: {color.variable}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Typography Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-6 break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-section-typography">
              Typography
            </h2>
            <div className="bg-black/40 border border-primary/20 rounded-2xl p-6 sm:p-8">
              <p className="text-white/70 mb-8 text-sm sm:text-base break-words" data-testid="text-typography-description">
                The official fonts used in ZKEncrypt AI branding. Both fonts are available through Google Fonts.
              </p>

              <div className="grid gap-6">
                {fonts.map((font, index) => (
                  <div
                    key={font.name}
                    className="bg-black/40 border border-primary/10 rounded-xl p-6 hover:border-primary/30 transition-colors"
                    data-testid={`card-font-${index}`}
                  >
                    <h3 className="text-xl font-bold text-white mb-3 break-words" data-testid={`text-font-name-${index}`}>
                      {font.name}
                    </h3>
                    
                    {/* Example */}
                    <div className="mb-4 p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <p
                        className="text-2xl sm:text-3xl text-primary break-words"
                        style={{ fontFamily: font.fontFamily }}
                        data-testid={`text-font-example-${index}`}
                      >
                        {font.example}
                      </p>
                    </div>

                    {/* Weights */}
                    <div className="mb-3">
                      <span className="text-white/60 text-sm">Available Weights:</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {font.weights.map((weight, wIndex) => (
                          <span
                            key={wIndex}
                            className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-xs text-primary"
                            data-testid={`text-font-weight-${index}-${wIndex}`}
                          >
                            {weight}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Usage */}
                    <p className="text-white/60 text-sm break-words" data-testid={`text-font-usage-${index}`}>
                      <span className="text-white/80 font-semibold">Usage:</span> {font.usage}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Usage Guidelines Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-6 break-words" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-section-guidelines">
              Usage Guidelines
            </h2>
            <div className="bg-black/40 border border-primary/20 rounded-2xl p-6 sm:p-8">
              <p className="text-white/70 mb-8 text-sm sm:text-base break-words" data-testid="text-guidelines-description">
                Please follow these guidelines to maintain the integrity and consistency of the ZKEncrypt AI brand across all applications.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Do's */}
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6" data-testid="card-guidelines-dos">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-500" data-testid="icon-check" />
                    </div>
                    <h3 className="text-lg font-bold text-green-400 break-words" data-testid="text-dos-title">
                      Do's
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {guidelines.dos.map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm text-white/70" data-testid={`text-do-${index}`}>
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="break-words">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Don'ts */}
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6" data-testid="card-guidelines-donts">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center">
                      <X className="w-5 h-5 text-red-500" data-testid="icon-x" />
                    </div>
                    <h3 className="text-lg font-bold text-red-400 break-words" data-testid="text-donts-title">
                      Don'ts
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {guidelines.donts.map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm text-white/70" data-testid={`text-dont-${index}`}>
                        <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                        <span className="break-words">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Important Note */}
              <div className="mt-8 p-6 bg-primary/10 border border-primary/30 rounded-xl">
                <p className="text-primary font-bold text-sm sm:text-base mb-2" data-testid="text-important-note-title">
                  Important Note
                </p>
                <p className="text-white/70 text-sm break-words" data-testid="text-important-note-content">
                  Please do not stretch, recolor, or alter the logos in any way. If you have questions about proper brand usage or need assets in different formats, please contact us at{" "}
                  <a href="mailto:support@zk-labs.network" className="text-primary hover:underline" data-testid="link-contact-brand">
                    support@zk-labs.network
                  </a>
                </p>
              </div>
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  );
}
