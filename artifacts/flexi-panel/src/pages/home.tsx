import { PublicLayout } from '@/layouts/public-layout';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { PLANS } from '@/lib/constants';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

export default function Home() {
  const { language } = useLanguage();
  const isBn = language === 'bn';

  return (
    <PublicLayout>
      <section className="py-20 md:py-32 px-4 text-center max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-foreground">
          {isBn ? 'আপনার ব্যবসাকে অনলাইনে নিয়ে আসুন' : 'Bring Your Business Online'}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          {isBn 
            ? 'বাংলাদেশের উদ্যোক্তাদের জন্য সবচেয়ে সহজ ল্যান্ডিং পেজ বিল্ডার। মাত্র ৫ মিনিটে তৈরি করুন আপনার ওয়েবসাইট।' 
            : 'The easiest landing page builder for Bangladeshi entrepreneurs. Create your website in just 5 minutes.'}
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/register">
            <Button size="lg" className="h-12 px-8 text-lg font-medium">{isBn ? 'ফ্রি শুরু করুন' : 'Start for Free'}</Button>
          </Link>
          <Link href="/themes">
            <Button size="lg" variant="outline" className="h-12 px-8 text-lg font-medium">{isBn ? 'থিমগুলো দেখুন' : 'View Themes'}</Button>
          </Link>
        </div>
      </section>

      <section id="pricing" className="py-20 bg-muted/30 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{isBn ? 'মূল্য তালিকা' : 'Pricing Plans'}</h2>
            <p className="text-muted-foreground">{isBn ? 'আপনার ব্যবসার জন্য সঠিক প্ল্যানটি বেছে নিন' : 'Choose the right plan for your business'}</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PLANS.map((plan) => (
              <Card key={plan.id} className={plan.id === 'pro' ? 'border-primary shadow-lg relative' : ''}>
                {plan.id === 'pro' && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {isBn ? 'সবচেয়ে জনপ্রিয়' : 'Most Popular'}
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl">{isBn ? plan.namebn : plan.name}</CardTitle>
                  <div className="mt-4 flex items-baseline text-4xl font-extrabold">
                    <span className="text-2xl mr-1">৳</span>
                    {plan.priceMonthly}
                    <span className="ml-1 text-xl font-medium text-muted-foreground">/{isBn ? 'মাস' : 'mo'}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {(isBn ? plan.featuresbn : plan.features).map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link href={`/checkout/${plan.id}`} className="w-full">
                    <Button className="w-full" variant={plan.id === 'pro' ? 'default' : 'outline'}>
                      {isBn ? 'শুরু করুন' : 'Get Started'}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
