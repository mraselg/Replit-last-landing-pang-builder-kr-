import { useGetAdminStats, useGetRecentActivity } from '@workspace/api-client-react';
import { AdminLayout } from '@/layouts/admin-layout';
import { useLanguage } from '@/hooks/use-language';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FadeInUp, StaggerContainer, StaggerItem, SpotlightCard } from '@/components/motion';
import { Users, FileText, DollarSign, TrendingUp, UserCheck, UserPlus } from 'lucide-react';

export default function AdminHome() {
  const { language } = useLanguage();
  const isBn = language === 'bn';
  const { data: stats } = useGetAdminStats();
  const { data: actData } = useGetRecentActivity({ limit: 10 });
  const activity = actData?.activities || [];

  const cards = [
    { id: 'users-total', label: isBn ? 'মোট ইউজার' : 'Total Users', value: stats?.totalUsers ?? 0, icon: Users, color: 'from-orange-500 to-pink-500' },
    { id: 'users-active', label: isBn ? 'অ্যাক্টিভ ইউজার' : 'Active Users', value: stats?.activeUsers ?? 0, icon: UserCheck, color: 'from-blue-500 to-cyan-500' },
    { id: 'pages-total', label: isBn ? 'মোট পেজ' : 'Total Pages', value: stats?.totalPages ?? 0, icon: FileText, color: 'from-green-500 to-emerald-500' },
    { id: 'revenue-total', label: isBn ? 'মোট আয়' : 'Total Revenue', value: `৳${(stats?.totalRevenue ?? 0).toLocaleString()}`, icon: DollarSign, color: 'from-purple-500 to-violet-500' },
    { id: 'users-new', label: isBn ? 'নতুন ইউজার' : 'New Users (7d)', value: stats?.newUsersThisWeek ?? 0, icon: UserPlus, color: 'from-rose-500 to-red-500' },
    { id: 'users-paid', label: isBn ? 'পেইড ইউজার' : 'Paid Users', value: stats?.paidUsers ?? 0, icon: TrendingUp, color: 'from-indigo-500 to-blue-500' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <FadeInUp>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            <span className="text-gradient">{isBn ? 'অ্যাডমিন প্যানেল' : 'Admin Dashboard'}</span>
          </h1>
          <p className="text-muted-foreground mt-1.5">{isBn ? 'প্ল্যাটফর্মের সম্পূর্ণ পরিসংখ্যান' : 'Full platform overview'}</p>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((c) => (
            <StaggerItem key={c.id}>
              <SpotlightCard className="h-full rounded-xl">
                <Card className="glass h-full" data-testid={`admin-stat-${c.id}`}>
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
            <CardHeader><CardTitle>{isBn ? 'সাম্প্রতিক কার্যকলাপ' : 'Recent Activity'}</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-3">
                {activity.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-6">{isBn ? 'কোন কার্যকলাপ নেই' : 'No recent activity'}</p>
                ) : activity.map((a) => (
                  <div key={a.id} className="flex items-start gap-3 p-3 rounded-xl bg-card/40 border border-border/60 hover:border-primary/40 transition-colors">
                    <div className="h-2 w-2 rounded-full bg-gradient-primary shadow-glow mt-2" />
                    <div className="flex-1">
                      <p className="text-sm">{a.description}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{a.userEmail || 'system'} · {new Date(a.createdAt).toLocaleString()}</p>
                    </div>
                    <span className="text-[10px] tracking-wider font-semibold uppercase px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">{a.type}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeInUp>
      </div>
    </AdminLayout>
  );
}
