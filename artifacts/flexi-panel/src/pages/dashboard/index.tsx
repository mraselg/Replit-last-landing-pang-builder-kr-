import { Link } from 'wouter';
import { useGetDashboardStats, useListPages } from '@workspace/api-client-react';
import { DashboardLayout } from '@/layouts/dashboard-layout';
import { useLanguage } from '@/hooks/use-language';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FadeInUp, StaggerContainer, StaggerItem, SpotlightCard } from '@/components/motion';
import { FileText, Eye, Users, TrendingUp, Plus, Edit3, ExternalLink } from 'lucide-react';

export default function DashboardHome() {
  const { language } = useLanguage();
  const { user } = useAuth();
  const isBn = language === 'bn';

  const { data: stats } = useGetDashboardStats();
  const { data: pagesData } = useListPages();
  const pages = pagesData?.pages || [];

  const cards = [
    { id: 'pages', label: isBn ? 'মোট পেজ' : 'Total Pages', value: stats?.totalPages ?? 0, icon: FileText, color: 'from-orange-500 to-pink-500' },
    { id: 'views', label: isBn ? 'মোট ভিউ' : 'Total Views', value: stats?.totalViews ?? 0, icon: Eye, color: 'from-blue-500 to-cyan-500' },
    { id: 'leads', label: isBn ? 'মোট লিডস' : 'Total Leads', value: stats?.totalLeads ?? 0, icon: Users, color: 'from-green-500 to-emerald-500' },
    { id: 'conversion', label: isBn ? 'কনভার্শন' : 'Conversion', value: `${stats?.conversionRate ?? 0}%`, icon: TrendingUp, color: 'from-purple-500 to-violet-500' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <FadeInUp className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              {isBn ? 'স্বাগতম, ' : 'Welcome, '}
              <span className="text-gradient">{user?.fullName}</span>
            </h1>
            <p className="text-muted-foreground mt-1.5">{isBn ? 'আপনার ব্যবসার একটি ঝলক' : "Here's an overview of your business"}</p>
          </div>
          <Link href="/dashboard/pages/new">
            <Button className="bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90" data-testid="button-create-page">
              <Plus className="h-4 w-4 mr-2" /> {isBn ? 'নতুন পেজ' : 'New Page'}
            </Button>
          </Link>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((c) => (
            <StaggerItem key={c.id}>
              <SpotlightCard className="h-full rounded-xl">
                <Card className="glass h-full" data-testid={`stat-${c.id}`}>
                  <CardContent className="p-5">
                    <div className={`inline-grid place-items-center h-10 w-10 rounded-xl bg-gradient-to-br ${c.color} mb-3 shadow-card`}>
                      <c.icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="text-2xl font-bold">{c.value}</div>
                    <div className="text-sm text-muted-foreground">{c.label}</div>
                  </CardContent>
                </Card>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeInUp delay={0.1}>
          <Card className="glass">
            <CardHeader className="flex-row justify-between items-center">
              <CardTitle>{isBn ? 'আপনার পেজসমূহ' : 'Your Pages'}</CardTitle>
              <Link href="/dashboard/pages"><Button variant="ghost" size="sm">{isBn ? 'সব দেখুন' : 'View all'}</Button></Link>
            </CardHeader>
            <CardContent>
              {pages.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto opacity-30 mb-3" />
                  <p>{isBn ? 'এখনো কোন পেজ নেই' : 'No pages yet'}</p>
                  <Link href="/dashboard/templates"><Button className="mt-4 bg-gradient-primary text-primary-foreground shadow-glow">{isBn ? 'প্রথম পেজ বানান' : 'Create your first page'}</Button></Link>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {pages.slice(0, 4).map((page) => (
                    <div key={page.id} className="p-4 rounded-xl border border-border/60 bg-card/40 hover:border-primary/40 hover:bg-card/60 transition-colors" data-testid={`row-page-${page.id}`}>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold">{page.title}</h3>
                          <p className="text-xs text-muted-foreground mt-0.5">/{page.slug}</p>
                        </div>
                        <Badge variant={page.status === 'published' ? 'default' : 'secondary'}>{page.status}</Badge>
                      </div>
                      <div className="flex justify-between items-center text-sm text-muted-foreground mt-3">
                        <span>{page.views} {isBn ? 'ভিউ' : 'views'} · {page.leads} {isBn ? 'লিডস' : 'leads'}</span>
                        <div className="flex gap-1">
                          <Link href={`/builder/${page.id}`}><Button size="icon" variant="ghost" className="h-7 w-7"><Edit3 className="h-3.5 w-3.5" /></Button></Link>
                          {page.publishedUrl && <a href={page.publishedUrl} target="_blank" rel="noreferrer"><Button size="icon" variant="ghost" className="h-7 w-7"><ExternalLink className="h-3.5 w-3.5" /></Button></a>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </FadeInUp>
      </div>
    </DashboardLayout>
  );
}
