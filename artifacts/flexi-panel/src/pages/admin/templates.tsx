import { useListTemplates } from '@workspace/api-client-react';
import { AdminLayout } from '@/layouts/admin-layout';
import { useLanguage } from '@/hooks/use-language';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AdminTemplates() {
  const { language } = useLanguage();
  const isBn = language === 'bn';
  const { data } = useListTemplates();
  const templates = data?.templates || [];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">{isBn ? 'টেমপ্লেট ম্যানেজমেন্ট' : 'Template Management'}</h1>
          <p className="text-muted-foreground mt-1">{templates.length} {isBn ? 'টেমপ্লেট' : 'templates'}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {templates.map((tpl) => (
            <Card key={tpl.id} className="glass">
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
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
