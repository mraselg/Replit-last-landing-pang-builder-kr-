import { Link, useLocation } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, useReducedMotion } from 'framer-motion';
import { useRegisterUser } from '@workspace/api-client-react';
import { useAuth } from '@/hooks/use-auth';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import { AuthSidePanel } from '@/components/auth-side';

const schema = z.object({
  fullName: z.string().min(2),
  email: z.string().email().optional().or(z.literal('')),
  mobile: z.string().min(10).optional().or(z.literal('')),
  password: z.string().min(6),
  confirmPassword: z.string().min(6),
}).refine((d) => d.password === d.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] })
  .refine((d) => d.email || d.mobile, { message: 'Email or mobile required', path: ['email'] });

type FormValues = z.infer<typeof schema>;

export default function Register() {
  const [, setLocation] = useLocation();
  const { setAuth } = useAuth();
  const { language, toggleLanguage } = useLanguage();
  const { toast } = useToast();
  const isBn = language === 'bn';

  const reduce = useReducedMotion();
  const reg = useRegisterUser();
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: '', email: '', mobile: '', password: '', confirmPassword: '' },
  });

  const onSubmit = (values: FormValues) => {
    reg.mutate({ data: { fullName: values.fullName, email: values.email || undefined, mobile: values.mobile || undefined, password: values.password } }, {
      onSuccess: (res) => {
        setAuth(res.token, res.user);
        toast({ title: isBn ? 'স্বাগতম!' : 'Welcome!' });
        setLocation('/dashboard');
      },
      onError: (e: any) => toast({ variant: 'destructive', title: 'Error', description: e?.message }),
    });
  };

  return (
    <div className="min-h-[100dvh] grid lg:grid-cols-2">
      <AuthSidePanel />

      <div className="relative flex flex-col items-center justify-center p-6 sm:p-10">
        <button onClick={toggleLanguage} className="absolute top-4 right-4 text-xs font-semibold px-3 py-1.5 rounded-full border border-border hover:border-primary/50">{isBn ? 'EN' : 'বাং'}</button>

        <Link href="/" className="lg:hidden flex items-center gap-2 mb-8 font-bold text-xl">
          <div className="grid place-items-center h-10 w-10 rounded-xl bg-gradient-primary shadow-glow">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-gradient">FlexiPage</span>
        </Link>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={reduce ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold">{isBn ? 'অ্যাকাউন্ট তৈরি করুন' : 'Create your account'}</h1>
            <p className="text-sm text-muted-foreground mt-2">{isBn ? 'বিনামূল্যে শুরু করুন — ৩০ সেকেন্ড' : 'Start for free — takes 30 seconds'}</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label>{isBn ? 'পুরো নাম' : 'Full Name'}</Label>
              <Input {...register('fullName')} className="h-11" data-testid="input-fullname" />
              {errors.fullName && <p className="text-xs text-destructive">{errors.fullName.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>{isBn ? 'ইমেইল' : 'Email'}</Label>
                <Input type="email" {...register('email')} placeholder="email@example.com" className="h-11" data-testid="input-email" />
                {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>{isBn ? 'মোবাইল' : 'Mobile'}</Label>
                <Input {...register('mobile')} placeholder="01XXXXXXXXX" className="h-11" data-testid="input-mobile" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>{isBn ? 'পাসওয়ার্ড' : 'Password'}</Label>
              <Input type="password" {...register('password')} className="h-11" data-testid="input-password" />
              {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
            </div>
            <div className="space-y-2">
              <Label>{isBn ? 'পাসওয়ার্ড নিশ্চিত করুন' : 'Confirm Password'}</Label>
              <Input type="password" {...register('confirmPassword')} className="h-11" data-testid="input-confirm-password" />
              {errors.confirmPassword && <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>}
            </div>
            <Button type="submit" className="w-full h-11 bg-gradient-primary text-primary-foreground shadow-glow" disabled={reg.isPending} data-testid="button-register">
              {reg.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isBn ? 'অ্যাকাউন্ট তৈরি করুন' : 'Create Account'}
            </Button>
          </form>

          <p className="text-sm text-muted-foreground text-center mt-6">
            {isBn ? 'ইতিমধ্যে অ্যাকাউন্ট আছে?' : 'Already have an account?'}{' '}
            <Link href="/login" className="text-primary hover:underline font-medium">{isBn ? 'লগইন' : 'Sign in'}</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
