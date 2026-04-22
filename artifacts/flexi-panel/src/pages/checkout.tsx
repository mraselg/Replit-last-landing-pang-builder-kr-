import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useInitiatePayment, useVerifyPayment, useRegisterUser, useLoginUser } from '@workspace/api-client-react';
import { PublicLayout } from '@/layouts/public-layout';
import { useLanguage } from '@/hooks/use-language';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { PAYMENT_METHODS, PLANS } from '@/lib/constants';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Checkout() {
  const [location, setLocation] = useLocation();
  const { language } = useLanguage();
  const { setAuth } = useAuth();
  const { toast } = useToast();
  const isBn = language === 'bn';

  const params = new URLSearchParams(location.split('?')[1] || '');
  const planId = params.get('plan') || 'pro';
  const plan = PLANS.find((p) => p.id === planId) || PLANS[2];

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [method, setMethod] = useState('bkash');
  const [transactionId, setTransactionId] = useState('');
  const [paymentId, setPaymentId] = useState('');
  const [authMode, setAuthMode] = useState<'register' | 'login'>('register');
  const [identifier, setIdentifier] = useState('');
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const initiate = useInitiatePayment();
  const verify = useVerifyPayment();
  const register = useRegisterUser();
  const login = useLoginUser();

  const handleInitiate = async () => {
    initiate.mutate(
      { data: { planId: plan.id, method: method as any, isLifetime: true } },
      {
        onSuccess: (data) => {
          setPaymentId(data.paymentId);
          setStep(2);
          toast({ title: isBn ? 'নির্দেশনা প্রস্তুত' : 'Instructions ready', description: data.instructions });
        },
        onError: (e: any) => toast({ title: 'Error', description: e.message, variant: 'destructive' }),
      }
    );
  };

  const handleVerify = async () => {
    if (!transactionId.trim()) {
      toast({ title: isBn ? 'লেনদেন আইডি দিন' : 'Enter transaction ID', variant: 'destructive' });
      return;
    }
    verify.mutate(
      { data: { paymentId, transactionId } },
      {
        onSuccess: () => setStep(3),
        onError: (e: any) => toast({ title: 'Error', description: e.message, variant: 'destructive' }),
      }
    );
  };

  const handleAuth = async () => {
    if (authMode === 'register') {
      if (password !== confirmPassword) {
        toast({ title: isBn ? 'পাসওয়ার্ড মিলছে না' : 'Passwords do not match', variant: 'destructive' });
        return;
      }
      register.mutate(
        { data: { email: identifier.includes('@') ? identifier : undefined, mobile: !identifier.includes('@') ? identifier : mobile, fullName, password, paymentId } },
        {
          onSuccess: (data) => {
            setAuth(data.token, data.user);
            toast({ title: isBn ? 'সফল!' : 'Success!', description: isBn ? 'আপনার অ্যাকাউন্ট তৈরি হয়েছে' : 'Account created' });
            setLocation('/dashboard');
          },
          onError: (e: any) => toast({ title: 'Error', description: e.message, variant: 'destructive' }),
        }
      );
    } else {
      login.mutate(
        { data: { identifier, password, paymentId } },
        {
          onSuccess: (data) => {
            setAuth(data.token, data.user);
            setLocation('/dashboard');
          },
          onError: (e: any) => toast({ title: 'Error', description: e.message, variant: 'destructive' }),
        }
      );
    }
  };

  return (
    <PublicLayout>
      <div className="container py-16 max-w-5xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3">{isBn ? 'চেকআউট' : 'Checkout'}</h1>
          <p className="text-muted-foreground">{isBn ? 'কয়েক ক্লিকেই কিনে ফেলুন' : 'Complete your purchase in a few clicks'}</p>
        </div>

        {/* Steps indicator */}
        <div className="flex items-center justify-center gap-4 mb-10">
          {[1, 2, 3].map((n) => (
            <div key={n} className="flex items-center gap-2">
              <div className={cn('h-9 w-9 rounded-full grid place-items-center text-sm font-bold', step >= n ? 'bg-gradient-primary text-primary-foreground shadow-glow' : 'bg-secondary text-muted-foreground')}>
                {step > n ? <CheckCircle2 className="h-5 w-5" /> : n}
              </div>
              {n < 3 && <div className={cn('h-0.5 w-16', step > n ? 'bg-primary' : 'bg-border')} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Order summary */}
          <Card className="lg:col-span-1 glass border-primary/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-primary" /> {isBn ? 'অর্ডার সারাংশ' : 'Order Summary'}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{isBn ? 'প্ল্যান' : 'Plan'}</span>
                <span className="font-semibold">{isBn ? plan.namebn : plan.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{isBn ? 'মেয়াদ' : 'Duration'}</span>
                <span className="font-semibold">{isBn ? 'লাইফটাইম' : 'Lifetime'}</span>
              </div>
              <div className="border-t border-border pt-4 flex justify-between text-lg">
                <span className="font-bold">{isBn ? 'মোট' : 'Total'}</span>
                <span className="font-bold text-gradient">৳{plan.priceMonthly.toLocaleString()}</span>
              </div>
              <ul className="text-sm text-muted-foreground space-y-1.5 pt-3 border-t border-border">
                {(isBn ? plan.featuresbn : plan.features).slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" /> {f}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Step content */}
          <Card className="lg:col-span-2 glass">
            {step === 1 && (
              <>
                <CardHeader>
                  <CardTitle>{isBn ? 'পেমেন্ট মেথড বেছে নিন' : 'Select Payment Method'}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {PAYMENT_METHODS.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setMethod(m.id)}
                        className={cn('p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2', method === m.id ? 'border-primary bg-primary/10 shadow-glow' : 'border-border hover:border-primary/50')}
                        data-testid={`button-method-${m.id}`}
                      >
                        <span className="text-3xl">{m.icon}</span>
                        <span className="text-sm font-medium">{isBn ? m.namebn : m.name}</span>
                      </button>
                    ))}
                  </div>
                  <Button onClick={handleInitiate} disabled={initiate.isPending} size="lg" className="w-full bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90" data-testid="button-initiate-payment">
                    {initiate.isPending ? (isBn ? 'প্রস্তুত হচ্ছে...' : 'Preparing...') : (isBn ? 'পেমেন্ট শুরু করুন' : 'Continue to Payment')}
                  </Button>
                </CardContent>
              </>
            )}

            {step === 2 && (
              <>
                <CardHeader>
                  <CardTitle>{isBn ? 'পেমেন্ট কনফার্ম করুন' : 'Confirm Payment'}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="rounded-xl glass p-5 border-primary/30">
                    <p className="text-sm font-semibold mb-2">{isBn ? 'নির্দেশনা:' : 'Instructions:'}</p>
                    <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                      <li>{isBn ? `আপনার ${PAYMENT_METHODS.find(p => p.id === method)?.namebn} অ্যাপ খুলুন` : `Open your ${PAYMENT_METHODS.find(p => p.id === method)?.name} app`}</li>
                      <li>{isBn ? '"Send Money" সিলেক্ট করুন' : 'Select "Send Money"'}</li>
                      <li>{isBn ? 'নম্বরে পাঠান:' : 'Send to:'} <span className="font-bold text-primary">01712-345678</span></li>
                      <li>{isBn ? `পরিমাণ: ৳${plan.priceMonthly}` : `Amount: ৳${plan.priceMonthly}`}</li>
                      <li>{isBn ? 'রেফারেন্স:' : 'Reference:'} <span className="font-mono text-primary">{paymentId.slice(0, 8)}</span></li>
                      <li>{isBn ? 'নিচের ঘরে লেনদেন আইডি (TrxID) দিন' : 'Enter the Transaction ID (TrxID) below'}</li>
                    </ol>
                  </div>
                  <div className="space-y-2">
                    <Label>{isBn ? 'লেনদেন আইডি (TrxID)' : 'Transaction ID (TrxID)'}</Label>
                    <Input value={transactionId} onChange={(e) => setTransactionId(e.target.value)} placeholder="e.g. 9XK4M7AB12" data-testid="input-transaction-id" />
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setStep(1)} className="flex-1">{isBn ? 'পিছনে' : 'Back'}</Button>
                    <Button onClick={handleVerify} disabled={verify.isPending} className="flex-1 bg-gradient-primary text-primary-foreground shadow-glow" data-testid="button-verify-payment">
                      {verify.isPending ? (isBn ? 'যাচাই হচ্ছে...' : 'Verifying...') : (isBn ? 'কনফার্ম করুন' : 'Confirm Payment')}
                    </Button>
                  </div>
                </CardContent>
              </>
            )}

            {step === 3 && (
              <>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><CheckCircle2 className="h-6 w-6 text-primary" /> {isBn ? 'পেমেন্ট সফল!' : 'Payment Successful!'}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <p className="text-muted-foreground">{isBn ? 'অ্যাকাউন্ট তৈরি বা লগইন করুন। আপনার প্ল্যান স্বয়ংক্রিয়ভাবে যুক্ত হবে।' : 'Create an account or log in — your plan will be linked automatically.'}</p>

                  <Tabs value={authMode} onValueChange={(v) => setAuthMode(v as any)}>
                    <TabsList className="grid grid-cols-2 w-full">
                      <TabsTrigger value="register" data-testid="tab-register">{isBn ? 'নতুন অ্যাকাউন্ট' : 'New Account'}</TabsTrigger>
                      <TabsTrigger value="login" data-testid="tab-login">{isBn ? 'লগইন' : 'Login'}</TabsTrigger>
                    </TabsList>
                    <TabsContent value="register" className="space-y-4 pt-4">
                      <div className="space-y-2"><Label>{isBn ? 'পুরো নাম' : 'Full Name'}</Label><Input value={fullName} onChange={(e) => setFullName(e.target.value)} data-testid="input-checkout-fullname" /></div>
                      <div className="space-y-2"><Label>{isBn ? 'ইমেইল বা মোবাইল' : 'Email or Mobile'}</Label><Input value={identifier} onChange={(e) => setIdentifier(e.target.value)} placeholder="email@example.com or 01XXXXXXXXX" data-testid="input-checkout-identifier" /></div>
                      <div className="space-y-2"><Label>{isBn ? 'পাসওয়ার্ড' : 'Password'}</Label><Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} data-testid="input-checkout-password" /></div>
                      <div className="space-y-2"><Label>{isBn ? 'পাসওয়ার্ড নিশ্চিত করুন' : 'Confirm Password'}</Label><Input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} data-testid="input-checkout-confirm" /></div>
                      <Button onClick={handleAuth} disabled={register.isPending} className="w-full bg-gradient-primary text-primary-foreground shadow-glow" data-testid="button-create-account">
                        {register.isPending ? '...' : (isBn ? 'অ্যাকাউন্ট তৈরি করুন' : 'Create Account')}
                      </Button>
                    </TabsContent>
                    <TabsContent value="login" className="space-y-4 pt-4">
                      <div className="space-y-2"><Label>{isBn ? 'ইমেইল বা মোবাইল' : 'Email or Mobile'}</Label><Input value={identifier} onChange={(e) => setIdentifier(e.target.value)} data-testid="input-login-identifier" /></div>
                      <div className="space-y-2"><Label>{isBn ? 'পাসওয়ার্ড' : 'Password'}</Label><Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} data-testid="input-login-password" /></div>
                      <Button onClick={handleAuth} disabled={login.isPending} className="w-full bg-gradient-primary text-primary-foreground shadow-glow" data-testid="button-login-existing">
                        {login.isPending ? '...' : (isBn ? 'লগইন করুন' : 'Login')}
                      </Button>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </>
            )}
          </Card>
        </div>
      </div>
    </PublicLayout>
  );
}
