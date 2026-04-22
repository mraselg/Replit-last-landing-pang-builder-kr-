import { useListUsers, useSuspendUser, useActivateUser } from '@workspace/api-client-react';
import { AdminLayout } from '@/layouts/admin-layout';
import { useLanguage } from '@/hooks/use-language';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { FadeInUp } from '@/components/motion';
import { Ban, CheckCircle2 } from 'lucide-react';

export default function AdminUsers() {
  const { language } = useLanguage();
  const { toast } = useToast();
  const isBn = language === 'bn';
  const { data, refetch } = useListUsers();
  const users = data?.users || [];

  const suspend = useSuspendUser({ mutation: { onSuccess: () => { toast({ title: isBn ? 'সাসপেন্ড' : 'Suspended' }); refetch(); } } });
  const activate = useActivateUser({ mutation: { onSuccess: () => { toast({ title: isBn ? 'অ্যাক্টিভ' : 'Activated' }); refetch(); } } });

  return (
    <AdminLayout>
      <div className="space-y-6">
        <FadeInUp>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            <span className="text-gradient">{isBn ? 'ইউজার ম্যানেজমেন্ট' : 'User Management'}</span>
          </h1>
          <p className="text-muted-foreground mt-1.5">{users.length} {isBn ? 'জন ইউজার' : 'users'}</p>
        </FadeInUp>

        <FadeInUp delay={0.05}>
        <Card className="glass">
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr className="text-left text-sm text-muted-foreground">
                  <th className="p-4 font-medium">{isBn ? 'নাম' : 'Name'}</th>
                  <th className="p-4 font-medium">{isBn ? 'যোগাযোগ' : 'Contact'}</th>
                  <th className="p-4 font-medium">{isBn ? 'প্ল্যান' : 'Plan'}</th>
                  <th className="p-4 font-medium">{isBn ? 'রোল' : 'Role'}</th>
                  <th className="p-4 font-medium">{isBn ? 'স্ট্যাটাস' : 'Status'}</th>
                  <th className="p-4 font-medium text-right">{isBn ? 'অ্যাকশন' : 'Action'}</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-border/50 hover:bg-secondary/30" data-testid={`user-row-${u.id}`}>
                    <td className="p-4 font-medium">{u.fullName}</td>
                    <td className="p-4 text-sm text-muted-foreground">{u.email || u.mobile}</td>
                    <td className="p-4"><Badge variant="outline" className="uppercase text-xs">{u.subscriptionPlan}</Badge></td>
                    <td className="p-4"><Badge variant={u.role === 'admin' ? 'default' : 'secondary'} className="uppercase text-xs">{u.role}</Badge></td>
                    <td className="p-4"><Badge variant={u.status === 'active' ? 'default' : 'destructive'} className="uppercase text-xs">{u.status}</Badge></td>
                    <td className="p-4 text-right">
                      {u.status === 'active' ? (
                        <Button size="sm" variant="outline" className="text-destructive" onClick={() => suspend.mutate({ id: u.id })} disabled={u.role === 'admin'}><Ban className="h-3.5 w-3.5 mr-1.5" /> {isBn ? 'সাসপেন্ড' : 'Suspend'}</Button>
                      ) : (
                        <Button size="sm" variant="outline" onClick={() => activate.mutate({ id: u.id })}><CheckCircle2 className="h-3.5 w-3.5 mr-1.5" /> {isBn ? 'অ্যাক্টিভ' : 'Activate'}</Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
        </FadeInUp>
      </div>
    </AdminLayout>
  );
}
