import { Link, useLocation } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLanguage } from '@/hooks/use-language';
import { useAuth } from '@/hooks/use-auth';
import { useLoginUser } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';

const schema = z.object({
  identifier: z.string().min(3),
  password: z.string().min(6),
});
type FormValues = z.infer<typeof schema>;

export default function Login() {
  const [, setLocation] = useLocation();
  const { setAuth } = useAuth();
  const { language, toggleLanguage } = useLanguage();
  const { toast } = useToast();
  const isBn = language === 'bn';

  const loginMutation = useLoginUser();
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { identifier: '', password: '' },
  });

  const onSubmit = (data: FormValues) => {
    loginMutation.mutate({ data }, {
      onSuccess: (res) => {
        setAuth(res.token, res.user);
        toast({ title: isBn ? 'স্বাগতম!' : 'Welcome back!' });
        setLocation(res.user.role === 'admin' ? '/admin' : '/dashboard');
      },
      onError: (err: any) => {
        toast({ variant: 'destructive', title: isBn ? 'ত্রুটি' : 'Error', description: err?.message || 'Login failed' });
      }
    });
  };

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-4 relative">
      <div className="absolute top-20 -left-20 h-72 w-72 rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute bottom-20 -right-20 h-72 w-72 rounded-full bg-accent/20 blur-[120px]" />

      <button onClick={toggleLanguage} className="absolute top-4 right-4 text-xs font-semibold px-3 py-1.5 rounded-full border border-border hover:border-primary/50">{isBn ? 'EN' : 'বাং'}</button>

      <Link href="/" className="flex items-center gap-2 mb-8 font-bold text-xl">
        <div className="grid place-items-center h-10 w-10 rounded-xl bg-gradient-primary shadow-glow">
          <Sparkles className="h-5 w-5 text-primary-foreground" />
        </div>
        <span className="text-gradient">FlexiPage</span>
      </Link>

      <Card className="w-full max-w-md glass relative z-10">
        <CardHeader>
          <CardTitle className="text-2xl">{isBn ? 'স্বাগতম' : 'Welcome back'}</CardTitle>
          <p className="text-sm text-muted-foreground">{isBn ? 'আপনার ড্যাশবোর্ডে প্রবেশ করুন' : 'Sign in to your dashboard'}</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label>{isBn ? 'ইমেইল বা মোবাইল' : 'Email or Mobile'}</Label>
              <Input {...register('identifier')} placeholder="email@example.com or 01XXXXXXXXX" data-testid="input-identifier" />
              {errors.identifier && <p className="text-xs text-destructive">{errors.identifier.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>{isBn ? 'পাসওয়ার্ড' : 'Password'}</Label>
              <Input type="password" {...register('password')} data-testid="input-password" />
              {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
            </div>
            <Button type="submit" className="w-full bg-gradient-primary text-primary-foreground shadow-glow" disabled={loginMutation.isPending} data-testid="button-login">
              {loginMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isBn ? 'লগইন' : 'Sign In'}
            </Button>
          </form>
          <p className="text-sm text-muted-foreground text-center mt-6">
            {isBn ? 'অ্যাকাউন্ট নেই?' : "Don't have an account?"}{' '}
            <Link href="/register" className="text-primary hover:underline font-medium">{isBn ? 'রেজিস্টার' : 'Register'}</Link>
          </p>
          <div className="mt-4 p-3 rounded-lg bg-card/40 border border-border text-xs text-muted-foreground">
            <p className="font-semibold mb-1">{isBn ? 'ডেমো:' : 'Demo:'}</p>
            <p>admin@flexipage.com / password</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
