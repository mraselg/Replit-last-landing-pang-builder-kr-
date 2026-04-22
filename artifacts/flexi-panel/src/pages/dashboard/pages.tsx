import { Link } from 'wouter';
import { useListPages, useDeletePage, usePublishPage } from '@workspace/api-client-react';
import { DashboardLayout } from '@/layouts/dashboard-layout';
import { useLanguage } from '@/hooks/use-language';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/motion';
import { Edit3, Trash2, Globe, ExternalLink, Plus, FileText } from 'lucide-react';

export default function DashboardPages() {
  const { language } = useLanguage();
  const { toast } = useToast();
  const isBn = language === 'bn';
  const { data, refetch } = useListPages();
  const pages = data?.pages || [];

  const del = useDeletePage();
  const pub = usePublishPage();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <FadeInUp className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              <span className="text-gradient">{isBn ? 'আমার পেজ' : 'My Pages'}</span>
            </h1>
            <p className="text-muted-foreground mt-1.5">{isBn ? 'আপনার তৈরি সব পেজ এখানে' : 'All your created pages'}</p>
          </div>
          <Link href="/dashboard/templates">
            <Button className="bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90"><Plus className="h-4 w-4 mr-2" /> {isBn ? 'নতুন পেজ' : 'New Page'}</Button>
          </Link>
        </FadeInUp>

        {pages.length === 0 ? (
          <Card className="glass">
            <CardContent className="text-center py-16">
              <FileText className="h-12 w-12 mx-auto opacity-30 mb-3" />
              <p className="text-muted-foreground mb-4">{isBn ? 'কোন পেজ নেই' : 'No pages yet'}</p>
              <Link href="/dashboard/templates"><Button className="bg-gradient-primary text-primary-foreground">{isBn ? 'প্রথম পেজ বানান' : 'Create first page'}</Button></Link>
            </CardContent>
          </Card>
        ) : (
          <StaggerContainer className="grid gap-4">
            {pages.map((page) => (
              <StaggerItem key={page.id}>
              <Card className="glass hover:border-primary/40 transition-colors" data-testid={`page-row-${page.id}`}>
                <CardContent className="p-5 flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-lg">{page.title}</h3>
                      <Badge variant={page.status === 'published' ? 'default' : 'secondary'}>{page.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">/{page.slug} · {page.views} {isBn ? 'ভিউ' : 'views'} · {page.leads} {isBn ? 'লিডস' : 'leads'}</p>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <Link href={`/builder/${page.id}`}>
                      <Button size="sm" variant="outline"><Edit3 className="h-3.5 w-3.5 mr-1.5" /> {isBn ? 'এডিট' : 'Edit'}</Button>
                    </Link>
                    {page.status !== 'published' && (
                      <Button size="sm" variant="outline" onClick={() => pub.mutate({ id: page.id }, { onSuccess: () => { toast({ title: isBn ? 'পাবলিশড!' : 'Published!' }); refetch(); } })}>
                        <Globe className="h-3.5 w-3.5 mr-1.5" /> {isBn ? 'পাবলিশ' : 'Publish'}
                      </Button>
                    )}
                    {page.publishedUrl && (
                      <a href={page.publishedUrl} target="_blank" rel="noreferrer">
                        <Button size="sm" variant="outline"><ExternalLink className="h-3.5 w-3.5 mr-1.5" /> {isBn ? 'দেখুন' : 'View'}</Button>
                      </a>
                    )}
                    <Button size="sm" variant="outline" className="text-destructive hover:text-destructive" onClick={() => {
                      if (confirm(isBn ? 'নিশ্চিত?' : 'Are you sure?')) del.mutate({ id: page.id }, { onSuccess: () => { toast({ title: isBn ? 'ডিলিট হয়েছে' : 'Deleted' }); refetch(); } });
                    }}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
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
