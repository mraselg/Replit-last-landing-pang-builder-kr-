import { useState } from 'react';
import { useUpdateUser } from '@workspace/api-client-react';
import { DashboardLayout } from '@/layouts/dashboard-layout';
import { useLanguage } from '@/hooks/use-language';
import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { FadeInUp } from '@/components/motion';

export default function DashboardSettings() {
  const { language } = useLanguage();
  const { user, setUser } = useAuth();
  const { toast } = useToast();
  const isBn = language === 'bn';

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [mobile, setMobile] = useState(user?.mobile || '');

  const update = useUpdateUser({
    mutation: {
      onSuccess: (data) => {
        setUser(data);
        toast({ title: isBn ? 'সংরক্ষিত!' : 'Saved!' });
      },
      onError: (e: any) => toast({ title: 'Error', description: e.message, variant: 'destructive' })
    }
  });

  return (
    <DashboardLayout>
      <div className="max-w-2xl space-y-6">
        <FadeInUp>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            <span className="text-gradient">{isBn ? 'সেটিংস' : 'Settings'}</span>
          </h1>
          <p className="text-muted-foreground mt-1.5">{isBn ? 'আপনার অ্যাকাউন্ট তথ্য পরিচালনা করুন' : 'Manage your account info'}</p>
        </FadeInUp>

        <FadeInUp delay={0.05}>
        <Card className="glass">
          <CardHeader><CardTitle>{isBn ? 'প্রোফাইল' : 'Profile'}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>{isBn ? 'পুরো নাম' : 'Full Name'}</Label>
              <Input value={fullName} onChange={(e) => setFullName(e.target.value)} data-testid="input-name" />
            </div>
            <div className="space-y-2">
              <Label>{isBn ? 'ইমেইল' : 'Email'}</Label>
              <Input value={user?.email || ''} disabled />
            </div>
            <div className="space-y-2">
              <Label>{isBn ? 'মোবাইল' : 'Mobile'}</Label>
              <Input value={mobile} onChange={(e) => setMobile(e.target.value)} data-testid="input-mobile" />
            </div>
            <Button onClick={() => update.mutate({ id: user!.id, data: { fullName, mobile } })} disabled={update.isPending} className="bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90" data-testid="button-save">
              {update.isPending ? '...' : (isBn ? 'সংরক্ষণ' : 'Save Changes')}
            </Button>
          </CardContent>
        </Card>
        </FadeInUp>

        <FadeInUp delay={0.1}>
        <Card className="glass">
          <CardHeader><CardTitle>{isBn ? 'সাবস্ক্রিপশন' : 'Subscription'}</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm">{isBn ? 'বর্তমান প্ল্যান:' : 'Current plan:'} <span className="font-bold uppercase text-gradient">{user?.subscriptionPlan}</span></p>
            <p className="text-sm">{isBn ? 'রোল:' : 'Role:'} <span className="font-semibold uppercase">{user?.role}</span></p>
            <p className="text-sm">{isBn ? 'স্ট্যাটাস:' : 'Status:'} <span className="font-semibold uppercase">{user?.status}</span></p>
          </CardContent>
        </Card>
        </FadeInUp>
      </div>
    </DashboardLayout>
  );
}
