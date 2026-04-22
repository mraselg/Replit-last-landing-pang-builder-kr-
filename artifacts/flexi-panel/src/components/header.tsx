import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/hooks/use-language';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';

export function Header() {
  const { language, toggleLanguage } = useLanguage();
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('#magic');
  const reduce = useReducedMotion();
  const isBn = language === 'bn';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = ['magic', 'why', 'themes', 'pricing', 'faq'];
      const offsets = sections.map((id) => {
        const el = document.getElementById(id);
        return { id, top: el?.getBoundingClientRect().top ?? Infinity };
      });
      const current = offsets.filter((o) => o.top <= 120).pop();
      if (current) setActive(`#${current.id}`);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#magic', label: isBn ? 'ম্যাজিক' : 'Magic' },
    { href: '#why', label: isBn ? 'কেন' : 'Why' },
    { href: '#themes', label: isBn ? 'থিম' : 'Themes' },
    { href: '#pricing', label: isBn ? 'মূল্য' : 'Pricing' },
    { href: '#faq', label: isBn ? 'প্রশ্ন' : 'FAQ' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      <motion.div
        animate={reduce ? false : { paddingTop: scrolled ? 6 : 0, paddingBottom: scrolled ? 6 : 0 }}
        transition={{ duration: 0.25 }}
        className={cn(
          'transition-colors',
          scrolled ? 'backdrop-blur-xl bg-background/80 border-b border-border/60 shadow-card' : 'backdrop-blur-md bg-background/30 border-b border-border/30',
        )}
      >
        <nav className="container flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg" data-testid="link-home">
            <motion.div whileHover={reduce ? undefined : { rotate: 12, scale: 1.08 }} className="grid place-items-center h-8 w-8 rounded-lg bg-gradient-primary shadow-glow">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </motion.div>
            <span className="text-gradient">FlexiPage</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={cn(
                  'relative text-sm px-3 py-2 transition-colors',
                  active === l.href ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {l.label}
                {active === l.href && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-primary"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="text-xs font-semibold px-3 py-1.5 rounded-full border border-border hover:border-primary/50 hover:text-primary transition-colors"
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

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden border-t border-border/40"
            >
              <div className="px-6 py-4 flex flex-col gap-3">
                {links.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { x: -20, opacity: 0 }}
                    animate={reduce ? false : { x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {l.label}
                  </motion.a>
                ))}
                <div className="flex items-center gap-2 pt-3 border-t border-border/40">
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
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
