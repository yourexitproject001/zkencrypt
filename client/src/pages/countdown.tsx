import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Rocket, Calendar, Clock, Zap, Shield, Lock, Bot } from "lucide-react";
import logoImage from "@assets/Frame 1171274983_1762264065341.png";
import InteractiveDots from "@/components/InteractiveDots";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 });
  
  useEffect(() => {
    const calculateTimeLeft = (): TimeLeft => {
      // Monday, November 17, 2025, 22:00 WIB (UTC+7) = 15:00 UTC
      const targetDate = new Date('2025-11-17T15:00:00Z').getTime();
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
          total: difference
        };
      }

      return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const isLaunched = timeLeft.total <= 0;

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden" style={{ fontFamily: 'Share Tech Mono, monospace' }}>
      <InteractiveDots />
      <div className="fixed inset-0 grid-pattern opacity-20 pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-primary/20 bg-black/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex h-14 items-center justify-between text-xs">
            <Link href="/">
              <div className="flex items-center gap-3 cursor-pointer" data-testid="link-home">
                <img src={logoImage} alt="ZKEncrypt AI" className="w-8 h-8 sm:w-10 sm:h-10" data-testid="img-logo-nav" />
                <span className="text-sm sm:text-lg font-bold text-primary" style={{ fontFamily: 'Orbitron, monospace' }}>ZKEncrypt AI</span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-6 text-white/60">
              <Link href="/iq" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-iq">
                IQ
              </Link>
              <Link href="/blog" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-blog">
                Blog
              </Link>
              <a href="https://zkencrypt-ai.gitbook.io/zkencrypt-ai" target="_blank" rel="noopener noreferrer" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-docs">Documentation</a>
              <a href="https://github.com/ZKEncrypt-AI" target="_blank" rel="noopener noreferrer" className="hover:text-primary cursor-pointer transition-colors" data-testid="link-github-nav">GitHub</a>
            </div>

            <Link href="/">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 text-xs font-bold px-4 sm:px-6" data-testid="button-back-home">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Icon */}
            <motion.div
              className="flex justify-center mb-8"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center" data-testid="icon-rocket">
                <Rocket className="w-10 h-10 sm:w-12 sm:h-12 text-primary" />
              </div>
            </motion.div>

            {/* Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-countdown-title">
              Dashboard
              <br />
              <span className="text-primary">Launch Countdown</span>
            </h1>

            <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto mb-12" data-testid="text-countdown-subtitle">
              {isLaunched 
                ? "The ZKEncrypt AI Dashboard is now live! Start exploring privacy-preserving AI infrastructure."
                : "Get ready for the next generation of privacy-preserving AI infrastructure. The ZKEncrypt AI Dashboard is launching soon."
              }
            </p>

            {/* Countdown Timer */}
            {!isLaunched ? (
              <motion.div
                className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mb-12"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                {[
                  { value: timeLeft.days, label: "Days", icon: Calendar },
                  { value: timeLeft.hours, label: "Hours", icon: Clock },
                  { value: timeLeft.minutes, label: "Minutes", icon: Zap },
                  { value: timeLeft.seconds, label: "Seconds", icon: Zap }
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    className="relative group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <div className="relative bg-black border-2 border-primary/30 rounded-2xl p-6 sm:p-8 hover:border-primary transition-all duration-300 group-hover:scale-105" data-testid={`timer-${item.label.toLowerCase()}`}>
                      <div className="absolute inset-0 bg-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      <div className="relative z-10">
                        <item.icon className="w-6 h-6 text-primary/60 mx-auto mb-3" data-testid={`icon-${item.label.toLowerCase()}`} />
                        <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-2" style={{ fontFamily: 'Orbitron, monospace' }} data-testid={`value-${item.label.toLowerCase()}`}>
                          {String(item.value).padStart(2, '0')}
                        </div>
                        <div className="text-xs sm:text-sm text-white/60 uppercase tracking-wider" data-testid={`label-${item.label.toLowerCase()}`}>
                          {item.label}
                        </div>
                      </div>

                      {/* Glow Effect */}
                      <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary/0 rounded-2xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-300" />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                className="mb-12"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <div className="text-6xl sm:text-8xl font-bold text-primary mb-4" style={{ fontFamily: 'Orbitron, monospace' }} data-testid="text-launched">
                  LIVE NOW! 🚀
                </div>
              </motion.div>
            )}

            {/* Launch Info */}
            <motion.div
              className="bg-black/40 border border-primary/30 rounded-xl p-6 sm:p-8 backdrop-blur-sm mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              data-testid="container-launch-info"
            >
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/70">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary" data-testid="icon-calendar" />
                  <span className="text-sm sm:text-base" data-testid="text-launch-date">Monday, November 17, 2025</span>
                </div>
                <div className="hidden sm:block w-px h-6 bg-primary/30" />
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary" data-testid="icon-clock" />
                  <span className="text-sm sm:text-base" data-testid="text-launch-time">15:00 UTC</span>
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
            >
              {isLaunched ? (
                <Link href="/dapp">
                  <Button className="bg-primary text-black hover:bg-primary/90 px-8 py-6 text-base font-bold w-full sm:w-auto" data-testid="button-launch-dashboard">
                    Launch Dashboard
                  </Button>
                </Link>
              ) : (
                <>
                  <a href="https://twitter.com/ZKEncrypt" target="_blank" rel="noopener noreferrer">
                    <Button className="bg-primary text-black hover:bg-primary/90 px-8 py-6 text-base font-bold w-full sm:w-auto" data-testid="button-notify">
                      Get Notified on Twitter
                    </Button>
                  </a>
                  <Link href="/">
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 px-8 py-6 text-base w-full sm:w-auto" data-testid="button-learn-more">
                      Learn More
                    </Button>
                  </Link>
                </>
              )}
            </motion.div>
          </motion.div>

          {/* Features Preview */}
          <motion.div
            className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
          >
            {[
              {
                title: "FHE Encryption",
                description: "Fully homomorphic encryption for AI agents",
                Icon: Lock
              },
              {
                title: "x402 Payments",
                description: "Micropayments on Solana blockchain",
                Icon: Zap
              },
              {
                title: "Private AI",
                description: "Encrypted computation & verifiable results",
                Icon: Bot
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                className="bg-black/40 border border-primary/20 rounded-xl p-6 hover:border-primary/60 transition-all duration-300 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + index * 0.1 }}
                data-testid={`feature-${index}`}
              >
                <feature.Icon className="w-12 h-12 text-primary mb-4 mx-auto" data-testid={`feature-icon-${index}`} />
                <h3 className="text-lg font-bold text-primary mb-2" style={{ fontFamily: 'Orbitron, monospace' }} data-testid={`feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-sm text-white/60" data-testid={`feature-description-${index}`}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
