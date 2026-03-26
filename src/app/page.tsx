"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown, AreaChart, Scale, ShieldCheck, GanttChart, Bitcoin, Gem, Shield, Github, BookOpenCheck, Landmark } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import MainLayout from "@/components/layout/MainLayout";
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Logo } from '@/components/Logo';

const FADE_UP_ANIMATION_VARIANTS = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50, duration: 0.8 } },
};

const StaggeredFeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <motion.div variants={FADE_UP_ANIMATION_VARIANTS}>
    <Card className="bg-card/50 backdrop-blur-sm border-primary/20 h-full text-center hover:border-primary/50 transition-colors duration-300">
      <CardContent className="p-6">
        <div className="mx-auto mb-4 inline-block rounded-full bg-primary/10 p-3 text-primary">
          {icon}
        </div>
        <h3 className="mb-2 font-headline text-xl font-bold text-foreground">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  </motion.div>
);

const HeroSection = () => (
  <section className="relative flex h-screen min-h-[700px] w-full flex-col items-center justify-center overflow-hidden text-center">
    <div className="absolute inset-0 animated-gradient -z-10"></div>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="container relative z-10 px-4"
    >
      <h1 
        className="font-headline text-[12vw] leading-none text-primary sm:text-8xl md:text-9xl lg:text-[10rem] text-glow"
        style={{ fontFamily: "'Alegreya', serif"}}
        lang="ar"
      >
        طهارة
      </h1>
      <p className="mt-2 font-headline text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
        Purify your wealth. Perfect your faith.
      </p>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
        The first Zakat calculator built for modern Muslims. Stocks, crypto, gold, retirement — all in one place.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link href="/#calculator" passHref>
          <Button size="lg" className="w-full sm:w-auto">Calculate Zakat</Button>
        </Link>
        <Link href="/#problem" passHref>
          <Button size="lg" variant="outline" className="w-full sm:w-auto">Learn More</Button>
        </Link>
      </div>
    </motion.div>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
      className="absolute bottom-8"
    >
      <ArrowDown className="h-6 w-6 text-primary/50" />
    </motion.div>
  </section>
);


const ProblemSection = () => (
  <motion.section 
    id="problem"
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.3 }}
    className="py-20 sm:py-32 bg-background"
  >
    <div className="container mx-auto px-4">
      <motion.h2 variants={FADE_UP_ANIMATION_VARIANTS} className="text-center font-headline text-3xl md:text-4xl font-bold text-primary mb-4">
        Calculating Zakat shouldn't require a finance degree.
      </motion.h2>
      <motion.p variants={FADE_UP_ANIMATION_VARIANTS} className="text-center text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-16">
        For the modern Muslim, tracking wealth across countless apps makes fulfilling this pillar of Islam a stressful, uncertain task.
      </motion.p>
      
      <motion.div 
        variants={{ show: { transition: { staggerChildren: 0.2 } } }}
        className="grid md:grid-cols-3 gap-8 md:gap-12"
      >
        <StaggeredFeatureCard 
          icon={<AreaChart className="h-8 w-8" />}
          title="Scattered Portfolios"
          description="Wealth spread across brokerages, crypto exchanges, and bank accounts is a nightmare to track."
        />
        <StaggeredFeatureCard 
          icon={<Scale className="h-8 w-8" />}
          title="Complex Rulings"
          description="How do you handle 401(k)s? What about stocks held for dividends vs. trading? The rules are nuanced."
        />
        <StaggeredFeatureCard 
          icon={<ShieldCheck className="h-8 w-8" />}
          title="Privacy Concerns"
          description="Connecting all your financial accounts to a single app feels risky and intrusive."
        />
      </motion.div>
    </div>
  </motion.section>
);


const SolutionSection = () => (
  <motion.section 
    id="solution"
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.3 }}
    className="py-20 sm:py-32 bg-card/30"
  >
    <div className="container mx-auto px-4">
      <motion.h2 variants={FADE_UP_ANIMATION_VARIANTS} className="text-center font-headline text-3xl md:text-4xl font-bold text-accent mb-4">
        One tool. Complete clarity. Total privacy.
      </motion.h2>
      <motion.p variants={FADE_UP_ANIMATION_VARIANTS} className="text-center text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-16">
        Taharah is designed from the ground up for the financial realities of today's Muslims.
      </motion.p>
      
      <motion.div 
        variants={{ show: { transition: { staggerChildren: 0.2 } } }}
        className="grid md:grid-cols-3 gap-8 md:gap-12"
      >
        <StaggeredFeatureCard 
          icon={
            <div className="flex justify-center gap-2">
              <GanttChart className="h-8 w-8" />
              <Bitcoin className="h-8 w-8" />
              <Gem className="h-8 w-8" />
            </div>
          }
          title="Modern Assets"
          description="Manually input your assets — from stocks and crypto to retirement funds and gold — with ease."
        />
        <StaggeredFeatureCard 
          icon={
             <div className="flex justify-center gap-2">
              <span className="font-bold">H</span>
              <span className="opacity-50">S</span>
              <span className="opacity-50">M</span>
              <span className="opacity-50">H</span>
            </div>
          }
          title="Fiqh-Verified"
          description="Select your school of thought (Hanafi, Shafi'i, etc.) to apply the correct rulings automatically."
        />
        <StaggeredFeatureCard 
          icon={<Shield className="h-8 w-8" />}
          title="100% Private"
          description="Your data never leaves your device. Everything is saved securely in your browser's local storage."
        />
      </motion.div>
    </div>
  </motion.section>
);

const TrustSection = () => (
    <motion.section 
        id="trust"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="py-20 sm:py-32 bg-background"
    >
        <div className="container mx-auto px-4 max-w-4xl">
            <motion.h2 variants={FADE_UP_ANIMATION_VARIANTS} className="text-center font-headline text-3xl md:text-4xl font-bold text-primary mb-12">
                Built on Scholarly Foundations
            </motion.h2>
            <motion.div variants={FADE_UP_ANIMATION_VARIANTS} className="flex justify-center items-center gap-8 md:gap-12 mb-16 text-muted-foreground grayscale opacity-60">
                <div className="text-center">
                    <BookOpenCheck className="h-10 w-10 mx-auto mb-2"/>
                    <p className="font-bold">AAOIFI</p>
                </div>
                 <div className="text-center">
                    <Landmark className="h-10 w-10 mx-auto mb-2"/>
                    <p className="font-bold">FCNA</p>
                </div>
                 <div className="text-center">
                    <Scale className="h-10 w-10 mx-auto mb-2"/>
                    <p className="font-bold">Classical Fiqh</p>
                </div>
            </motion.div>
            <motion.blockquote variants={FADE_UP_ANIMATION_VARIANTS} className="border-l-4 border-primary bg-muted/20 p-6 md:p-8 my-6 italic text-center text-lg md:text-xl">
                <p>"Take, [O, Muhammad], from their wealth a charity by which you purify them and cause them increase..."</p>
                <cite className="block text-right not-italic text-base text-muted-foreground mt-4">— Quran, 9:103</cite>
            </motion.blockquote>
            <motion.p variants={FADE_UP_ANIMATION_VARIANTS} className="text-center text-sm text-muted-foreground mt-8">
                Taharah is an assistive tool. Please consult your local scholar for complex cases. <Link href="/methodology" className="underline hover:text-primary">Learn more about our methodology</Link>.
            </motion.p>
        </div>
    </motion.section>
);

const Footer = () => (
  <footer className="bg-card/20 py-8">
    <div className="container mx-auto px-4 text-center text-muted-foreground">
      <div className="flex justify-center items-center gap-6 mb-4">
        <Link href="/#calculator" className="hover:text-primary transition-colors">Calculator</Link>
        <Link href="/methodology" className="hover:text-primary transition-colors">Methodology</Link>
        <a href="https://github.com/firebase/studio-extra-sauce" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
          <Github className="h-5 w-5" />
        </a>
      </div>
      <div className="flex justify-center items-center gap-2 text-sm">
        <Logo className="opacity-50" />
        <span>|</span>
        <div className="inline-block bg-primary/20 text-primary font-bold text-xs px-2 py-1 rounded">
          Ramadan Hacks 2026
        </div>
      </div>
    </div>
  </footer>
);

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full bg-[#1A1A26]">
      <Header />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <TrustSection />
        
        {/* PREVIEW SECTION */}
        <section className="py-20 sm:py-32 bg-background/95 backdrop-blur-sm">
           <motion.div 
            id="preview"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="container mx-auto px-4"
          >
            <motion.h2 variants={FADE_UP_ANIMATION_VARIANTS} className="text-center font-headline text-4xl md:text-5xl font-bold text-primary mb-4">Try It Yourself</motion.h2>
            <motion.p variants={FADE_UP_ANIMATION_VARIANTS} className="text-center text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12">The full calculator is live below. Your data is private and never leaves your computer.</motion.p>
            <motion.div variants={FADE_UP_ANIMATION_VARIANTS}>
              <MainLayout />
            </motion.div>
          </motion.div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
