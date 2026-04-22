import { useState } from 'react';
import { Link } from 'wouter';
import { useListTemplates } from '@workspace/api-client-react';
import { PublicLayout } from '@/layouts/public-layout';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { THEME_CATEGORIES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Eye, Sparkles } from 'lucide-react';

export default function Themes() {
  const { language } = useLanguage();
  const isBn = language === 'bn';
  const [category, setCategory] = useState('all');

  const { data, isLoading } = useListTemplates(category !== 'all' ? { category } : undefined);
  const templates = data?.templates || [];

  return (
    <PublicLayout>
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{isBn ? 'প্রিমিয়াম থিমস' : 'Premium Themes'}</h1>
          <p className="text-lg text-muted-foreground">{isBn ? 'আপনার ব্যবসার জন্য সুন্দর টেমপ্লেট বেছে নিন' : 'Choose beautiful templates for your business'}</p>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {THEME_CATEGORIES.map((cat) => (
            <Button
              key={cat.id}
              variant={category === cat.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setCategory(cat.id)}
              data-testid={`button-category-${cat.id}`}
            >
              {isBn ? cat.namebn : cat.name}
            </Button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-muted animate-pulse h-80 rounded-xl" />
            ))}
          </div>
        ) : templates.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">{isBn ? 'কোন টেমপ্লেট পাওয়া যায়নি' : 'No templates found'}</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((tpl) => (
              <Card key={tpl.id} className="overflow-hidden hover:shadow-lg transition-shadow" data-testid={`card-template-${tpl.id}`}>
                <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/30 relative flex items-center justify-center">
                  {tpl.thumbnailUrl ? (
                    <img src={tpl.thumbnailUrl} alt={tpl.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-6xl opacity-20">🎨</div>
                  )}
                  {tpl.isPremium && (
                    <Badge className="absolute top-3 right-3 gap-1"><Sparkles className="w-3 h-3" /> Premium</Badge>
                  )}
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg">{isBn && tpl.nameBn ? tpl.nameBn : tpl.name}</h3>
                    <Badge variant="outline" className="text-xs">{tpl.category}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {isBn && tpl.descriptionBn ? tpl.descriptionBn : tpl.description}
                  </p>
                  <div className="flex gap-2">
                    {tpl.previewUrl && (
                      <Button variant="outline" size="sm" className="flex-1" asChild>
                        <a href={tpl.previewUrl} target="_blank" rel="noreferrer"><Eye className="w-4 h-4 mr-1" /> {isBn ? 'প্রিভিউ' : 'Preview'}</a>
                      </Button>
                    )}
                    <Button size="sm" className="flex-1" asChild>
                      <Link href={`/checkout?plan=pro`}>{isBn ? 'ব্যবহার করুন' : 'Use This'}</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </PublicLayout>
  );
}
