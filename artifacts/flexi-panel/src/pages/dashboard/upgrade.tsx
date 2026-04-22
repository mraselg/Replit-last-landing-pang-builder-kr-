import { useLocation } from 'wouter';
import { DashboardLayout } from '@/layouts/dashboard-layout';
import { useLanguage } from '@/hooks/use-language';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { PLANS } from '@/lib/constants';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/motion';
import { Check, Sparkles } from 'lucide-react';

export default function DashboardUpgrade() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const isBn = language === 'bn';

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <FadeInUp className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            {isBn ? 'আপগ্রেড করুন আপনার ' : 'Upgrade your '}
            <span className="text-gradient">{isBn ? 'প্ল্যান' : 'Plan'}</span>
          </h1>
          <p className="text-muted-foreground mt-2">{isBn ? `আপনার বর্তমান প্ল্যান: ${user?.subscriptionPlan}` : `Current plan: ${user?.subscriptionPlan}`}</p>
        </FadeInUp>

        <StaggerContainer className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.filter((p) => p.id !== 'free').map((p) => {
            const isCurrent = user?.subscriptionPlan === p.id;
            const isPopular = p.id === 'pro';
            return (
              <StaggerItem key={p.id}>
              <Card className={`glass p-8 relative h-full ${isPopular ? 'border-primary/50 shadow-glow' : ''}`} data-testid={`plan-card-${p.id}`}>
                {isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full inline-flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> {isBn ? 'জনপ্রিয়' : 'Popular'}
                  </div>
                )}
                <h3 className="text-xl font-bold">{isBn ? p.namebn : p.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-gradient">৳{p.priceMonthly.toLocaleString()}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{isBn ? 'লাইফটাইম' : 'lifetime'}</p>
                <Button
                  className={`w-full mt-6 ${isPopular ? 'bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90' : ''}`}
                  variant={isPopular ? 'default' : 'outline'}
                  disabled={isCurrent}
                  onClick={() => setLocation(`/checkout?plan=${p.id}`)}
                  data-testid={`button-upgrade-${p.id}`}
                >
                  {isCurrent ? (isBn ? 'বর্তমান প্ল্যান' : 'Current Plan') : (isBn ? 'আপগ্রেড' : 'Upgrade')}
                </Button>
                <ul className="mt-6 space-y-3">
                  {(isBn ? p.featuresbn : p.features).map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </DashboardLayout>
  );
}
