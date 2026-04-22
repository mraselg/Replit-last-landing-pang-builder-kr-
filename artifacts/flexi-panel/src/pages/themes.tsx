import { useState } from 'react';
import { Link } from 'wouter';
import { motion, useReducedMotion } from 'framer-motion';
import { useListTemplates } from '@workspace/api-client-react';
import { PublicLayout } from '@/layouts/public-layout';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { THEME_CATEGORIES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Eye, Sparkles } from 'lucide-react';
import { FadeInUp, StaggerContainer, StaggerItem, TiltCard, ParallaxBlob } from '@/components/motion';
import { ThemeMockup } from '@/components/builder-mockup';

type ThemeKind = 'ecommerce' | 'course' | 'service' | 'event' | 'restaurant' | 'app' | 'portfolio' | 'agency';
const THEME_KINDS: ThemeKind[] = ['ecommerce', 'course', 'service', 'event', 'restaurant', 'app', 'portfolio', 'agency'];
const isThemeKind = (s: string | undefined): s is ThemeKind => !!s && (THEME_KINDS as string[]).includes(s);

export default function Themes() {
  const { language } = useLanguage();
  const reduce = useReducedMotion();
  const isBn = language === 'bn';
  const [category, setCategory] = useState('all');

  const { data, isLoading } = useListTemplates(category !== 'all' ? { category } : undefined);
  const templates = data?.templates || [];

  return (
    <PublicLayout>
      <section className="relative py-20 px-4 max-w-7xl mx-auto">
        <ParallaxBlob className="-top-10 -left-20" color="primary" size={380} />
        <ParallaxBlob className="top-10 -right-20" color="accent" size={380} intensity={-18} />

        <FadeInUp className="text-center mb-12 relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-medium text-primary mb-4">
            <Sparkles className="h-3 w-3" /> {isBn ? '১০০+ প্রিমিয়াম থিম' : '100+ Premium Themes'}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">
            {isBn ? 'প্রিমিয়াম ' : 'Premium '}
            <span className="text-gradient">{isBn ? 'থিমস' : 'Themes'}</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">{isBn ? 'আপনার ব্যবসার জন্য সুন্দর টেমপ্লেট বেছে নিন' : 'Pick a beautiful template for your business — fully editable, mobile-ready.'}</p>
        </FadeInUp>

        <FadeInUp className="flex justify-center mb-12 relative" delay={0.1}>
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full glass max-w-full overflow-x-auto">
            {THEME_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={cn(
                  'relative px-4 py-2 text-sm font-medium rounded-full transition-colors whitespace-nowrap',
                  category === cat.id ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
                data-testid={`button-category-${cat.id}`}
              >
                {category === cat.id && (
                  <motion.span layoutId={reduce ? undefined : 'theme-cat-pill'} className="absolute inset-0 rounded-full bg-gradient-primary shadow-glow" transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 30 }} />
                )}
                <span className="relative">{isBn ? cat.namebn : cat.name}</span>
              </button>
            ))}
          </div>
        </FadeInUp>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-muted/40 animate-pulse h-80 rounded-xl" />
            ))}
          </div>
        ) : templates.length === 0 ? (
          <FadeInUp className="text-center py-20 relative">
            <div className="text-6xl opacity-30 mb-4">🎨</div>
            <p className="text-muted-foreground">{isBn ? 'কোন টেমপ্লেট পাওয়া যায়নি' : 'No templates found in this category'}</p>
          </FadeInUp>
        ) : (
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
            {templates.map((tpl) => (
              <StaggerItem key={tpl.id}>
                <TiltCard max={5}>
                  <Card className="overflow-hidden glass border-border/50 hover:border-primary/40 hover:shadow-glow transition-all group h-full" data-testid={`card-template-${tpl.id}`}>
                    <div className="aspect-video relative overflow-hidden">
                      {tpl.thumbnailUrl ? (
                        <img src={tpl.thumbnailUrl} alt={tpl.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full p-2">
                          <ThemeMockup kind={isThemeKind(tpl.category) ? tpl.category : 'ecommerce'} label={tpl.name} />
                        </div>
                      )}
                      {tpl.isPremium && (
                        <Badge className="absolute top-3 right-3 gap-1 bg-gradient-primary text-primary-foreground border-0 shadow-glow"><Sparkles className="w-3 h-3" /> Premium</Badge>
                      )}
                      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        {tpl.previewUrl && (
                          <Button size="sm" variant="outline" asChild>
                            <a href={tpl.previewUrl} target="_blank" rel="noreferrer"><Eye className="w-4 h-4 mr-1" /> {isBn ? 'প্রিভিউ' : 'Preview'}</a>
                          </Button>
                        )}
                        <Button size="sm" className="bg-gradient-primary text-primary-foreground shadow-glow" asChild>
                          <Link href={`/checkout?plan=pro`}>{isBn ? 'ব্যবহার করুন' : 'Use This'}</Link>
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-lg">{isBn && tpl.nameBn ? tpl.nameBn : tpl.name}</h3>
                        <Badge variant="outline" className="text-xs capitalize">{tpl.category}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {isBn && tpl.descriptionBn ? tpl.descriptionBn : tpl.description}
                      </p>
                    </CardContent>
                  </Card>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </section>
    </PublicLayout>
  );
}
