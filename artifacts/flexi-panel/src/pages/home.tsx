import { useLocation } from 'wouter';
import { ArrowRight, Sparkles, Zap, DollarSign, Clock, Repeat, Key, Palette, Rocket, ShoppingBag, GraduationCap, Wrench, CalendarDays, UtensilsCrossed, Smartphone, Layers, Globe, Search, Languages, Code2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { PublicLayout } from '@/layouts/public-layout';
import { useLanguage } from '@/hooks/use-language';

export default function Home() {
  const { language } = useLanguage();
  const [, setLocation] = useLocation();
  const isBn = language === 'bn';

  return (
    <PublicLayout>
      {/* HERO */}
      <section id="magic" className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute top-20 -left-20 h-72 w-72 rounded-full bg-primary/20 blur-[120px] animate-glow-pulse" />
        <div className="absolute top-40 -right-20 h-72 w-72 rounded-full bg-accent/20 blur-[120px] animate-glow-pulse" />

        <div className="container relative">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary mb-6 animate-fade-in-up">
              <Sparkles className="h-3.5 w-3.5" />
              {isBn ? 'বাংলাদেশের #১ ল্যান্ডিং পেজ বিল্ডার' : 'Bangladesh\'s #1 Landing Page Builder'}
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight animate-fade-in-up">
              <span className="block">{isBn ? 'মাত্র ৫ মিনিটে' : 'In Just 5 Minutes'}</span>
              <span className="block text-gradient">{isBn ? 'প্রিমিয়াম ল্যান্ডিং পেজ' : 'Premium Landing Page'}</span>
              <span className="block text-foreground/80 text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-2">{isBn ? 'কোডিং ছাড়াই বানান' : 'Without Coding'}</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up">
              {isBn
                ? 'ড্রাগ-এন্ড-ড্রপ এডিটর, প্রিমিয়াম থিম, বিকাশ/নগদ পেমেন্ট সাপোর্ট। আপনার ব্যবসা অনলাইনে আনতে যা যা লাগে — সব এক জায়গায়।'
                : 'Drag-and-drop editor, premium themes, bKash/Nagad payment support. Everything you need to bring your business online — all in one place.'}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in-up">
              <Button size="lg" className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-glow text-base h-12 px-8" onClick={() => setLocation('/register')} data-testid="button-hero-cta">
                {isBn ? 'ফ্রি শুরু করুন' : 'Start for Free'} <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 border-border" onClick={() => document.getElementById('themes')?.scrollIntoView({ behavior: 'smooth' })}>
                <Zap className="mr-1 h-4 w-4" /> {isBn ? 'থিম দেখুন' : 'View Themes'}
              </Button>
            </div>

            <div className="mt-10 flex items-center justify-center gap-3 animate-fade-in-up">
              <div className="flex -space-x-2">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-8 w-8 rounded-full border-2 border-background bg-gradient-to-br from-primary to-accent" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">{isBn ? '১০,০০০+ উদ্যোক্তা ব্যবহার করছেন' : '10,000+ entrepreneurs using FlexiPage'}</span>
            </div>
          </div>

          {/* Mockup */}
          <div className="mt-16 relative max-w-5xl mx-auto animate-float">
            <div className="absolute inset-0 bg-gradient-primary blur-3xl opacity-30 rounded-full" />
            <div className="relative glass rounded-2xl p-2 shadow-card">
              <div className="rounded-xl bg-background/60 overflow-hidden border border-border/50">
                <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/50">
                  <div className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-primary/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-accent/60" />
                  <div className="ml-3 text-xs text-muted-foreground">admin.flexipage.com</div>
                </div>
                <div className="grid grid-cols-12 gap-3 p-4 min-h-[280px]">
                  <div className="col-span-3 space-y-2">
                    {(isBn ? ['ড্যাশবোর্ড', 'থিমস', 'পেজ', 'সেটিংস'] : ['Dashboard', 'Themes', 'Pages', 'Settings']).map((s) => (
                      <div key={s} className="px-3 py-2 rounded-md bg-secondary/40 text-xs">{s}</div>
                    ))}
                  </div>
                  <div className="col-span-9 grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 border border-border/50" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section id="why" className="py-24 relative">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-sm font-semibold text-destructive uppercase tracking-wider mb-3">{isBn ? 'সমস্যা' : 'The Problem'}</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              {isBn ? 'ওয়েবসাইট বানাতে কেন এত কষ্ট?' : 'Why is building a website so hard?'}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: DollarSign, title: isBn ? 'খুব ব্যয়বহুল' : 'Too Expensive', desc: isBn ? 'ডেভেলপারকে দিতে হয় ১৫,০০০-৫০,০০০ টাকা।' : 'Developers charge ৳15,000–50,000 per page.' },
              { icon: Clock, title: isBn ? 'অনেক সময় লাগে' : 'Takes Too Long', desc: isBn ? 'একটি পেজ বানাতে লাগে ১-২ সপ্তাহ।' : 'A single page takes 1–2 weeks.' },
              { icon: Repeat, title: isBn ? 'বারবার পরিবর্তন কঠিন' : 'Edits Are Painful', desc: isBn ? 'ছোট পরিবর্তনেও আবার ডেভেলপারের কাছে যেতে হয়।' : 'Even small edits require going back to the developer.' },
            ].map((it, i) => (
              <div key={i} className="glass rounded-2xl p-6 hover:border-destructive/40 transition-colors">
                <div className="grid place-items-center h-12 w-12 rounded-xl bg-destructive/10 text-destructive mb-4">
                  <it.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{it.title}</h3>
                <p className="text-sm text-muted-foreground">{it.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="py-24 relative">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">{isBn ? 'সমাধান' : 'The Solution'}</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">{isBn ? '৩টি ধাপে রেডি' : 'Ready in 3 Steps'}</h2>
            <p className="mt-4 text-muted-foreground">{isBn ? 'আজই শুরু করুন, আজই লঞ্চ করুন' : 'Start today, launch today'}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Key, title: isBn ? 'সাইন আপ করুন' : 'Sign Up', desc: isBn ? 'মাত্র ৩০ সেকেন্ডে অ্যাকাউন্ট খুলুন। কোন ক্রেডিট কার্ড লাগবে না।' : 'Create an account in 30 seconds. No credit card required.' },
              { icon: Palette, title: isBn ? 'থিম বেছে নিন' : 'Pick a Theme', desc: isBn ? '১০০+ প্রিমিয়াম থিম থেকে বেছে নিন এবং সম্পাদনা করুন।' : 'Choose from 100+ premium themes and customize visually.' },
              { icon: Rocket, title: isBn ? 'লঞ্চ করুন' : 'Launch It', desc: isBn ? 'এক ক্লিকে আপনার নিজস্ব ডোমেইনে পেজ পাবলিশ করুন।' : 'Publish to your own domain in a single click.' },
            ].map((s, i) => (
              <div key={i} className="relative">
                <div className="glass rounded-2xl p-8 h-full hover:shadow-glow transition-shadow">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="grid place-items-center h-12 w-12 rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
                      <s.icon className="h-6 w-6" />
                    </div>
                    <div className="text-4xl font-extrabold text-gradient opacity-60">0{i + 1}</div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THEMES */}
      <section id="themes" className="py-24 relative">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">{isBn ? 'থিম গ্যালারি' : 'Theme Gallery'}</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              {isBn ? 'প্রতিটি ব্যবসার জন্য থিম' : 'A theme for every business'}
            </h2>
          </div>
          <div className="space-y-12">
            {[
              { key: 'ecommerce', label: isBn ? 'ই-কমার্স' : 'E-commerce', icon: ShoppingBag, color: 'from-orange-500 to-pink-500' },
              { key: 'course', label: isBn ? 'কোর্স' : 'Course', icon: GraduationCap, color: 'from-blue-500 to-cyan-500' },
              { key: 'service', label: isBn ? 'সার্ভিস' : 'Service', icon: Wrench, color: 'from-green-500 to-emerald-500' },
              { key: 'event', label: isBn ? 'ইভেন্ট' : 'Event', icon: CalendarDays, color: 'from-purple-500 to-violet-500' },
              { key: 'restaurant', label: isBn ? 'রেস্টুরেন্ট' : 'Restaurant', icon: UtensilsCrossed, color: 'from-rose-500 to-red-500' },
              { key: 'app', label: isBn ? 'অ্যাপ' : 'App', icon: Smartphone, color: 'from-indigo-500 to-blue-500' },
            ].map((cat) => (
              <div key={cat.key}>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className={`grid place-items-center h-10 w-10 rounded-xl bg-gradient-to-br ${cat.color}`}>
                      <cat.icon className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold">{cat.label}</h3>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setLocation(`/themes?cat=${cat.key}`)} className="text-primary hover:text-primary">
                    {isBn ? 'সব দেখুন' : 'View all'} <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} className="group cursor-pointer" onClick={() => setLocation(`/themes?cat=${cat.key}`)}>
                      <div className={`aspect-[4/3] rounded-xl bg-gradient-to-br ${cat.color} opacity-80 group-hover:opacity-100 transition-all group-hover:scale-[1.02] relative overflow-hidden`}>
                        <div className="absolute inset-0 bg-background/30" />
                        <div className="absolute inset-3 rounded-lg bg-card/80 backdrop-blur-sm border border-border/50 p-3 flex flex-col gap-1.5">
                          <div className="h-1.5 w-12 rounded-full bg-foreground/20" />
                          <div className="h-1 w-20 rounded-full bg-foreground/10" />
                          <div className="flex-1 mt-2 rounded bg-foreground/5" />
                          <div className="h-2 w-10 rounded-full bg-primary/50 mt-1" />
                        </div>
                      </div>
                      <div className="mt-2 text-sm font-medium">{cat.label} #{n}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 relative">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">{isBn ? 'ফিচার' : 'Features'}</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              {isBn ? 'যা যা আপনি পাবেন' : 'Everything you need to win'}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Layers, title: isBn ? 'ড্রাগ-এন্ড-ড্রপ এডিটর' : 'Drag-and-drop Editor', desc: isBn ? 'সেকশন আর ব্লক টেনে এনে সাজান।' : 'Build by dragging sections and blocks visually.' },
              { icon: Smartphone, title: isBn ? 'মোবাইল রেসপনসিভ' : 'Mobile Responsive', desc: isBn ? 'প্রতিটি থিম মোবাইলেও দারুণ দেখায়।' : 'Every theme looks stunning on mobile.' },
              { icon: Globe, title: isBn ? 'কাস্টম ডোমেইন' : 'Custom Domain', desc: isBn ? 'আপনার নিজের ডোমেইন কানেক্ট করুন।' : 'Connect your own domain in minutes.' },
              { icon: Search, title: isBn ? 'SEO অপ্টিমাইজড' : 'SEO Optimized', desc: isBn ? 'গুগলে দ্রুত র‌্যাংক করুন।' : 'Built to rank fast on Google.' },
              { icon: Languages, title: isBn ? 'বাংলা সাপোর্ট' : 'Bangla Support', desc: isBn ? 'সম্পূর্ণ বাংলা ইন্টারফেস ও কনটেন্ট।' : 'Full Bangla interface and content.' },
              { icon: Code2, title: isBn ? 'কাস্টম কোড' : 'Custom Code', desc: isBn ? 'প্রয়োজনে নিজের HTML/CSS যোগ করুন।' : 'Add your own HTML/CSS when needed.' },
            ].map((it, i) => (
              <div key={i} className="glass rounded-2xl p-6 group hover:border-primary/40 transition-colors">
                <div className="grid place-items-center h-12 w-12 rounded-xl bg-gradient-primary text-primary-foreground mb-4 group-hover:shadow-glow transition-shadow">
                  <it.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{it.title}</h3>
                <p className="text-sm text-muted-foreground">{it.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
        <div className="container relative">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">{isBn ? 'মূল্য' : 'Pricing'}</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">{isBn ? 'লাইফটাইম প্ল্যান' : 'Lifetime Plans'}</h2>
            <p className="mt-4 text-muted-foreground">{isBn ? 'একবার পেমেন্ট, সারাজীবন ব্যবহার' : 'One-time payment, lifetime access'}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { key: 'basic', label: isBn ? 'বেসিক' : 'Basic', price: 999, popular: false, desc: isBn ? 'ছোট ব্যবসার জন্য' : 'For small businesses', features: isBn ? ['১টি ল্যান্ডিং পেজ', '৫টি বেসিক থিম', 'মোবাইল রেসপনসিভ', 'ইমেইল সাপোর্ট'] : ['1 Landing Page', '5 Basic Themes', 'Mobile Responsive', 'Email Support'] },
              { key: 'pro', label: isBn ? 'প্রো' : 'Pro', price: 1999, popular: true, desc: isBn ? 'গ্রোয়িং উদ্যোক্তাদের জন্য' : 'For growing entrepreneurs', features: isBn ? ['আনলিমিটেড পেজ', 'সব প্রিমিয়াম থিম', 'কাস্টম ডোমেইন', 'SEO অপ্টিমাইজেশন', 'প্রায়োরিটি সাপোর্ট'] : ['Unlimited Pages', 'All Premium Themes', 'Custom Domain', 'SEO Optimization', 'Priority Support'] },
              { key: 'business', label: isBn ? 'বিজনেস' : 'Business', price: 4999, popular: false, desc: isBn ? 'এজেন্সি ও বড় টিমের জন্য' : 'For agencies & teams', features: isBn ? ['প্রো\'র সব কিছু', 'অ্যানালিটিক্স ড্যাশবোর্ড', 'টিম মেম্বার অ্যাক্সেস', 'এজেন্সি লাইসেন্স', 'ডেডিকেটেড সাপোর্ট'] : ['Everything in Pro', 'Analytics Dashboard', 'Team Member Access', 'Agency License', 'Dedicated Support'] },
            ].map((p) => (
              <div key={p.key} className={`relative rounded-2xl p-8 glass ${p.popular ? 'shadow-glow border-primary/50' : ''}`} data-testid={`card-plan-${p.key}`}>
                {p.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full inline-flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> {isBn ? 'জনপ্রিয়' : 'Popular'}
                  </div>
                )}
                <h3 className="text-xl font-bold">{p.label}</h3>
                <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">{isBn ? '৳' : 'Tk '}{p.price.toLocaleString()}</span>
                </div>
                <Button
                  className={`w-full mt-6 ${p.popular ? 'bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90' : ''}`}
                  variant={p.popular ? 'default' : 'outline'}
                  onClick={() => setLocation(`/checkout?plan=${p.key}`)}
                  data-testid={`button-buy-${p.key}`}
                >
                  {isBn ? 'কিনুন' : 'Get Started'}
                </Button>
                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 relative">
        <div className="container max-w-3xl">
          <div className="text-center mb-12">
            <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">FAQ</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              {isBn ? 'কিছু সাধারণ প্রশ্ন' : 'Common Questions'}
            </h2>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {[
              { q: isBn ? 'কোডিং না জানলেও কি ব্যবহার করতে পারব?' : 'Do I need to know coding?', a: isBn ? 'একদমই না। ভিজ্যুয়াল ড্রাগ-এন্ড-ড্রপ এডিটর দিয়ে যেকেউ পেজ বানাতে পারবেন।' : 'Not at all. Anyone can build a page with the visual drag-and-drop editor.' },
              { q: isBn ? 'বিকাশ/নগদে পেমেন্ট দিতে পারব?' : 'Can I pay with bKash/Nagad?', a: isBn ? 'হ্যাঁ, বিকাশ, নগদ, রকেট ও কার্ড — সব দিয়েই পেমেন্ট করতে পারবেন।' : 'Yes — bKash, Nagad, Rocket, and Card are all supported.' },
              { q: isBn ? 'পেমেন্টের পর কি বার বার দিতে হবে?' : 'Is the payment recurring?', a: isBn ? 'না, এটি লাইফটাইম প্ল্যান। একবার পেমেন্ট দিলেই সারাজীবন ব্যবহার করতে পারবেন।' : 'No — it\'s a lifetime plan. Pay once, use forever.' },
              { q: isBn ? 'কাস্টম ডোমেইন কানেক্ট করা যাবে?' : 'Can I connect a custom domain?', a: isBn ? 'হ্যাঁ, প্রো ও বিজনেস প্ল্যানে আপনার নিজের ডোমেইন কানেক্ট করতে পারবেন।' : 'Yes — Pro and Business plans support custom domain connection.' },
              { q: isBn ? 'টেকনিক্যাল সাপোর্ট পাব?' : 'Will I get support?', a: isBn ? 'অবশ্যই। সব প্ল্যানে ইমেইল সাপোর্ট, প্রো প্ল্যানে প্রায়োরিটি ও বিজনেসে ডেডিকেটেড সাপোর্ট।' : 'Absolutely. All plans include email support; Pro gets priority; Business gets dedicated support.' },
            ].map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="glass rounded-xl border-0 px-5">
                <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">{item.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </PublicLayout>
  );
}
