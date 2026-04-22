import { useState } from 'react';
import { Sparkles, Facebook, Instagram, Twitter, Youtube, ArrowRight, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
  const { language } = useLanguage();
  const reduce = useReducedMotion();
  const isBn = language === 'bn';
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer className="relative border-t border-border/40 mt-12 overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-80 w-[60rem] rounded-full bg-primary/10 blur-[120px]" />

      <div className="container py-16 relative">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 font-bold text-lg">
              <div className="grid place-items-center h-8 w-8 rounded-lg bg-gradient-primary shadow-glow">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-gradient">FlexiPage</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-md leading-relaxed">
              {isBn ? 'বাংলাদেশের জন্য সবচেয়ে সহজ ল্যান্ডিং পেজ বিল্ডার। বাংলায় তৈরি, বাংলাদেশী পেমেন্টে সাপোর্ট।' : 'The easiest landing page builder built for Bangladesh. Bangla-first, with local payment support.'}
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Youtube, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <motion.a
                  key={label}
                  href="#"
                  aria-label={label}
                  whileHover={reduce ? undefined : { y: -3 }}
                  className="grid place-items-center h-9 w-9 rounded-lg glass hover:border-primary/50 hover:text-primary transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground mr-1">{isBn ? 'আমরা গ্রহণ করি:' : 'We accept:'}</span>
              {['bKash', 'Nagad', 'Rocket', 'Card'].map((p) => (
                <span key={p} className="text-[10px] font-bold px-2.5 py-1 rounded-md glass">{p}</span>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="font-semibold mb-3">{isBn ? 'প্রোডাক্ট' : 'Product'}</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/themes" className="hover:text-foreground transition-colors">{isBn ? 'থিম' : 'Themes'}</a></li>
              <li><a href="/#pricing" className="hover:text-foreground transition-colors">{isBn ? 'মূল্য' : 'Pricing'}</a></li>
              <li><a href="/#faq" className="hover:text-foreground transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="font-semibold mb-3">{isBn ? 'কোম্পানি' : 'Company'}</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">{isBn ? 'আমরা' : 'About'}</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">{isBn ? 'যোগাযোগ' : 'Contact'}</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">{isBn ? 'প্রাইভেসি' : 'Privacy'}</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="font-semibold mb-3">{isBn ? 'নিউজলেটার' : 'Newsletter'}</div>
            <p className="text-xs text-muted-foreground mb-3">{isBn ? 'নতুন থিম ও টিপস পান' : 'Get new themes & tips in your inbox'}</p>
            {subscribed ? (
              <div className="text-sm text-primary flex items-center gap-2"><Mail className="h-4 w-4" /> {isBn ? 'ধন্যবাদ!' : 'Subscribed!'}</div>
            ) : (
              <form onSubmit={onSubscribe} className="flex gap-2">
                <Input
                  type="email"
                  required
                  placeholder={isBn ? 'আপনার ইমেইল' : 'your@email.com'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-9 text-xs"
                  data-testid="input-newsletter"
                />
                <Button type="submit" size="sm" aria-label={isBn ? 'সাবস্ক্রাইব' : 'Subscribe'} className="bg-gradient-primary text-primary-foreground shadow-glow shrink-0" data-testid="button-newsletter">
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/40 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} FlexiPage. {isBn ? 'সকল অধিকার সংরক্ষিত।' : 'All rights reserved.'}</span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {isBn ? 'বাংলাদেশে তৈরি 🇧🇩' : 'Made in Bangladesh 🇧🇩'}
          </span>
        </div>
      </div>
    </footer>
  );
}
