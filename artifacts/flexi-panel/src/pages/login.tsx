import { useState } from 'react';
import { useLocation } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLanguage } from '@/hooks/use-language';
import { useAuth } from '@/hooks/use-auth';
import { useLoginUser } from '@workspace/api-client-react';
import { PublicLayout } from '@/layouts/public-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Link } from 'wouter';

const loginSchema = z.object({
  identifier: z.string().min(3, "Email or Mobile is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function Login() {
  const [, setLocation] = useLocation();
  const { setAuth } = useAuth();
  const { language } = useLanguage();
  const { toast } = useToast();
  const isBn = language === 'bn';

  const loginMutation = useLoginUser();

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    loginMutation.mutate({ data }, {
      onSuccess: (res) => {
        setAuth(res.token, res.user);
        toast({
          title: isBn ? "স্বাগতম!" : "Welcome back!",
          description: isBn ? "সফলভাবে লগইন হয়েছে।" : "Logged in successfully.",
        });
        setLocation(res.user.role === 'admin' ? '/admin' : '/dashboard');
      },
      onError: (err: any) => {
        toast({
          variant: "destructive",
          title: isBn ? "ত্রুটি" : "Error",
          description: err.error?.message || err.error?.error || (isBn ? "লগইন ব্যর্থ হয়েছে" : "Login failed"),
        });
      }
    });
  };

  return (
    <PublicLayout>
      <div className="container max-w-md mx-auto py-16 md:py-24">
        <Card className="border-border/50 shadow-xl">
          <CardHeader className="space-y-2 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xs">F</span>
              </div>
            </div>
            <CardTitle className="text-2xl font-bold">{isBn ? 'লগইন করুন' : 'Welcome back'}</CardTitle>
            <CardDescription>
              {isBn ? 'আপনার ড্যাশবোর্ডে প্রবেশ করতে তথ্য দিন' : 'Enter your credentials to access your dashboard'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="identifier">{isBn ? 'ইমেইল বা মোবাইল নম্বর' : 'Email or Mobile'}</Label>
                <Input 
                  id="identifier" 
                  {...register('identifier')} 
                  placeholder={isBn ? 'test@example.com অথবা 01...' : 'test@example.com or 01...'}
                  className={errors.identifier ? "border-destructive" : ""}
                />
                {errors.identifier && (
                  <p className="text-sm text-destructive">{errors.identifier.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">{isBn ? 'পাসওয়ার্ড' : 'Password'}</Label>
                  <Link href="#" className="text-sm text-primary hover:underline">
                    {isBn ? 'পাসওয়ার্ড ভুলে গেছেন?' : 'Forgot password?'}
                  </Link>
                </div>
                <Input 
                  id="password" 
                  type="password" 
                  {...register('password')} 
                  className={errors.password ? "border-destructive" : ""}
                />
                {errors.password && (
                  <p className="text-sm text-destructive">{errors.password.message}</p>
                )}
              </div>
              <Button type="submit" className="w-full mt-6" disabled={loginMutation.isPending}>
                {loginMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isBn ? 'লগইন' : 'Login'}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center border-t p-6">
            <p className="text-sm text-muted-foreground">
              {isBn ? 'নতুন একাউন্ট করতে চান?' : "Don't have an account?"}{' '}
              <Link href="/register" className="text-primary font-medium hover:underline">
                {isBn ? 'শুরু করুন' : 'Get started'}
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </PublicLayout>
  );
}
