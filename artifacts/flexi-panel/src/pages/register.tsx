import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useLocation } from 'wouter';
import { useRegisterUser } from '@workspace/api-client-react';
import { useAuth } from '@/hooks/use-auth';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { LanguageToggle } from '@/components/language-toggle';
import { useToast } from '@/hooks/use-toast';

const schema = z.object({
  email: z.string().email().optional().or(z.literal('')),
  mobile: z.string().min(10).optional().or(z.literal('')),
  fullName: z.string().min(2),
  password: z.string().min(6),
  confirmPassword: z.string().min(6),
}).refine((d) => d.password === d.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] });

type FormValues = z.infer<typeof schema>;

export default function Register() {
  const [, setLocation] = useLocation();
  const { setAuth } = useAuth();
  const { language } = useLanguage();
  const isBn = language === 'bn';
  const { toast } = useToast();

  const register = useRegisterUser({
    mutation: {
      onSuccess: (data) => {
        setAuth(data.token, data.user);
        setLocation('/dashboard');
      },
      onError: (err: any) => {
        toast({ title: isBn ? 'ত্রুটি' : 'Error', description: err?.message || 'Registration failed', variant: 'destructive' });
      },
    }
  });

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', mobile: '', fullName: '', password: '', confirmPassword: '' },
  });

  const onSubmit = (values: FormValues) => {
    register.mutate({ data: { email: values.email || undefined, mobile: values.mobile || undefined, fullName: values.fullName, password: values.password } });
  };

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center bg-muted/30 p-4">
      <div className="absolute top-4 right-4"><LanguageToggle /></div>
      <Link href="/" className="flex items-center space-x-2 mb-8">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-lg">F</span>
        </div>
        <span className="font-bold text-xl">FlexiPage</span>
      </Link>

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{isBn ? 'নতুন অ্যাকাউন্ট তৈরি করুন' : 'Create Your Account'}</CardTitle>
          <CardDescription>{isBn ? 'বিনামূল্যে শুরু করুন' : 'Start for free'}</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="fullName" render={({ field }) => (
                <FormItem>
                  <FormLabel>{isBn ? 'পুরো নাম' : 'Full Name'}</FormLabel>
                  <FormControl><Input data-testid="input-fullname" placeholder={isBn ? 'আপনার নাম লিখুন' : 'Your name'} {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>{isBn ? 'ইমেইল (ঐচ্ছিক)' : 'Email (optional)'}</FormLabel>
                  <FormControl><Input data-testid="input-email" type="email" placeholder="email@example.com" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="mobile" render={({ field }) => (
                <FormItem>
                  <FormLabel>{isBn ? 'মোবাইল নম্বর' : 'Mobile Number'}</FormLabel>
                  <FormControl><Input data-testid="input-mobile" placeholder="01XXXXXXXXX" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="password" render={({ field }) => (
                <FormItem>
                  <FormLabel>{isBn ? 'পাসওয়ার্ড' : 'Password'}</FormLabel>
                  <FormControl><Input data-testid="input-password" type="password" placeholder="••••••••" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="confirmPassword" render={({ field }) => (
                <FormItem>
                  <FormLabel>{isBn ? 'পাসওয়ার্ড নিশ্চিত করুন' : 'Confirm Password'}</FormLabel>
                  <FormControl><Input data-testid="input-confirm-password" type="password" placeholder="••••••••" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <Button data-testid="button-register" type="submit" className="w-full" disabled={register.isPending}>
                {register.isPending ? (isBn ? 'তৈরি হচ্ছে...' : 'Creating...') : (isBn ? 'অ্যাকাউন্ট তৈরি করুন' : 'Create Account')}
              </Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="justify-center">
          <p className="text-sm text-muted-foreground">
            {isBn ? 'ইতিমধ্যে অ্যাকাউন্ট আছে?' : 'Already have an account?'}{' '}
            <Link href="/login" className="text-primary hover:underline">{isBn ? 'লগইন করুন' : 'Log in'}</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
