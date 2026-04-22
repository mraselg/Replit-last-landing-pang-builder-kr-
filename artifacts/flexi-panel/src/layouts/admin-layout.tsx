import { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { useLogoutUser } from '@workspace/api-client-react';
import { LanguageToggle } from '@/components/language-toggle';
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  LayoutTemplate,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const [location, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const { language } = useLanguage();
  const isBn = language === 'bn';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const logoutMutation = useLogoutUser();

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSettled: () => {
        logout();
        setLocation('/');
      }
    });
  };

  const navItems = [
    { href: '/admin', label: isBn ? 'ড্যাশবোর্ড' : 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/users', label: isBn ? 'ইউজার্স' : 'Users', icon: Users },
    { href: '/admin/payments', label: isBn ? 'পেমেন্টস' : 'Payments', icon: CreditCard },
    { href: '/admin/templates', label: isBn ? 'টেমপ্লেট' : 'Templates', icon: LayoutTemplate },
  ];

  return (
    <div className="flex min-h-[100dvh] bg-muted/30">
      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-[#0a0a0a] text-zinc-50 flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-zinc-800">
          <Link href="/admin" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">A</span>
            </div>
            <span className="font-bold text-lg">Admin Panel</span>
          </Link>
          <Button variant="ghost" size="icon" className="lg:hidden text-zinc-400 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-4 flex-1 flex flex-col gap-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || (item.href !== '/admin' && location.startsWith(item.href));
            
            return (
              <Link key={item.href} href={item.href}>
                <Button 
                  variant="ghost"
                  className={cn("w-full justify-start gap-3 text-zinc-400 hover:text-white hover:bg-zinc-800/50", isActive && "bg-zinc-800/80 text-white font-medium")}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-zinc-800 space-y-4">
          <div className="px-4 py-3 bg-zinc-900 rounded-xl">
            <p className="text-sm font-medium truncate text-white">{user?.fullName || user?.email}</p>
            <p className="text-xs text-zinc-500 mt-1">Administrator</p>
          </div>
          <Button variant="ghost" className="w-full justify-start gap-3 text-red-400 hover:text-red-300 hover:bg-red-400/10" onClick={handleLogout}>
            <LogOut className="w-4 h-4" />
            {isBn ? 'লগআউট' : 'Logout'}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-background border-b flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu className="w-5 h-5" />
          </Button>
          <div className="flex-1" />
          <LanguageToggle />
        </header>
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
