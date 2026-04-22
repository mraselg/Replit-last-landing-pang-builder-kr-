import { useListPayments } from '@workspace/api-client-react';
import { AdminLayout } from '@/layouts/admin-layout';
import { useLanguage } from '@/hooks/use-language';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FadeInUp } from '@/components/motion';

export default function AdminPayments() {
  const { language } = useLanguage();
  const isBn = language === 'bn';
  const { data } = useListPayments();
  const payments = data?.payments || [];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <FadeInUp>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            <span className="text-gradient">{isBn ? 'পেমেন্ট ইতিহাস' : 'Payment History'}</span>
          </h1>
          <p className="text-muted-foreground mt-1.5">{payments.length} {isBn ? 'পেমেন্ট' : 'payments'}</p>
        </FadeInUp>

        <FadeInUp delay={0.05}>
        <Card className="glass">
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr className="text-left text-sm text-muted-foreground">
                  <th className="p-4 font-medium">ID</th>
                  <th className="p-4 font-medium">{isBn ? 'ইউজার' : 'User'}</th>
                  <th className="p-4 font-medium">{isBn ? 'প্ল্যান' : 'Plan'}</th>
                  <th className="p-4 font-medium">{isBn ? 'মেথড' : 'Method'}</th>
                  <th className="p-4 font-medium">{isBn ? 'পরিমাণ' : 'Amount'}</th>
                  <th className="p-4 font-medium">{isBn ? 'TrxID' : 'TrxID'}</th>
                  <th className="p-4 font-medium">{isBn ? 'স্ট্যাটাস' : 'Status'}</th>
                  <th className="p-4 font-medium">{isBn ? 'তারিখ' : 'Date'}</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p.id} className="border-b border-border/50 hover:bg-secondary/30" data-testid={`payment-row-${p.id}`}>
                    <td className="p-4 font-mono text-xs">{p.id}</td>
                    <td className="p-4 text-sm">{p.userEmail || '—'}</td>
                    <td className="p-4"><Badge variant="outline" className="uppercase text-xs">{p.planId}</Badge></td>
                    <td className="p-4 capitalize text-sm">{p.method}</td>
                    <td className="p-4 font-semibold text-primary">৳{p.amount.toLocaleString()}</td>
                    <td className="p-4 font-mono text-xs">{p.transactionId || '—'}</td>
                    <td className="p-4"><Badge variant={p.status === 'completed' ? 'default' : p.status === 'pending' ? 'secondary' : 'destructive'} className="uppercase text-xs">{p.status}</Badge></td>
                    <td className="p-4 text-xs text-muted-foreground">{new Date(p.createdAt).toLocaleDateString()}</td>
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
