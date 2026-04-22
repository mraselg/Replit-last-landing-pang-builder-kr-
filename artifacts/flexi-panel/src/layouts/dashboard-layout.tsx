import { ReactNode, useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { useLogoutUser } from '@workspace/api-client-react';
import { LayoutDashboard, FileText, Settings, LayoutTemplate, ArrowUpCircle, LogOut, Menu, X, Sparkles, Shield } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { ParallaxBlob } from '@/components/motion';
import { cn } from '@/lib/utils';

export function DashboardLayout({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const { language, toggleLanguage } = useLanguage();
  const isBn = language === 'bn';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  const logoutMutation = useLogoutUser();
  const handleLogout = () => logoutMutation.mutate(undefined, { onSettled: () => { logout(); setLocation('/'); } });

  useEffect(() => {
    const main = document.getElementById('app-main-scroll');
    if (!main) return;
    const onScroll = () => setScrolled(main.scrollTop > 12);
    main.addEventListener('scroll', onScroll, { passive: true });
    return () => main.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '/dashboard', label: isBn ? 'ড্যাশবোর্ড' : 'Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/pages', label: isBn ? 'পেজ' : 'Pages', icon: FileText },
    { href: '/dashboard/templates', label: isBn ? 'টেমপ্লেট' : 'Templates', icon: LayoutTemplate },
    { href: '/dashboard/upgrade', label: isBn ? 'আপগ্রেড' : 'Upgrade', icon: ArrowUpCircle },
    { href: '/dashboard/settings', label: isBn ? 'সেটিংস' : 'Settings', icon: Settings },
  ];

  return (
    <div className="flex min-h-[100dvh] relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-60">
        <ParallaxBlob className="-top-40 -left-32" color="primary" size={420} intensity={10} />
        <ParallaxBlob className="bottom-0 right-0" color="accent" size={460} intensity={14} />
      </div>

      {mobileOpen && <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" onClick={() => setMobileOpen(false)} />}

      <aside className={cn(
        'fixed inset-y-0 left-0 z-50 w-64 glass border-r border-border/60 flex flex-col transition-transform duration-200 lg:translate-x-0 lg:static',
        mobileOpen ? 'translate-x-0' : '-translate-x-full',
      )}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-border/60">
          <Link href="/" className="flex items-center gap-2 font-bold" data-testid="link-home">
            <motion.div whileHover={reduce ? undefined : { rotate: 12, scale: 1.08 }} className="grid place-items-center h-8 w-8 rounded-lg bg-gradient-primary shadow-glow">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </motion.div>
            <span className="text-gradient">FlexiPage</span>
          </Link>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(false)}><X className="h-5 w-5" /></Button>
        </div>

        <div className="p-3 flex-1 flex flex-col gap-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || (item.href !== '/dashboard' && location.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href}>
                <button
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'group relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                    isActive
                      ? 'text-foreground bg-gradient-to-r from-primary/15 to-accent/10 border border-primary/30 shadow-[0_0_24px_-8px_hsl(var(--primary)/0.5)]'
                      : 'text-muted-foreground hover:text-foreground hover:bg-card/60 border border-transparent',
                  )}
                  data-testid={`nav-${item.href.replace(/\//g, '-')}`}
                >
                  <Icon className={cn('h-4 w-4 transition-colors', isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground')} />
                  <span>{item.label}</span>
                  {isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-gradient-primary shadow-glow" />}
                </button>
              </Link>
            );
          })}
          {user?.role === 'admin' && (
            <Link href="/admin">
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold mt-3 border border-primary/30 text-primary hover:bg-primary/10 transition-colors" data-testid="nav-admin">
                <Shield className="h-4 w-4" /> {isBn ? 'অ্যাডমিন প্যানেল' : 'Admin Panel'}
              </button>
            </Link>
          )}
        </div>

        <div className="p-3 border-t border-border/60 space-y-2">
          <div className="px-3 py-2.5 rounded-xl glass border border-border/60">
            <p className="text-sm font-medium truncate">{user?.fullName || user?.email}</p>
            <p className="text-[10px] tracking-wider text-gradient font-bold mt-0.5 uppercase">{user?.subscriptionPlan} plan</p>
          </div>
          <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10" onClick={handleLogout} data-testid="button-logout">
            <LogOut className="h-4 w-4" /> {isBn ? 'লগআউট' : 'Logout'}
          </Button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className={cn(
          'h-14 sticky top-0 z-30 flex items-center justify-between px-4 lg:px-8 transition-colors',
          scrolled ? 'backdrop-blur-xl bg-background/80 border-b border-border/60 shadow-card' : 'backdrop-blur-md bg-background/30 border-b border-border/30',
        )}>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(true)} data-testid="button-mobile-menu"><Menu className="h-5 w-5" /></Button>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <button onClick={toggleLanguage} className="text-xs font-semibold px-3 py-1.5 rounded-full border border-border/80 hover:border-primary/50 hover:text-primary transition-colors" data-testid="button-language-toggle">{isBn ? 'EN' : 'বাং'}</button>
            {user?.subscriptionPlan === 'free' && (
              <Link href="/dashboard/upgrade">
                <Button size="sm" className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-glow gap-1.5" data-testid="button-upgrade-cta">
                  <Sparkles className="h-3.5 w-3.5" />
                  {isBn ? 'আপগ্রেড' : 'Upgrade'}
                </Button>
              </Link>
            )}
          </div>
        </header>
        <main id="app-main-scroll" className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
