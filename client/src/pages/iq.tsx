import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Bot, Sparkles } from "lucide-react";
import { Link } from "wouter";
import InteractiveDots from "@/components/InteractiveDots";

export default function IQ() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Interactive Background */}
      <InteractiveDots />

      {/* Grid Pattern Overlay */}
      <div className="fixed inset-0 grid-pattern opacity-20 pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="border-b border-primary/20 bg-black/80 backdrop-blur-lg sticky top-0 z-50"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-8 py-4 sm:py-6">
            <Link href="/" data-testid="link-back-home">
              <Button variant="ghost" className="text-primary hover:bg-primary/10 mb-4" data-testid="button-back">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div className="flex items-center gap-3 mb-2">
              <Bot className="w-8 h-8 text-primary" data-testid="icon-iq" />
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="heading-iq">
                ZKEncrypt AI - IQ
              </h1>
            </div>
            <p className="text-white/70 text-sm sm:text-base max-w-3xl" data-testid="text-iq-description">
              Your intelligent AI assistant powered by AIDEN. Ask questions about ZKEncrypt AI, blockchain technology, FHE, and more.
            </p>
          </div>
        </motion.header>

        {/* Chatbot Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto max-w-7xl px-4 sm:px-8 py-8 sm:py-12"
        >
          {/* Info Card */}
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30 rounded-xl p-4 sm:p-6 mb-8" data-testid="card-iq-info">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-primary mt-1 flex-shrink-0" data-testid="icon-sparkles" />
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-primary mb-2" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="heading-iq-info">
                  AI-Powered Intelligence
                </h2>
                <p className="text-white/70 text-sm sm:text-base" data-testid="text-iq-info">
                  Get instant answers about ZKEncrypt AI's technology, features, and documentation. The chatbot can help you understand FHE, x402 payments, and our ecosystem.
                </p>
              </div>
            </div>
          </div>

          {/* Iframe Container */}
          <div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/40 rounded-xl overflow-hidden shadow-2xl shadow-primary/20" data-testid="container-iframe">
            <iframe
              src="https://aiden-js-embedding.vercel.app/?apiKey=9c7657be-f569-43c5-b609-c76ae67f096b&customization=eyJzdHlsZXMiOnsiaGVhZGVyQ29sb3IiOiIjZDJmZDg0IiwicHJpbWFyeUNvbG9yIjoiI2QyZmQ4NCIsImlucHV0Q29sb3IiOiIjMWExYTFhIiwiYmFja2dyb3VuZENvbG9yIjoiIzBhMGEwYSIsImNhcmRDb2xvciI6IiMxYTFhMWEiLCJ0ZXh0Q29sb3IiOiIjZmZmZmZmIiwiYm9yZGVyQ29sb3IiOiIjZDJmZDg0IiwiaGVhZGVyVGV4dENvbG9yIjoiI2ZmZmZmZiJ9LCJkZWJ1Z09wdGlvbnMiOnsic2NvcGUiOlsiaXEtd2lraSIsImNvaW5nZWNrbyIsImRlZmlsbGFtYSIsImRlYmFuayIsImZyYXgiLCJpcS1kb2NzIiwiYWlkZW4iLCJldGhlcnNjYW4iLCJpY3BBcGkiLCJpcS1haSJdfSwibGFuZ3VhZ2UiOiJlbiJ9Cg=="
              className="w-full h-[350px] sm:h-[450px] md:h-[550px] lg:h-[650px]"
              title="AIDEN Embed"
              style={{ border: 0, overflow: 'hidden' }}
              data-testid="iframe-aiden"
            />
          </div>

          {/* Additional Info */}
          <div className="mt-8 grid md:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-black border border-primary/30 rounded-xl p-4 sm:p-6" data-testid="card-feature-1">
              <h3 className="text-lg font-bold text-primary mb-2" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="heading-feature-1">
                Real-time Answers
              </h3>
              <p className="text-white/70 text-sm" data-testid="text-feature-1">
                Get instant responses to your questions about ZKEncrypt AI technology and features.
              </p>
            </div>

            <div className="bg-black border border-primary/30 rounded-xl p-4 sm:p-6" data-testid="card-feature-2">
              <h3 className="text-lg font-bold text-primary mb-2" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="heading-feature-2">
                Multi-Source Knowledge
              </h3>
              <p className="text-white/70 text-sm" data-testid="text-feature-2">
                Access information from IQ Wiki, documentation, DeFi platforms, and blockchain data.
              </p>
            </div>

            <div className="bg-black border border-primary/30 rounded-xl p-4 sm:p-6" data-testid="card-feature-3">
              <h3 className="text-lg font-bold text-primary mb-2" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="heading-feature-3">
                24/7 Availability
              </h3>
              <p className="text-white/70 text-sm" data-testid="text-feature-3">
                The AI assistant is always available to help you navigate the ZKEncrypt ecosystem.
              </p>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
