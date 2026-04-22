import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useInitiatePayment, useVerifyPayment, useRegisterUser, useLoginUser } from '@workspace/api-client-react';
import { useLanguage } from '@/hooks/use-language';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { PAYMENT_METHODS, PLANS } from '@/lib/constants';
import { CheckCircle2, Sparkles, ArrowLeft, ShieldCheck, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AuthSidePanel } from '@/components/auth-side';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/motion';

type PaymentMethod = 'bkash' | 'nagad' | 'rocket' | 'card';
type AuthMode = 'register' | 'login';

const isPaymentMethod = (s: string): s is PaymentMethod => ['bkash', 'nagad', 'rocket', 'card'].includes(s);
const isAuthMode = (s: string): s is AuthMode => s === 'register' || s === 'login';
const errorMessage = (e: unknown) => (e instanceof Error ? e.message : 'Unexpected error');

export default function Checkout() {
  const [location, setLocation] = useLocation();
  const { language, toggleLanguage } = useLanguage();
  const { setAuth } = useAuth();
  const { toast } = useToast();
  const reduce = useReducedMotion();
  const isBn = language === 'bn';

  const params = new URLSearchParams(location.split('?')[1] || '');
  const planId = params.get('plan') || 'pro';
  const billing: 'monthly' | 'lifetime' = params.get('billing') === 'monthly' ? 'monthly' : 'lifetime';
  const isLifetime = billing === 'lifetime';
  const plan = PLANS.find((p) => p.id === planId) || PLANS[2];
  const planPrice = isLifetime ? plan.priceLifetime : plan.priceMonthly;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [method, setMethod] = useState<PaymentMethod>('bkash');
  const [transactionId, setTransactionId] = useState('');
  const [paymentId, setPaymentId] = useState('');
  const [authMode, setAuthMode] = useState<AuthMode>('register');
  const [identifier, setIdentifier] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const initiate = useInitiatePayment();
  const verify = useVerifyPayment();
  const register = useRegisterUser();
  const login = useLoginUser();

  const handleInitiate = () => {
    initiate.mutate(
      { data: { planId: plan.id, method, isLifetime } },
      {
        onSuccess: (data) => {
          setPaymentId(data.paymentId);
          setStep(2);
          toast({ title: isBn ? 'নির্দেশনা প্রস্তুত' : 'Instructions ready', description: data.instructions });
        },
        onError: (e) => toast({ title: 'Error', description: errorMessage(e), variant: 'destructive' }),
      }
    );
  };

  const handleVerify = () => {
    if (!transactionId.trim()) {
      toast({ title: isBn ? 'লেনদেন আইডি দিন' : 'Enter transaction ID', variant: 'destructive' });
      return;
    }
    verify.mutate(
      { data: { paymentId, transactionId } },
      {
        onSuccess: () => setStep(3),
        onError: (e) => toast({ title: 'Error', description: errorMessage(e), variant: 'destructive' }),
      }
    );
  };

  const handleAuth = () => {
    if (authMode === 'register') {
      if (password !== confirmPassword) {
        toast({ title: isBn ? 'পাসওয়ার্ড মিলছে না' : 'Passwords do not match', variant: 'destructive' });
        return;
      }
      const isEmail = identifier.includes('@');
      register.mutate(
        { data: { email: isEmail ? identifier : undefined, mobile: !isEmail ? identifier : undefined, fullName, password, paymentId } },
        {
          onSuccess: (data) => {
            setAuth(data.token, data.user);
            toast({ title: isBn ? 'সফল!' : 'Success!', description: isBn ? 'আপনার অ্যাকাউন্ট তৈরি হয়েছে' : 'Account created' });
            setLocation('/dashboard');
          },
          onError: (e) => toast({ title: 'Error', description: errorMessage(e), variant: 'destructive' }),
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
          onError: (e) => toast({ title: 'Error', description: errorMessage(e), variant: 'destructive' }),
        }
      );
    }
  };

  const stepLabel = (n: number) =>
    isBn
      ? ['', 'মেথড', 'কনফার্ম', 'অ্যাকাউন্ট'][n]
      : ['', 'Method', 'Confirm', 'Account'][n];

  return (
    <div className="min-h-[100dvh] grid lg:grid-cols-2">
      <AuthSidePanel />

      <div className="relative flex flex-col p-6 sm:p-10 max-h-screen overflow-y-auto">
        <div className="flex items-center justify-between mb-8">
          <Link href="/" className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1" data-testid="link-home">
            <ArrowLeft className="h-3 w-3" /> {isBn ? 'হোম' : 'Home'}
          </Link>
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-2.5 py-1 text-[10px] font-medium text-emerald-400">
              <ShieldCheck className="h-3 w-3" /> {isBn ? 'সুরক্ষিত' : 'Secure checkout'}
            </div>
            <button onClick={toggleLanguage} className="text-xs font-semibold px-3 py-1.5 rounded-full border border-border hover:border-primary/50" data-testid="button-language-toggle">
              {isBn ? 'EN' : 'বাং'}
            </button>
          </div>
        </div>

        <Link href="/" className="lg:hidden flex items-center gap-2 mb-6 font-bold text-xl">
          <div className="grid place-items-center h-10 w-10 rounded-xl bg-gradient-primary shadow-glow">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-gradient">FlexiPage</span>
        </Link>

        <FadeInUp className="max-w-lg w-full mx-auto">
          <h1 className="text-3xl font-bold">{isBn ? 'চেকআউট' : 'Checkout'}</h1>
          <p className="text-sm text-muted-foreground mt-2">{isBn ? 'কয়েক ক্লিকেই কিনে ফেলুন' : 'Complete your purchase in a few clicks'}</p>

          {/* Step indicator */}
          <div className="mt-8 flex items-center justify-between">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex-1 flex items-center">
                <div className="flex flex-col items-center">
                  <div className={cn('h-9 w-9 rounded-full grid place-items-center text-sm font-bold transition-all', step >= n ? 'bg-gradient-primary text-primary-foreground shadow-glow' : 'bg-secondary text-muted-foreground')}>
                    {step > n ? <CheckCircle2 className="h-5 w-5" /> : n}
                  </div>
                  <span className="mt-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">{stepLabel(n)}</span>
                </div>
                {n < 3 && <div className={cn('flex-1 h-0.5 mx-2 transition-colors', step > n ? 'bg-primary' : 'bg-border')} />}
              </div>
            ))}
          </div>

          {/* Order summary card */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={reduce ? false : { opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-8 rounded-2xl glass border-primary/30 p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Sparkles className="h-4 w-4 text-primary" /> {isBn ? 'অর্ডার সারাংশ' : 'Order Summary'}
              </div>
              <span className="text-[10px] uppercase font-bold text-primary">{isLifetime ? (isBn ? 'লাইফটাইম' : 'Lifetime') : (isBn ? 'মাসিক' : 'Monthly')}</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-medium">{isBn ? plan.namebn : plan.name}</span>
              <span className="text-2xl font-extrabold text-gradient">
                ৳{planPrice.toLocaleString()}
                {!isLifetime && <span className="text-xs text-muted-foreground font-medium ml-1">/{isBn ? 'মাস' : 'mo'}</span>}
              </span>
            </div>
          </motion.div>

          {/* Animated step content */}
          <div className="mt-6 relative min-h-[320px]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={reduce ? false : { opacity: 0, x: 20 }}
                  animate={reduce ? false : { opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  <h2 className="text-lg font-semibold">{isBn ? 'পেমেন্ট মেথড বেছে নিন' : 'Select Payment Method'}</h2>
                  <StaggerContainer className="grid grid-cols-2 gap-3">
                    {PAYMENT_METHODS.map((m) => (
                      <StaggerItem key={m.id}>
                        <motion.button
                          whileHover={reduce ? undefined : { y: -2 }}
                          whileTap={reduce ? undefined : { scale: 0.98 }}
                          onClick={() => isPaymentMethod(m.id) && setMethod(m.id)}
                          className={cn(
                            'w-full p-4 rounded-xl glass transition-all flex flex-col items-center gap-2',
                            method === m.id
                              ? 'border-primary/60 bg-primary/10 shadow-glow ring-1 ring-primary/40'
                              : 'border-border/60 hover:border-primary/40'
                          )}
                          data-testid={`button-method-${m.id}`}
                        >
                          <span className="text-3xl">{m.icon}</span>
                          <span className="text-sm font-medium">{isBn ? m.namebn : m.name}</span>
                        </motion.button>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                  <Button onClick={handleInitiate} disabled={initiate.isPending} size="lg" className="w-full h-11 bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90" data-testid="button-initiate-payment">
                    {initiate.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {initiate.isPending ? (isBn ? 'প্রস্তুত হচ্ছে...' : 'Preparing...') : (isBn ? 'পেমেন্ট শুরু করুন' : 'Continue to Payment')}
                  </Button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={reduce ? false : { opacity: 0, x: 20 }}
                  animate={reduce ? false : { opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  <h2 className="text-lg font-semibold">{isBn ? 'পেমেন্ট কনফার্ম করুন' : 'Confirm Payment'}</h2>
                  <div className="rounded-xl glass p-5 border-primary/30">
                    <p className="text-sm font-semibold mb-2">{isBn ? 'নির্দেশনা:' : 'Instructions:'}</p>
                    <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
                      <li>{isBn ? `আপনার ${PAYMENT_METHODS.find(p => p.id === method)?.namebn} অ্যাপ খুলুন` : `Open your ${PAYMENT_METHODS.find(p => p.id === method)?.name} app`}</li>
                      <li>{isBn ? '"Send Money" সিলেক্ট করুন' : 'Select "Send Money"'}</li>
                      <li>{isBn ? 'নম্বরে পাঠান:' : 'Send to:'} <span className="font-bold text-primary">01712-345678</span></li>
                      <li>{isBn ? `পরিমাণ: ৳${planPrice}` : `Amount: ৳${planPrice}`}</li>
                      <li>{isBn ? 'রেফারেন্স:' : 'Reference:'} <span className="font-mono text-primary">{paymentId.slice(0, 8)}</span></li>
                    </ol>
                  </div>
                  <div className="space-y-2">
                    <Label>{isBn ? 'লেনদেন আইডি (TrxID)' : 'Transaction ID (TrxID)'}</Label>
                    <Input value={transactionId} onChange={(e) => setTransactionId(e.target.value)} placeholder="e.g. 9XK4M7AB12" data-testid="input-transaction-id" />
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setStep(1)} className="flex-1 h-11">{isBn ? 'পিছনে' : 'Back'}</Button>
                    <Button onClick={handleVerify} disabled={verify.isPending} className="flex-1 h-11 bg-gradient-primary text-primary-foreground shadow-glow" data-testid="button-verify-payment">
                      {verify.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {verify.isPending ? (isBn ? 'যাচাই হচ্ছে...' : 'Verifying...') : (isBn ? 'কনফার্ম করুন' : 'Confirm Payment')}
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={reduce ? false : { opacity: 0, x: 20 }}
                  animate={reduce ? false : { opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  <FadeInUp className="rounded-2xl glass border-emerald-500/30 p-5">
                    <div className="flex items-center gap-3 text-emerald-400">
                      <motion.span
                        initial={reduce ? false : { scale: 0, rotate: -90 }}
                        animate={reduce ? false : { scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.15 }}
                        className="grid place-items-center h-10 w-10 rounded-full bg-emerald-500/15"
                      >
                        <CheckCircle2 className="h-6 w-6" />
                      </motion.span>
                      <div>
                        <h2 className="text-lg font-semibold" data-testid="text-payment-success">{isBn ? 'পেমেন্ট সফল!' : 'Payment Successful!'}</h2>
                        <p className="text-xs text-muted-foreground mt-0.5">{isBn ? 'অ্যাকাউন্ট তৈরি বা লগইন করুন। আপনার প্ল্যান স্বয়ংক্রিয়ভাবে যুক্ত হবে।' : 'Create an account or log in — your plan will link automatically.'}</p>
                      </div>
                    </div>
                  </FadeInUp>

                  <Tabs value={authMode} onValueChange={(v) => isAuthMode(v) && setAuthMode(v)}>
                    <TabsList className="grid grid-cols-2 w-full">
                      <TabsTrigger value="register" data-testid="tab-register">{isBn ? 'নতুন অ্যাকাউন্ট' : 'New Account'}</TabsTrigger>
                      <TabsTrigger value="login" data-testid="tab-login">{isBn ? 'লগইন' : 'Login'}</TabsTrigger>
                    </TabsList>
                    <TabsContent value="register" className="pt-4">
                      <StaggerContainer className="space-y-3" amount={0.05}>
                        <StaggerItem className="space-y-1.5"><Label>{isBn ? 'পুরো নাম' : 'Full Name'}</Label><Input value={fullName} onChange={(e) => setFullName(e.target.value)} className="h-11" data-testid="input-checkout-fullname" /></StaggerItem>
                        <StaggerItem className="space-y-1.5"><Label>{isBn ? 'ইমেইল বা মোবাইল' : 'Email or Mobile'}</Label><Input value={identifier} onChange={(e) => setIdentifier(e.target.value)} placeholder="email@example.com or 01XXXXXXXXX" className="h-11" data-testid="input-checkout-identifier" /></StaggerItem>
                        <StaggerItem className="space-y-1.5"><Label>{isBn ? 'পাসওয়ার্ড' : 'Password'}</Label><Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-11" data-testid="input-checkout-password" /></StaggerItem>
                        <StaggerItem className="space-y-1.5"><Label>{isBn ? 'পাসওয়ার্ড নিশ্চিত করুন' : 'Confirm Password'}</Label><Input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="h-11" data-testid="input-checkout-confirm" /></StaggerItem>
                        <StaggerItem>
                          <Button onClick={handleAuth} disabled={register.isPending} className="w-full h-11 bg-gradient-primary text-primary-foreground shadow-glow" data-testid="button-create-account">
                            {register.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {register.isPending ? (isBn ? 'তৈরি হচ্ছে...' : 'Creating...') : (isBn ? 'অ্যাকাউন্ট তৈরি করুন' : 'Create Account')}
                          </Button>
                        </StaggerItem>
                      </StaggerContainer>
                    </TabsContent>
                    <TabsContent value="login" className="pt-4">
                      <StaggerContainer className="space-y-3" amount={0.05}>
                        <StaggerItem className="space-y-1.5"><Label>{isBn ? 'ইমেইল বা মোবাইল' : 'Email or Mobile'}</Label><Input value={identifier} onChange={(e) => setIdentifier(e.target.value)} className="h-11" data-testid="input-login-identifier" /></StaggerItem>
                        <StaggerItem className="space-y-1.5"><Label>{isBn ? 'পাসওয়ার্ড' : 'Password'}</Label><Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-11" data-testid="input-login-password" /></StaggerItem>
                        <StaggerItem>
                          <Button onClick={handleAuth} disabled={login.isPending} className="w-full h-11 bg-gradient-primary text-primary-foreground shadow-glow" data-testid="button-login-existing">
                            {login.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {login.isPending ? (isBn ? 'লগইন হচ্ছে...' : 'Logging in...') : (isBn ? 'লগইন করুন' : 'Login')}
                          </Button>
                        </StaggerItem>
                      </StaggerContainer>
                    </TabsContent>
                  </Tabs>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </FadeInUp>
      </div>
    </div>
  );
}
