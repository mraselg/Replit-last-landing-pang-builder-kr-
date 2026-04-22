import { ReactNode, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { useLogoutUser } from '@workspace/api-client-react';
import { LayoutDashboard, FileText, Settings, LayoutTemplate, ArrowUpCircle, LogOut, Menu, X, Sparkles, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

export function DashboardLayout({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const { language, toggleLanguage } = useLanguage();
  const isBn = language === 'bn';
  const [mobileOpen, setMobileOpen] = useState(false);

  const logoutMutation = useLogoutUser();
  const handleLogout = () => logoutMutation.mutate(undefined, { onSettled: () => { logout(); setLocation('/'); } });

  const navItems = [
    { href: '/dashboard', label: isBn ? 'ড্যাশবোর্ড' : 'Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/pages', label: isBn ? 'পেজ' : 'Pages', icon: FileText },
    { href: '/dashboard/templates', label: isBn ? 'টেমপ্লেট' : 'Templates', icon: LayoutTemplate },
    { href: '/dashboard/upgrade', label: isBn ? 'আপগ্রেড' : 'Upgrade', icon: ArrowUpCircle },
    { href: '/dashboard/settings', label: isBn ? 'সেটিংস' : 'Settings', icon: Settings },
  ];

  return (
    <div className="flex min-h-[100dvh]">
      {mobileOpen && <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />}

      <aside className={cn('fixed inset-y-0 left-0 z-50 w-64 glass border-r border-border flex flex-col transition-transform duration-200 lg:translate-x-0 lg:static', mobileOpen ? 'translate-x-0' : '-translate-x-full')}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-border">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <div className="grid place-items-center h-8 w-8 rounded-lg bg-gradient-primary shadow-glow">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-gradient">FlexiPage</span>
          </Link>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(false)}><X className="h-5 w-5" /></Button>
        </div>

        <div className="p-3 flex-1 flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || (item.href !== '/dashboard' && location.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href}>
                <Button variant="ghost" className={cn('w-full justify-start gap-3', isActive && 'bg-primary/10 text-primary border border-primary/30')} onClick={() => setMobileOpen(false)}>
                  <Icon className="h-4 w-4" /> {item.label}
                </Button>
              </Link>
            );
          })}
          {user?.role === 'admin' && (
            <Link href="/admin">
              <Button variant="outline" className="w-full justify-start gap-3 mt-2 border-primary/30 text-primary hover:bg-primary/10">
                <Shield className="h-4 w-4" /> {isBn ? 'অ্যাডমিন' : 'Admin'}
              </Button>
            </Link>
          )}
        </div>

        <div className="p-3 border-t border-border space-y-3">
          <div className="px-3 py-2.5 rounded-lg bg-card/40 border border-border">
            <p className="text-sm font-medium truncate">{user?.fullName || user?.email}</p>
            <p className="text-xs text-muted-foreground mt-0.5 uppercase">{user?.subscriptionPlan}</p>
          </div>
          <Button variant="ghost" className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={handleLogout}>
            <LogOut className="h-4 w-4" /> {isBn ? 'লগআউট' : 'Logout'}
          </Button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-border bg-card/30 backdrop-blur-md flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(true)}><Menu className="h-5 w-5" /></Button>
          <div className="flex-1" />
          <button onClick={toggleLanguage} className="text-xs font-semibold px-3 py-1.5 rounded-full border border-border hover:border-primary/50 transition-colors">{isBn ? 'EN' : 'বাং'}</button>
        </header>
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
