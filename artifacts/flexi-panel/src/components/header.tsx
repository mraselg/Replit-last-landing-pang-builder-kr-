import { Link } from 'wouter';
import { useLanguage } from '@/hooks/use-language';
import { LanguageToggle } from './language-toggle';
import { Button } from './ui/button';
import { useAuth } from '@/hooks/use-auth';

export function Header() {
  const { language } = useLanguage();
  const { user } = useAuth();

  const isBn = language === 'bn';

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6 md:gap-10">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">F</span>
            </div>
            <span className="font-bold text-xl tracking-tight">FlexiPage</span>
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link href="/themes" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              {isBn ? 'থিম সমূহ' : 'Themes'}
            </Link>
            <Link href="/#features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              {isBn ? 'ফিচার' : 'Features'}
            </Link>
            <Link href="/#pricing" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              {isBn ? 'মূল্য' : 'Pricing'}
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <LanguageToggle />
          {user ? (
            <Link href={user.role === 'admin' ? '/admin' : '/dashboard'}>
              <Button>{isBn ? 'ড্যাশবোর্ড' : 'Dashboard'}</Button>
            </Link>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost">{isBn ? 'লগইন' : 'Login'}</Button>
              </Link>
              <Link href="/register">
                <Button>{isBn ? 'শুরু করুন' : 'Get Started'}</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
