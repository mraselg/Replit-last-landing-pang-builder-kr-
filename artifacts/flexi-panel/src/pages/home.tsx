import { useRef, useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowRight, Sparkles, Zap, DollarSign, Clock, Repeat, Key, Palette, Rocket, ShoppingBag, GraduationCap, Wrench, CalendarDays, UtensilsCrossed, Smartphone, Layers, Globe, Search, Languages, Code2, Check, Star, Quote } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { PublicLayout } from '@/layouts/public-layout';
import { useLanguage } from '@/hooks/use-language';
import { FadeInUp, StaggerContainer, StaggerItem, ParallaxBlob, CountUp, Marquee, BiMarquee, TiltCard, SpotlightCard, TypeRotate } from '@/components/motion';
import { BuilderMockup, ThemeMockup } from '@/components/builder-mockup';
import { cn } from '@/lib/utils';

type ThemeKind = 'ecommerce' | 'course' | 'service' | 'event' | 'restaurant' | 'app';

export default function Home() {
  const { language } = useLanguage();
  const [, setLocation] = useLocation();
  const reduce = useReducedMotion();
  const [billing, setBilling] = useState<'monthly' | 'lifetime'>('lifetime');
  const [activeCat, setActiveCat] = useState<ThemeKind>('ecommerce');
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 80%', 'end 20%'] });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const isBn = language === 'bn';

  const rotateWords = isBn
    ? ['প্রিমিয়াম ল্যান্ডিং পেজ', 'হাই-কনভার্টিং ফানেল', 'প্রো পোর্টফোলিও']
    : ['Premium Landing Page', 'High-Converting Funnel', 'Pro Portfolio'];

  const trustLogos = ['Daraz', 'Pathao', 'Chaldal', 'bKash', 'Nagad', '10 Minute School', 'Foodi', 'Sheba.xyz', 'Pickaboo', 'Evaly'];

  const stats = [
    { to: 10000, suffix: '+', label: isBn ? 'পেজ তৈরি হয়েছে' : 'Pages built' },
    { to: 50000, suffix: '+', label: isBn ? 'ভিজিটর সার্ভ' : 'Visitors served' },
    { to: 99, suffix: '.9%', label: isBn ? 'আপটাইম' : 'Uptime' },
    { to: 49, suffix: '★', label: isBn ? 'গ্রাহক রেটিং' : 'Customer rating', divisor: 10 },
  ];

  const categories: { key: ThemeKind; label: string; icon: typeof ShoppingBag }[] = [
    { key: 'ecommerce', label: isBn ? 'ই-কমার্স' : 'E-commerce', icon: ShoppingBag },
    { key: 'course', label: isBn ? 'কোর্স' : 'Course', icon: GraduationCap },
    { key: 'service', label: isBn ? 'সার্ভিস' : 'Service', icon: Wrench },
    { key: 'event', label: isBn ? 'ইভেন্ট' : 'Event', icon: CalendarDays },
    { key: 'restaurant', label: isBn ? 'রেস্টুরেন্ট' : 'Restaurant', icon: UtensilsCrossed },
    { key: 'app', label: isBn ? 'অ্যাপ' : 'App', icon: Smartphone },
  ];

  const features = [
    { icon: Layers, title: isBn ? 'ড্রাগ-এন্ড-ড্রপ এডিটর' : 'Drag-and-drop Editor', desc: isBn ? 'সেকশন আর ব্লক টেনে এনে নিজের মতো সাজান। পিক্সেল-পারফেক্ট কন্ট্রোল, কোডিং নয়।' : 'Drag sections and blocks into place. Pixel-perfect control, no code.', big: true },
    { icon: Smartphone, title: isBn ? 'মোবাইল রেসপনসিভ' : 'Mobile Responsive', desc: isBn ? 'প্রতিটি থিম মোবাইলে দারুণ দেখায়।' : 'Every theme looks stunning on mobile.' },
    { icon: Globe, title: isBn ? 'কাস্টম ডোমেইন' : 'Custom Domain', desc: isBn ? 'নিজের ডোমেইন কানেক্ট করুন।' : 'Connect your own domain.' },
    { icon: Search, title: isBn ? 'SEO অপ্টিমাইজড' : 'SEO Optimized', desc: isBn ? 'গুগলে দ্রুত র‌্যাংক।' : 'Built to rank fast.' },
    { icon: Languages, title: isBn ? 'বাংলা সাপোর্ট' : 'Bangla Support', desc: isBn ? 'সম্পূর্ণ বাংলা।' : 'Full Bangla UI.' },
    { icon: Code2, title: isBn ? 'কাস্টম কোড' : 'Custom Code', desc: isBn ? 'নিজের HTML/CSS যোগ করুন।' : 'Add your own HTML/CSS.' },
  ];

  const testimonials = [
    { name: 'রুবিনা আহমেদ', role: isBn ? 'মালিক, রুবিনা ফ্যাশন' : 'Owner, Rubina Fashion', quote: isBn ? '২ ঘণ্টায় আমার অনলাইন স্টোর লঞ্চ করেছি। বিকাশ পেমেন্ট সাপোর্ট থাকায় অর্ডার আসছে সরাসরি।' : 'Launched my store in 2 hours. bKash support means orders just flow in.' },
    { name: 'Tahmid Karim', role: isBn ? 'ফ্রিল্যান্সার' : 'Freelancer', quote: isBn ? 'ক্লায়েন্টের জন্য ১০টা পেজ বানিয়েছি, একটা সপ্তাহেই। আগে এতে মাস লেগে যেত।' : 'Built 10 client pages in a week. Used to take me months.' },
    { name: 'Mahmuda Sultana', role: isBn ? 'কোর্স ক্রিয়েটর' : 'Course Creator', quote: isBn ? 'বাংলা টেমপ্লেটগুলো অসাধারণ। কনভার্শন রেট দ্বিগুণ হয়েছে।' : 'The Bangla templates are gorgeous. My conversion rate doubled.' },
    { name: 'Rifat Hasan', role: isBn ? 'এজেন্সি ফাউন্ডার' : 'Agency Founder', quote: isBn ? 'আমাদের পুরো এজেন্সি FlexiPage-এ চলে এসেছে। ROI পাগল।' : 'My whole agency moved to FlexiPage. The ROI is wild.' },
    { name: 'Nasrin Akhtar', role: isBn ? 'রেস্টুরেন্ট মালিক' : 'Restaurant Owner', quote: isBn ? 'মেনু আপডেট করি নিজেই, ৫ মিনিটে। কারো সাহায্য লাগে না।' : 'I update my menu myself in 5 minutes. No developer needed.' },
    { name: 'Imran Hossain', role: isBn ? 'কনসালট্যান্ট' : 'Consultant', quote: isBn ? 'লাইফটাইম প্ল্যান কিনে এক বছরে ৩x রিটার্ন।' : 'Bought lifetime, made 3x my money in a year.' },
  ];

  const plans = [
    { key: 'basic', label: isBn ? 'বেসিক' : 'Basic', price: { monthly: 199, lifetime: 999 }, popular: false, desc: isBn ? 'ছোট ব্যবসার জন্য' : 'For small businesses', features: isBn ? ['১টি ল্যান্ডিং পেজ', '৫টি বেসিক থিম', 'মোবাইল রেসপনসিভ', 'ইমেইল সাপোর্ট'] : ['1 Landing Page', '5 Basic Themes', 'Mobile Responsive', 'Email Support'] },
    { key: 'pro', label: isBn ? 'প্রো' : 'Pro', price: { monthly: 399, lifetime: 1999 }, popular: true, desc: isBn ? 'গ্রোয়িং উদ্যোক্তাদের জন্য' : 'For growing entrepreneurs', features: isBn ? ['আনলিমিটেড পেজ', 'সব প্রিমিয়াম থিম', 'কাস্টম ডোমেইন', 'SEO অপ্টিমাইজেশন', 'প্রায়োরিটি সাপোর্ট'] : ['Unlimited Pages', 'All Premium Themes', 'Custom Domain', 'SEO Optimization', 'Priority Support'] },
    { key: 'business', label: isBn ? 'বিজনেস' : 'Business', price: { monthly: 999, lifetime: 4999 }, popular: false, desc: isBn ? 'এজেন্সি ও বড় টিমের জন্য' : 'For agencies & teams', features: isBn ? ['প্রো\'র সব কিছু', 'অ্যানালিটিক্স ড্যাশবোর্ড', 'টিম অ্যাক্সেস', 'এজেন্সি লাইসেন্স', 'ডেডিকেটেড সাপোর্ট'] : ['Everything in Pro', 'Analytics Dashboard', 'Team Access', 'Agency License', 'Dedicated Support'] },
  ];

  const steps = [
    { icon: Key, title: isBn ? 'সাইন আপ করুন' : 'Sign Up', desc: isBn ? 'মাত্র ৩০ সেকেন্ডে অ্যাকাউন্ট খুলুন। কোন ক্রেডিট কার্ড লাগবে না।' : 'Create an account in 30 seconds. No credit card required.' },
    { icon: Palette, title: isBn ? 'থিম বেছে নিন' : 'Pick a Theme', desc: isBn ? '১০০+ প্রিমিয়াম থিম থেকে বেছে নিন এবং সম্পাদনা করুন।' : 'Choose from 100+ premium themes and customize visually.' },
    { icon: Rocket, title: isBn ? 'লঞ্চ করুন' : 'Launch It', desc: isBn ? 'এক ক্লিকে আপনার নিজস্ব ডোমেইনে পেজ পাবলিশ করুন।' : 'Publish to your own domain in a single click.' },
  ];

  return (
    <PublicLayout>
      {/* HERO */}
      <section id="magic" className="relative overflow-hidden pt-16 pb-24">
        <ParallaxBlob className="top-10 -left-20" color="primary" size={420} />
        <ParallaxBlob className="top-40 -right-20" color="accent" size={420} intensity={-22} />

        <div className="container relative">
          <div className="mx-auto max-w-4xl text-center">
            <FadeInUp>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                {isBn ? 'বাংলাদেশের #১ ল্যান্ডিং পেজ বিল্ডার' : "Bangladesh's #1 Landing Page Builder"}
              </div>
            </FadeInUp>

            <FadeInUp delay={0.05}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
                <span className="block">{isBn ? 'মাত্র ৫ মিনিটে' : 'In Just 5 Minutes,'}</span>
                <span className="block min-h-[1.1em]">
                  <TypeRotate words={rotateWords} />
                </span>
                <span className="block text-foreground/80 text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-3">{isBn ? 'কোডিং ছাড়াই বানান' : 'Without Writing Code'}</span>
              </h1>
            </FadeInUp>

            <FadeInUp delay={0.15}>
              <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
                {isBn
                  ? 'ড্রাগ-এন্ড-ড্রপ এডিটর, প্রিমিয়াম থিম, বিকাশ/নগদ পেমেন্ট সাপোর্ট। আপনার ব্যবসা অনলাইনে আনতে যা যা লাগে — সব এক জায়গায়।'
                  : 'Drag-and-drop editor, premium themes, bKash/Nagad payment support. Everything you need to bring your business online — all in one place.'}
              </p>
            </FadeInUp>

            <FadeInUp delay={0.25}>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <motion.div whileHover={reduce ? undefined : { scale: 1.04 }} whileTap={reduce ? undefined : { scale: 0.97 }}>
                  <Button size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-glow text-base h-12 px-8" onClick={() => setLocation('/register')} data-testid="button-hero-cta">
                    {isBn ? 'ফ্রি শুরু করুন' : 'Start for Free'} <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </motion.div>
                <motion.div whileHover={reduce ? undefined : { scale: 1.04 }} whileTap={reduce ? undefined : { scale: 0.97 }}>
                  <Button size="lg" variant="outline" className="h-12 px-8 border-border" onClick={() => document.getElementById('themes')?.scrollIntoView({ behavior: 'smooth' })}>
                    <Zap className="mr-1 h-4 w-4" /> {isBn ? 'থিম দেখুন' : 'View Themes'}
                  </Button>
                </motion.div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.35}>
              <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
                <div className="flex -space-x-3">
                  {[
                    'https://i.pravatar.cc/80?img=12',
                    'https://i.pravatar.cc/80?img=47',
                    'https://i.pravatar.cc/80?img=32',
                    'https://i.pravatar.cc/80?img=68',
                    'https://i.pravatar.cc/80?img=23',
                  ].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`Customer ${i + 1}`}
                      loading="lazy"
                      className="h-9 w-9 rounded-full border-2 border-background object-cover shadow-sm"
                    />
                  ))}
                  <div className="h-9 w-9 rounded-full border-2 border-background bg-gradient-primary text-primary-foreground text-[10px] font-bold grid place-items-center shadow-glow">
                    +10K
                  </div>
                </div>
                <div className="text-left">
                  <div className="flex gap-0.5 items-center">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />)}
                    <span className="ml-1.5 text-xs font-bold">4.9</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{isBn ? '১০,০০০+ উদ্যোক্তা ব্যবহার করছেন' : '10,000+ entrepreneurs trust FlexiPage'}</span>
                </div>
              </div>
            </FadeInUp>
          </div>

          {/* Builder Mockup — clickable */}
          <FadeInUp delay={0.45}>
            <motion.button
              type="button"
              onClick={() => setLocation('/register')}
              whileHover={reduce ? undefined : { y: -4, scale: 1.01 }}
              whileTap={reduce ? undefined : { scale: 0.995 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="group mt-16 sm:mt-20 relative max-w-5xl mx-auto block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl"
              aria-label={isBn ? 'বিল্ডার চালু করুন' : 'Try the builder'}
              data-testid="button-hero-mockup"
            >
              <BuilderMockup isBn={isBn} />
              {/* Click-prompt overlay */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl flex items-end justify-center pb-6 sm:pb-10 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                <span className="inline-flex items-center gap-2 rounded-full bg-gradient-primary text-primary-foreground px-4 py-2 text-xs sm:text-sm font-semibold shadow-glow">
                  <Zap className="h-4 w-4" />
                  {isBn ? 'বিল্ডার চালু করুন' : 'Try the builder — free'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.button>
          </FadeInUp>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="py-12 border-y border-border/30 bg-card/20">
        <div className="container">
          <FadeInUp>
            <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground mb-8">
              {isBn ? 'বাংলাদেশের শীর্ষ ব্র্যান্ডগুলো বিশ্বাস করে' : 'Trusted by leading Bangladeshi brands'}
            </p>
          </FadeInUp>
          <BiMarquee speed={45} className="opacity-60">
            {trustLogos.map((logo) => (
              <div key={logo} className="text-2xl font-bold tracking-tight text-muted-foreground/80 hover:text-foreground transition-colors whitespace-nowrap">
                {logo}
              </div>
            ))}
          </BiMarquee>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 relative">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <FadeInUp key={i} delay={i * 0.06}>
                <div className="text-center glass rounded-2xl p-6 hover:border-primary/40 transition-colors">
                  <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gradient mb-2">
                    {s.divisor ? <CountUp to={s.to / s.divisor} suffix={s.suffix} decimals={1} /> : <CountUp to={s.to} suffix={s.suffix} />}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground">{s.label}</div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section id="why" className="py-24 relative">
        <div className="container">
          <FadeInUp className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-sm font-semibold text-destructive uppercase tracking-wider mb-3">{isBn ? 'সমস্যা' : 'The Problem'}</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              {isBn ? 'ওয়েবসাইট বানাতে কেন এত কষ্ট?' : 'Why is building a website so hard?'}
            </h2>
          </FadeInUp>
          <StaggerContainer className="grid md:grid-cols-3 gap-6">
            {[
              { icon: DollarSign, title: isBn ? 'খুব ব্যয়বহুল' : 'Too Expensive', desc: isBn ? 'ডেভেলপারকে দিতে হয় ১৫,০০০-৫০,০০০ টাকা।' : 'Developers charge ৳15,000–50,000 per page.' },
              { icon: Clock, title: isBn ? 'অনেক সময় লাগে' : 'Takes Too Long', desc: isBn ? 'একটি পেজ বানাতে লাগে ১-২ সপ্তাহ।' : 'A single page takes 1–2 weeks.' },
              { icon: Repeat, title: isBn ? 'বারবার পরিবর্তন কঠিন' : 'Edits Are Painful', desc: isBn ? 'ছোট পরিবর্তনেও আবার ডেভেলপারের কাছে যেতে হয়।' : 'Even small edits require going back to the developer.' },
            ].map((it, i) => (
              <StaggerItem key={i}>
                <div className="glass rounded-2xl p-6 h-full hover:border-destructive/40 transition-colors group">
                  <div className="grid place-items-center h-12 w-12 rounded-xl bg-destructive/10 text-destructive mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                    <it.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{it.title}</h3>
                  <p className="text-sm text-muted-foreground">{it.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* HOW IT WORKS — TIMELINE */}
      <section className="py-24 relative">
        <div className="container max-w-4xl">
          <FadeInUp className="text-center mb-16">
            <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">{isBn ? 'সমাধান' : 'How it Works'}</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">{isBn ? '৩টি ধাপে রেডি' : 'Ready in 3 Steps'}</h2>
            <p className="mt-4 text-muted-foreground">{isBn ? 'আজই শুরু করুন, আজই লঞ্চ করুন' : 'Start today, launch today'}</p>
          </FadeInUp>

          <div ref={timelineRef} className="relative">
            {/* Animated SVG path that draws as user scrolls */}
            <svg
              className="absolute left-6 md:left-1/2 top-0 bottom-0 h-full w-3 md:-translate-x-1/2 pointer-events-none"
              viewBox="0 0 12 600"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="timeline-grad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" />
                  <stop offset="50%" stopColor="hsl(var(--accent))" />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M 6 0 Q 6 150 6 300 T 6 600" stroke="hsl(var(--border))" strokeWidth="2" strokeLinecap="round" />
              <motion.path
                d="M 6 0 Q 6 150 6 300 T 6 600"
                stroke="url(#timeline-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ pathLength: reduce ? 1 : pathLength }}
              />
            </svg>

            <div className="space-y-12">
              {steps.map((s, i) => (
                <FadeInUp key={i} delay={i * 0.1}>
                  <div className={cn('relative flex items-start gap-6 md:gap-12', i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse')}>
                    {/* Node */}
                    <div className="relative z-10 shrink-0">
                      <motion.div
                        whileInView={reduce ? undefined : { scale: [0.5, 1.2, 1] }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        className="grid place-items-center h-12 w-12 rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow ring-4 ring-background"
                      >
                        <s.icon className="h-5 w-5" />
                      </motion.div>
                    </div>
                    {/* Card */}
                    <div className={cn('flex-1 md:max-w-md', i % 2 === 0 ? 'md:text-left' : 'md:text-right')}>
                      <div className="glass rounded-2xl p-6 hover:shadow-glow transition-shadow">
                        <div className="text-xs uppercase tracking-wider text-primary font-bold mb-1">Step 0{i + 1}</div>
                        <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                        <p className="text-sm text-muted-foreground">{s.desc}</p>
                      </div>
                    </div>
                    {/* Spacer for alternating */}
                    <div className="hidden md:block flex-1 max-w-md" />
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* THEMES */}
      <section id="themes" className="py-24 relative">
        <div className="container">
          <FadeInUp className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">{isBn ? 'থিম গ্যালারি' : 'Theme Gallery'}</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              {isBn ? 'প্রতিটি ব্যবসার জন্য থিম' : 'A theme for every business'}
            </h2>
            <p className="mt-4 text-muted-foreground">{isBn ? '১০০+ প্রিমিয়াম, কনভার্শন-অপ্টিমাইজড টেমপ্লেট' : '100+ premium, conversion-optimized templates'}</p>
          </FadeInUp>

          {/* Sliding category tabs */}
          <FadeInUp className="flex flex-wrap justify-center gap-2 mb-10">
            <div className="inline-flex items-center gap-1 p-1 rounded-full glass">
              {categories.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setActiveCat(c.key)}
                  className={cn(
                    'relative px-4 py-2 text-sm font-medium rounded-full transition-colors flex items-center gap-1.5',
                    activeCat === c.key ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                  data-testid={`tab-cat-${c.key}`}
                >
                  {activeCat === c.key && (
                    <motion.span layoutId={reduce ? undefined : 'cat-pill'} className="absolute inset-0 rounded-full bg-gradient-primary shadow-glow" transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 30 }} />
                  )}
                  <c.icon className="h-3.5 w-3.5 relative" />
                  <span className="relative">{c.label}</span>
                </button>
              ))}
            </div>
          </FadeInUp>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <StaggerItem key={n}>
                <TiltCard className="group cursor-pointer" max={6}>
                  <div className="relative" onClick={() => setLocation(`/themes?cat=${activeCat}`)}>
                    <ThemeMockup kind={activeCat} label={`${categories.find(c => c.key === activeCat)?.label} #${n}`} />
                    <div className="absolute inset-0 rounded-xl bg-background/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="bg-gradient-primary text-primary-foreground text-sm font-semibold px-4 py-2 rounded-full shadow-glow inline-flex items-center gap-1.5">
                        <Zap className="h-4 w-4" /> {isBn ? 'লাইভ ডেমো' : 'Live Demo'}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeInUp className="text-center mt-10">
            <Button variant="outline" size="lg" onClick={() => setLocation('/themes')} className="border-primary/40 hover:border-primary hover:shadow-glow">
              {isBn ? 'সব থিম দেখুন' : 'Browse All Themes'} <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </FadeInUp>
        </div>
      </section>

      {/* FEATURES — BENTO */}
      <section className="py-24 relative">
        <div className="container">
          <FadeInUp className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">{isBn ? 'ফিচার' : 'Features'}</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              {isBn ? 'যা যা আপনি পাবেন' : 'Everything you need to win'}
            </h2>
          </FadeInUp>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-fr">
            {features.map((it, i) => (
              <StaggerItem key={i} className={it.big ? 'sm:col-span-2 lg:row-span-2' : ''}>
                <SpotlightCard className="glass rounded-2xl p-6 h-full hover:border-primary/40 transition-colors flex flex-col">
                  <motion.div
                    whileHover={reduce ? undefined : { rotate: -8, scale: 1.1 }}
                    className="grid place-items-center h-12 w-12 rounded-xl bg-gradient-primary text-primary-foreground mb-4 shadow-glow shrink-0"
                  >
                    <it.icon className="h-6 w-6" />
                  </motion.div>
                  <h3 className={cn('font-semibold mb-2', it.big ? 'text-2xl' : 'text-lg')}>{it.title}</h3>
                  <p className={cn('text-muted-foreground', it.big ? 'text-base' : 'text-sm')}>{it.desc}</p>
                  {it.big && (
                    <div className="mt-auto pt-6 grid grid-cols-3 gap-2">
                      {[...Array(6)].map((_, k) => (
                        <motion.div
                          key={k}
                          animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 2.4, delay: k * 0.15, repeat: Infinity }}
                          className="aspect-square rounded-lg bg-gradient-to-br from-primary/30 to-accent/30 border border-border/40"
                        />
                      ))}
                    </div>
                  )}
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mb-12">
          <FadeInUp className="text-center max-w-2xl mx-auto">
            <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">{isBn ? 'গ্রাহক রিভিউ' : 'Loved by Builders'}</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              {isBn ? 'আমাদের গ্রাহকরা যা বলেন' : 'What our customers say'}
            </h2>
          </FadeInUp>
        </div>

        <div className="space-y-6">
          {[0, 1].map((row) => (
            <Marquee key={row} direction={row % 2 === 0 ? 'left' : 'right'} speed={60}>
              {[...testimonials, ...testimonials].slice(row * 3, row * 3 + 6).map((t, i) => (
                <div key={i} className="w-[340px] sm:w-[380px] shrink-0">
                  <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-primary/40 via-accent/30 to-transparent">
                    <div className="rounded-2xl bg-card/90 backdrop-blur-md p-6 h-full">
                      <Quote className="h-5 w-5 text-primary mb-3 opacity-60" />
                      <p className="text-sm text-foreground/90 mb-4 leading-relaxed">"{t.quote}"</p>
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-primary-foreground font-bold text-sm">
                          {t.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                        </div>
                        <div>
                          <div className="text-sm font-semibold">{t.name}</div>
                          <div className="text-xs text-muted-foreground">{t.role}</div>
                        </div>
                        <div className="ml-auto flex gap-0.5">
                          {[...Array(5)].map((_, k) => <Star key={k} className="h-3 w-3 fill-primary text-primary" />)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Marquee>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-[36rem] rounded-full bg-primary/10 blur-[120px]" />
        <div className="container relative">
          <FadeInUp className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">{isBn ? 'মূল্য' : 'Pricing'}</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">{isBn ? 'সহজ, স্বচ্ছ মূল্য' : 'Simple, transparent pricing'}</h2>
            <p className="mt-4 text-muted-foreground">{isBn ? 'একবার পেমেন্ট, সারাজীবন ব্যবহার' : 'Pick a plan that fits your business'}</p>
          </FadeInUp>

          <FadeInUp className="flex justify-center mb-10">
            <div className="inline-flex items-center gap-1 p-1 rounded-full glass">
              {(['monthly', 'lifetime'] as const).map((b) => (
                <button
                  key={b}
                  onClick={() => setBilling(b)}
                  className={cn(
                    'relative px-5 py-2 text-sm font-medium rounded-full transition-colors',
                    billing === b ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                  data-testid={`button-billing-${b}`}
                >
                  {billing === b && (
                    <motion.span layoutId={reduce ? undefined : 'billing-pill'} className="absolute inset-0 rounded-full bg-gradient-primary shadow-glow" transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 30 }} />
                  )}
                  <span className="relative">
                    {b === 'monthly' ? (isBn ? 'মাসিক' : 'Monthly') : (isBn ? 'লাইফটাইম' : 'Lifetime')}
                  </span>
                  {b === 'lifetime' && (
                    <span className="relative ml-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">-50%</span>
                  )}
                </button>
              ))}
            </div>
          </FadeInUp>

          <StaggerContainer className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((p) => (
              <StaggerItem key={p.key}>
                <motion.div
                  whileHover={reduce ? undefined : { y: -8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className={cn(
                    'relative rounded-2xl p-8 glass h-full flex flex-col',
                    p.popular ? 'shadow-glow border-primary/50' : 'hover:border-primary/30 hover:shadow-glow',
                  )}
                  data-testid={`card-plan-${p.key}`}
                >
                  {p.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <div className="bg-gradient-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full inline-flex items-center gap-1 animate-pop-pulse">
                        <Sparkles className="h-3 w-3" /> {isBn ? 'জনপ্রিয়' : 'Most Popular'}
                      </div>
                    </div>
                  )}
                  <h3 className="text-xl font-bold">{p.label}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
                  <div className="mt-5 flex items-baseline gap-1.5">
                    <motion.span
                      key={billing}
                      initial={reduce ? false : { y: 10, opacity: 0 }}
                      animate={reduce ? false : { y: 0, opacity: 1 }}
                      className="text-4xl font-extrabold"
                    >
                      ৳{p.price[billing].toLocaleString()}
                    </motion.span>
                    <span className="text-sm text-muted-foreground">
                      {billing === 'monthly' ? (isBn ? '/মাস' : '/mo') : (isBn ? 'একবারে' : 'one-time')}
                    </span>
                  </div>
                  <Button
                    className={cn('w-full mt-6', p.popular ? 'bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90' : '')}
                    variant={p.popular ? 'default' : 'outline'}
                    onClick={() => setLocation(`/checkout?plan=${p.key}&billing=${billing}`)}
                    data-testid={`button-buy-${p.key}`}
                  >
                    {isBn ? 'এখনই শুরু করুন' : 'Get Started'}
                  </Button>
                  <ul className="mt-6 space-y-3 flex-1">
                    {p.features.map((f, idx) => (
                      <motion.li
                        key={f}
                        initial={reduce ? false : { opacity: 0, x: -8 }}
                        whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={reduce ? { duration: 0 } : { delay: 0.2 + idx * 0.06 }}
                        className="flex items-start gap-2 text-sm"
                      >
                        <span className="grid place-items-center h-5 w-5 rounded-full bg-primary/15 text-primary mt-0.5 shrink-0">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{f}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 relative">
        <div className="container max-w-3xl">
          <FadeInUp className="text-center mb-12">
            <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">FAQ</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              {isBn ? 'কিছু সাধারণ প্রশ্ন' : 'Common Questions'}
            </h2>
          </FadeInUp>
          <FadeInUp delay={0.1}>
            <Accordion type="single" collapsible className="space-y-3">
              {[
                { q: isBn ? 'কোডিং না জানলেও কি ব্যবহার করতে পারব?' : 'Do I need to know coding?', a: isBn ? 'একদমই না। ভিজ্যুয়াল ড্রাগ-এন্ড-ড্রপ এডিটর দিয়ে যেকেউ পেজ বানাতে পারবেন।' : 'Not at all. Anyone can build a page with the visual drag-and-drop editor.' },
                { q: isBn ? 'বিকাশ/নগদে পেমেন্ট দিতে পারব?' : 'Can I pay with bKash/Nagad?', a: isBn ? 'হ্যাঁ, বিকাশ, নগদ, রকেট ও কার্ড — সব দিয়েই পেমেন্ট করতে পারবেন।' : 'Yes — bKash, Nagad, Rocket, and Card are all supported.' },
                { q: isBn ? 'পেমেন্টের পর কি বার বার দিতে হবে?' : 'Is the payment recurring?', a: isBn ? 'না, এটি লাইফটাইম প্ল্যান। একবার পেমেন্ট দিলেই সারাজীবন ব্যবহার করতে পারবেন।' : "No — it's a lifetime plan. Pay once, use forever." },
                { q: isBn ? 'কাস্টম ডোমেইন কানেক্ট করা যাবে?' : 'Can I connect a custom domain?', a: isBn ? 'হ্যাঁ, প্রো ও বিজনেস প্ল্যানে আপনার নিজের ডোমেইন কানেক্ট করতে পারবেন।' : 'Yes — Pro and Business plans support custom domain connection.' },
                { q: isBn ? 'টেকনিক্যাল সাপোর্ট পাব?' : 'Will I get support?', a: isBn ? 'অবশ্যই। সব প্ল্যানে ইমেইল সাপোর্ট, প্রো প্ল্যানে প্রায়োরিটি ও বিজনেসে ডেডিকেটেড সাপোর্ট।' : 'Absolutely. All plans include email support; Pro gets priority; Business gets dedicated support.' },
              ].map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="relative glass rounded-xl border-0 px-5 data-[state=open]:border-primary/40 data-[state=open]:shadow-glow transition-all overflow-hidden before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-gradient-to-b before:from-primary before:to-accent before:opacity-0 data-[state=open]:before:opacity-100 before:transition-opacity">
                  <AccordionTrigger className="text-left text-base font-semibold hover:no-underline py-5">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeInUp>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 relative">
        <div className="container">
          <FadeInUp>
            <div className="relative overflow-hidden rounded-3xl p-10 sm:p-16 text-center glass border-primary/40">
              <div className="absolute inset-0 grid-bg opacity-30" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-primary/20 blur-[100px] animate-glow-pulse" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-medium text-primary mb-5">
                  <Sparkles className="h-3 w-3" /> {isBn ? 'এখনই শুরু করুন' : 'Get started today'}
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
                  {isBn ? 'আপনার স্বপ্নের ল্যান্ডিং পেজ' : 'Your dream landing page'}
                  <br />
                  <span className="text-gradient">{isBn ? 'মাত্র এক ক্লিক দূরে।' : 'is one click away.'}</span>
                </h2>
                <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
                  {isBn ? 'আজই বিনামূল্যে অ্যাকাউন্ট খুলুন। কোন ক্রেডিট কার্ড লাগবে না।' : 'Create your free account today. No credit card required.'}
                </p>
                <motion.div whileHover={reduce ? undefined : { scale: 1.05 }} whileTap={reduce ? undefined : { scale: 0.97 }} className="mt-8 inline-block">
                  <Button size="lg" className="bg-gradient-primary text-primary-foreground shadow-glow text-base h-12 px-10" onClick={() => setLocation('/register')} data-testid="button-cta-bottom">
                    {isBn ? 'ফ্রি শুরু করুন' : 'Start for Free'} <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>
    </PublicLayout>
  );
}
