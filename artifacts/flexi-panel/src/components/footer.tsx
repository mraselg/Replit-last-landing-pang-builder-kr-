import { Link } from 'wouter';
import { useLanguage } from '@/hooks/use-language';

export function Footer() {
  const { language } = useLanguage();
  const isBn = language === 'bn';

  return (
    <footer className="border-t bg-muted/20">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">F</span>
              </div>
              <span className="font-bold text-xl tracking-tight">FlexiPage</span>
            </Link>
            <p className="text-muted-foreground max-w-xs mb-6">
              {isBn 
                ? 'বাংলাদেশের উদ্যোক্তাদের জন্য প্রিমিয়াম ল্যান্ডিং পেজ বিল্ডার। আপনার ব্যবসাকে অনলাইনে নিয়ে আসুন খুব সহজেই।' 
                : 'Premium landing page builder for Bangladeshi entrepreneurs. Bring your business online easily.'}
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">{isBn ? 'প্রোডাক্ট' : 'Product'}</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/themes" className="hover:text-primary transition-colors">{isBn ? 'থিম সমূহ' : 'Themes'}</Link></li>
              <li><Link href="/#pricing" className="hover:text-primary transition-colors">{isBn ? 'মূল্য' : 'Pricing'}</Link></li>
              <li><Link href="/#features" className="hover:text-primary transition-colors">{isBn ? 'ফিচার' : 'Features'}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">{isBn ? 'সাপোর্ট' : 'Support'}</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">{isBn ? 'যোগাযোগ' : 'Contact'}</a></li>
              <li><Link href="/#faq" className="hover:text-primary transition-colors">{isBn ? 'সাধারণ প্রশ্ন' : 'FAQ'}</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">{isBn ? 'শর্তাবলী' : 'Terms'}</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} FlexiPage Panel. {isBn ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}</p>
          <div className="flex items-center gap-4">
            <span>{isBn ? 'Made with ♥ in Bangladesh' : 'Made with ♥ in Bangladesh'}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
