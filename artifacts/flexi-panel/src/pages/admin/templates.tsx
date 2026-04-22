import { useListTemplates } from '@workspace/api-client-react';
import { AdminLayout } from '@/layouts/admin-layout';
import { useLanguage } from '@/hooks/use-language';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/motion';

export default function AdminTemplates() {
  const { language } = useLanguage();
  const isBn = language === 'bn';
  const { data } = useListTemplates();
  const templates = data?.templates || [];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <FadeInUp>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            <span className="text-gradient">{isBn ? 'টেমপ্লেট ম্যানেজমেন্ট' : 'Template Management'}</span>
          </h1>
          <p className="text-muted-foreground mt-1.5">{templates.length} {isBn ? 'টেমপ্লেট' : 'templates'}</p>
        </FadeInUp>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {templates.map((tpl) => (
            <StaggerItem key={tpl.id}>
            <Card className="glass h-full hover:border-primary/40 transition-colors">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-t-xl grid place-items-center text-5xl opacity-30">🎨</div>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">{tpl.name}</h3>
                  {tpl.isPremium && <Badge>Premium</Badge>}
                </div>
                <Badge variant="outline" className="text-xs mb-2">{tpl.category}</Badge>
                <p className="text-sm text-muted-foreground line-clamp-2">{tpl.description}</p>
              </CardContent>
            </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </AdminLayout>
  );
}
