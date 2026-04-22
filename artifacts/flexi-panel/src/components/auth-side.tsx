import { Link } from 'wouter';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Star, Zap, Layers, Rocket } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';

export function AuthSidePanel() {
  const { language } = useLanguage();
  const isBn = language === 'bn';
  const reduce = useReducedMotion();
  const floatA = reduce ? undefined : { y: [0, -10, 0] };
  const floatB = reduce ? undefined : { y: [0, 12, 0] };
  const floatC = reduce ? undefined : { y: [0, -8, 0] };
  const floatD = reduce ? undefined : { y: [0, 10, 0] };

  return (
    <div className="relative h-full overflow-hidden hidden lg:flex flex-col justify-between p-10 bg-gradient-to-br from-card/80 via-card/40 to-background border-r border-border/50">
      {/* Background glow */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/30 blur-[120px] animate-glow-pulse" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-accent/25 blur-[120px] animate-glow-pulse" />
      <div className="absolute inset-0 dot-bg opacity-30" />

      {/* Logo */}
      <div className="relative">
        <Link href="/" className="inline-flex items-center gap-2 font-bold text-xl">
          <motion.div whileHover={reduce ? undefined : { rotate: 12, scale: 1.1 }} className="grid place-items-center h-10 w-10 rounded-xl bg-gradient-primary shadow-glow">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </motion.div>
          <span className="text-gradient">FlexiPage</span>
        </Link>
      </div>

      {/* Floating UI snippets */}
      <div className="relative my-10 h-72">
        <motion.div
          animate={floatA}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 left-4 glass rounded-xl p-4 shadow-card w-64"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="grid place-items-center h-8 w-8 rounded-lg bg-gradient-primary">
              <Layers className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <div className="text-xs font-semibold">{isBn ? 'নতুন পেজ তৈরি' : 'Create new page'}</div>
              <div className="text-[10px] text-muted-foreground">2 {isBn ? 'মিনিট আগে' : 'min ago'}</div>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 rounded-full bg-foreground/15 w-full" />
            <div className="h-1.5 rounded-full bg-foreground/15 w-3/4" />
          </div>
        </motion.div>

        <motion.div
          animate={floatB}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="absolute top-24 right-0 glass rounded-xl p-4 shadow-card w-56"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-semibold">{isBn ? 'কনভার্শন' : 'Conversion'}</div>
            <span className="text-[10px] font-bold text-emerald-400">+24%</span>
          </div>
          <div className="flex items-end gap-1 h-12">
            {[40, 65, 50, 80, 70, 95, 88].map((h, i) => (
              <motion.div
                key={i}
                initial={reduce ? false : { height: 0 }}
                animate={reduce ? { height: `${h}%` } : { height: `${h}%` }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.6, ease: 'easeOut' }}
                className="flex-1 rounded-sm bg-gradient-to-t from-primary to-accent"
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          animate={floatC}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
          className="absolute bottom-0 left-12 glass rounded-full pl-2 pr-4 py-1.5 shadow-card flex items-center gap-2"
        >
          <span className="grid place-items-center h-6 w-6 rounded-full bg-primary/20">
            <Star className="h-3 w-3 fill-primary text-primary" />
          </span>
          <span className="text-xs font-medium">4.9 — {isBn ? 'গ্রাহক ভালোবাসা' : 'Customer love'}</span>
        </motion.div>

        <motion.div
          animate={floatD}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          className="absolute bottom-12 right-8 glass rounded-xl px-4 py-3 shadow-card"
        >
          <div className="flex items-center gap-2">
            <Rocket className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold">{isBn ? 'লাইভ লঞ্চ' : 'Live launch'}</span>
          </div>
        </motion.div>
      </div>

      {/* Quote */}
      <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={reduce ? false : { opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="relative">
        <Zap className="h-6 w-6 text-primary mb-3" />
        <p className="text-lg font-medium leading-snug max-w-md">
          {isBn
            ? '"মাত্র ২ ঘণ্টায় আমার অনলাইন স্টোর লঞ্চ করেছি। বিকাশ সাপোর্ট থাকায় অর্ডার আসছে সরাসরি।"'
            : '"Launched my online store in 2 hours. bKash support means orders flow in directly."'}
        </p>
        <div className="mt-3 text-sm text-muted-foreground">
          — Rubina A., {isBn ? 'রুবিনা ফ্যাশন' : 'Rubina Fashion'}
        </div>
      </motion.div>
    </div>
  );
}
