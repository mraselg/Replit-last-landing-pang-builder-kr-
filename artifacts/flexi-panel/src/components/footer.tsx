import { Sparkles, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';

export function Footer() {
  const { language } = useLanguage();
  const isBn = language === 'bn';
  return (
    <footer className="border-t border-border/40 mt-12">
      <div className="container py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-bold text-lg">
              <div className="grid place-items-center h-8 w-8 rounded-lg bg-gradient-primary shadow-glow">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-gradient">FlexiPage</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-md">
              {isBn ? 'বাংলাদেশের জন্য সবচেয়ে সহজ ল্যান্ডিং পেজ বিল্ডার। বাংলায় তৈরি, বাংলাদেশী পেমেন্টে সাপোর্ট।' : 'The easiest landing page builder built for Bangladesh. Bangla-first, with local payment support.'}
            </p>
            <div className="mt-5 flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="grid place-items-center h-9 w-9 rounded-lg glass hover:border-primary/50 transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="font-semibold mb-3">{isBn ? 'প্রোডাক্ট' : 'Product'}</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/themes" className="hover:text-foreground">{isBn ? 'থিম' : 'Themes'}</a></li>
              <li><a href="/#pricing" className="hover:text-foreground">{isBn ? 'মূল্য' : 'Pricing'}</a></li>
              <li><a href="/#faq" className="hover:text-foreground">FAQ</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-3">{isBn ? 'কোম্পানি' : 'Company'}</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">{isBn ? 'আমরা' : 'About'}</a></li>
              <li><a href="#" className="hover:text-foreground">{isBn ? 'যোগাযোগ' : 'Contact'}</a></li>
              <li><a href="#" className="hover:text-foreground">{isBn ? 'প্রাইভেসি' : 'Privacy'}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border/40 text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()} FlexiPage. {isBn ? 'সকল অধিকার সংরক্ষিত।' : 'All rights reserved.'}
        </div>
      </div>
    </footer>
  );
}
