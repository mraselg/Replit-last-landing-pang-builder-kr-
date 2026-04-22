import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/hooks/use-language';
import { useAuth } from '@/hooks/use-auth';

export function Header() {
  const { language, toggleLanguage } = useLanguage();
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [open, setOpen] = useState(false);
  const isBn = language === 'bn';

  const links = [
    { href: '#magic', label: isBn ? 'ম্যাজিক' : 'Magic' },
    { href: '#why', label: isBn ? 'কেন' : 'Why' },
    { href: '#themes', label: isBn ? 'থিম' : 'Themes' },
    { href: '#pricing', label: isBn ? 'মূল্য' : 'Pricing' },
    { href: '#faq', label: isBn ? 'প্রশ্ন' : 'FAQ' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="glass border-b border-border/40">
        <nav className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg" data-testid="link-home">
            <div className="grid place-items-center h-8 w-8 rounded-lg bg-gradient-primary shadow-glow">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-gradient">FlexiPage</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="text-xs font-semibold px-3 py-1.5 rounded-full border border-border hover:border-primary/50 transition-colors"
              data-testid="button-language-toggle"
            >
              {isBn ? 'EN' : 'বাং'}
            </button>
            {user ? (
              <>
                <Button variant="ghost" size="sm" onClick={() => setLocation('/dashboard')}>{isBn ? 'ড্যাশবোর্ড' : 'Dashboard'}</Button>
                <Button variant="outline" size="sm" onClick={() => { logout(); setLocation('/'); }}>{isBn ? 'লগআউট' : 'Logout'}</Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => setLocation('/login')} data-testid="button-login">{isBn ? 'লগইন' : 'Login'}</Button>
                <Button size="sm" className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-glow" onClick={() => setLocation('/register')} data-testid="button-get-started">
                  {isBn ? 'শুরু করুন' : 'Get Started'}
                </Button>
              </>
            )}
          </div>

          <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {open && (
          <div className="lg:hidden border-t border-border/40 px-6 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm text-muted-foreground">
                {l.label}
              </a>
            ))}
            <div className="flex items-center gap-2 pt-2 border-t border-border/40">
              <button onClick={toggleLanguage} className="text-xs font-semibold px-3 py-1.5 rounded-full border border-border">
                {isBn ? 'EN' : 'বাং'}
              </button>
              {user ? (
                <>
                  <Button variant="ghost" size="sm" className="flex-1" onClick={() => setLocation('/dashboard')}>{isBn ? 'ড্যাশবোর্ড' : 'Dashboard'}</Button>
                  <Button variant="outline" size="sm" onClick={() => { logout(); setLocation('/'); }}>{isBn ? 'লগআউট' : 'Logout'}</Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" size="sm" className="flex-1" onClick={() => setLocation('/login')}>{isBn ? 'লগইন' : 'Login'}</Button>
                  <Button size="sm" className="bg-gradient-primary text-primary-foreground flex-1" onClick={() => setLocation('/register')}>{isBn ? 'শুরু' : 'Start'}</Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
