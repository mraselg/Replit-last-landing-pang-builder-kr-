import { useState } from 'react';
import { useLocation } from 'wouter';
import { useListTemplates, useCreatePage } from '@workspace/api-client-react';
import { DashboardLayout } from '@/layouts/dashboard-layout';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { THEME_CATEGORIES } from '@/lib/constants';
import { useToast } from '@/hooks/use-toast';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/motion';
import { Sparkles, Plus } from 'lucide-react';

export default function DashboardTemplates() {
  const { language } = useLanguage();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const isBn = language === 'bn';
  const [category, setCategory] = useState('all');

  const { data, isLoading } = useListTemplates(category !== 'all' ? { category } : undefined);
  const templates = data?.templates || [];

  const createPage = useCreatePage({
    mutation: {
      onSuccess: (page) => {
        toast({ title: isBn ? 'পেজ তৈরি হয়েছে!' : 'Page created!' });
        setLocation(`/builder/${page.id}`);
      },
      onError: (e: any) => toast({ title: 'Error', description: e.message, variant: 'destructive' }),
    }
  });

  const handleUseTemplate = (templateId: number, templateName: string) => {
    createPage.mutate({ data: { templateId, title: `${templateName} Page`, slug: '' } });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <FadeInUp>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            <span className="text-gradient">{isBn ? 'টেমপ্লেট গ্যালারি' : 'Template Gallery'}</span>
          </h1>
          <p className="text-muted-foreground mt-1.5">{isBn ? 'একটি টেমপ্লেট বেছে নিন এবং আপনার পেজ শুরু করুন' : 'Pick a template and start building your page'}</p>
        </FadeInUp>

        <div className="flex flex-wrap gap-2">
          {THEME_CATEGORIES.map((cat) => (
            <Button key={cat.id} variant={category === cat.id ? 'default' : 'outline'} size="sm" onClick={() => setCategory(cat.id)} data-testid={`filter-${cat.id}`}>
              {isBn ? cat.namebn : cat.name}
            </Button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-muted/40 animate-pulse h-72 rounded-xl" />
            ))}
          </div>
        ) : (
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {templates.map((tpl) => (
              <StaggerItem key={tpl.id}>
              <Card className="glass overflow-hidden hover:border-primary/40 transition-colors h-full" data-testid={`template-${tpl.id}`}>
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 relative">
                  {tpl.thumbnailUrl ? (
                    <img src={tpl.thumbnailUrl} alt={tpl.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="h-full grid place-items-center text-6xl opacity-20">🎨</div>
                  )}
                  {tpl.isPremium && <Badge className="absolute top-3 right-3 gap-1"><Sparkles className="h-3 w-3" /> Premium</Badge>}
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{isBn && tpl.nameBn ? tpl.nameBn : tpl.name}</h3>
                    <Badge variant="outline" className="text-xs">{tpl.category}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{isBn && tpl.descriptionBn ? tpl.descriptionBn : tpl.description}</p>
                  <Button onClick={() => handleUseTemplate(tpl.id, tpl.name)} className="w-full bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90" disabled={createPage.isPending} data-testid={`button-use-${tpl.id}`}>
                    <Plus className="h-4 w-4 mr-2" /> {isBn ? 'এই টেমপ্লেট ব্যবহার করুন' : 'Use This Template'}
                  </Button>
                </CardContent>
              </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </DashboardLayout>
  );
}
