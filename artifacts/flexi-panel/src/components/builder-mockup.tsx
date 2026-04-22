import { motion, useReducedMotion } from 'framer-motion';
import { Layers, Type, Image as ImageIcon, MousePointerClick, Star, BarChart3, Eye } from 'lucide-react';

export function BuilderMockup({ isBn }: { isBn: boolean }) {
  const reduce = useReducedMotion();

  const sidebarItems = isBn
    ? ['হেডিং', 'টেক্সট', 'বাটন', 'ছবি', 'ফর্ম']
    : ['Heading', 'Text', 'Button', 'Image', 'Form'];

  const sidebarIcons = [Type, Type, MousePointerClick, ImageIcon, Layers];

  return (
    <div className="relative">
      {/* Glow */}
      <div className="absolute inset-0 -m-12 bg-gradient-primary blur-[100px] opacity-25 rounded-full" />

      {/* Floating UI cards */}
      <motion.div
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-6 -left-6 z-20 hidden sm:block"
      >
        <div className="glass rounded-xl px-4 py-3 shadow-card flex items-center gap-2.5">
          <div className="grid place-items-center h-8 w-8 rounded-lg bg-gradient-primary">
            <Star className="h-4 w-4 text-primary-foreground" fill="currentColor" />
          </div>
          <div>
            <div className="text-xs text-muted-foreground">{isBn ? 'রেটিং' : 'Rating'}</div>
            <div className="text-sm font-bold">4.9 / 5.0</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={reduce ? undefined : { y: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute -bottom-8 -left-4 z-20 hidden md:block"
      >
        <div className="glass rounded-xl px-4 py-3 shadow-card flex items-center gap-2.5">
          <div className="grid place-items-center h-8 w-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500">
            <BarChart3 className="h-4 w-4 text-white" />
          </div>
          <div>
            <div className="text-xs text-muted-foreground">{isBn ? 'আজকের ভিজিটর' : "Today's visitors"}</div>
            <div className="text-sm font-bold">+1,284</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -top-4 -right-6 z-20 hidden sm:flex"
      >
        <div className="glass rounded-full pl-2 pr-4 py-1.5 shadow-card flex items-center gap-2">
          <span className="grid place-items-center h-6 w-6 rounded-full bg-emerald-500/20 text-emerald-400 text-xs">●</span>
          <span className="text-xs font-medium">{isBn ? 'লাইভ প্রিভিউ' : 'Live preview'}</span>
        </div>
      </motion.div>

      {/* Main browser frame */}
      <div className="relative glass rounded-2xl p-1.5 shadow-card">
        <div className="rounded-xl bg-background/80 overflow-hidden border border-border/50">
          {/* Top bar */}
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/50 bg-card/50">
            <div className="flex gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
              <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
            </div>
            <div className="ml-3 flex-1 max-w-xs h-6 rounded-md bg-secondary/60 flex items-center px-3 text-[10px] text-muted-foreground">
              flexipage.com/builder
            </div>
            <div className="hidden md:flex gap-1.5">
              <div className="h-6 px-2 rounded-md bg-secondary/60 grid place-items-center text-[10px] text-muted-foreground">
                <Eye className="h-3 w-3" />
              </div>
              <div className="h-6 px-3 rounded-md bg-gradient-primary grid place-items-center text-[10px] font-semibold text-primary-foreground">
                {isBn ? 'পাবলিশ' : 'Publish'}
              </div>
            </div>
          </div>

          {/* Layout grid */}
          <div className="grid grid-cols-12 min-h-[260px] sm:min-h-[320px]">
            {/* Left palette */}
            <div className="col-span-4 sm:col-span-3 border-r border-border/50 p-2 sm:p-3 space-y-1.5 bg-card/30">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2 px-1">{isBn ? 'এলিমেন্ট' : 'Elements'}</div>
              {sidebarItems.map((s, i) => {
                const Icon = sidebarIcons[i];
                return (
                  <motion.div
                    key={s}
                    animate={reduce ? undefined : { x: [0, i === 1 ? 8 : 0, 0] }}
                    transition={{ duration: 3, delay: i * 0.4, repeat: Infinity, repeatDelay: 4 }}
                    className="flex items-center gap-2 px-2 py-1.5 rounded-md bg-secondary/40 text-[11px] cursor-grab"
                  >
                    <Icon className="h-3 w-3 text-primary" />
                    {s}
                  </motion.div>
                );
              })}
            </div>

            {/* Canvas */}
            <div className="col-span-8 sm:col-span-6 p-3 sm:p-4 space-y-2 sm:space-y-2.5 relative">
              {/* Hero text block */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={reduce ? false : { opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="rounded-md p-3 ring-2 ring-primary/40 bg-primary/5"
              >
                <div className="h-2.5 w-3/4 rounded-full bg-gradient-primary mb-1.5" />
                <div className="h-1.5 w-1/2 rounded-full bg-foreground/15" />
              </motion.div>

              {/* Image block */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={reduce ? false : { opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="rounded-md aspect-[3/1] bg-gradient-to-br from-accent/30 via-primary/20 to-accent/30 flex items-center justify-center"
              >
                <ImageIcon className="h-5 w-5 text-foreground/30" />
              </motion.div>

              {/* Text + button row */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={reduce ? false : { opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="space-y-1.5"
              >
                <div className="h-1.5 w-full rounded-full bg-foreground/15" />
                <div className="h-1.5 w-5/6 rounded-full bg-foreground/15" />
                <div className="h-1.5 w-3/4 rounded-full bg-foreground/15" />
              </motion.div>

              {/* Animated incoming block */}
              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.8, y: -10 }}
                animate={reduce ? false : { opacity: [0, 1, 1, 0], scale: [0.8, 1, 1, 0.95], y: [-10, 0, 0, 5] }}
                transition={{ duration: 4, delay: 1, repeat: Infinity, repeatDelay: 2, times: [0, 0.2, 0.8, 1] }}
                className="rounded-md p-2 bg-gradient-primary text-primary-foreground text-[10px] font-semibold inline-flex items-center gap-1.5 shadow-glow"
              >
                <MousePointerClick className="h-3 w-3" /> {isBn ? 'কিনুন এখনই' : 'Buy Now'}
              </motion.div>

              {/* Cursor */}
              <motion.div
                animate={
                  reduce
                    ? undefined
                    : {
                        x: [200, 80, 80, 200],
                        y: [180, 120, 240, 180],
                      }
                }
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute pointer-events-none z-30 hidden sm:block"
                style={{ top: 0, left: 0 }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M2 2L18 8L9 11L8 18L2 2Z" fill="hsl(var(--primary))" stroke="white" strokeWidth="1.2" />
                </svg>
                <span className="absolute top-5 left-5 text-[9px] font-semibold bg-gradient-primary text-primary-foreground px-1.5 py-0.5 rounded shadow-glow whitespace-nowrap">
                  {isBn ? 'আপনি' : 'You'}
                </span>
              </motion.div>
            </div>

            {/* Right properties */}
            <div className="hidden sm:block col-span-3 border-l border-border/50 p-3 space-y-2 bg-card/30">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold px-1">{isBn ? 'স্টাইল' : 'Style'}</div>
              <div className="space-y-1.5">
                <div className="text-[9px] text-muted-foreground">Color</div>
                <div className="grid grid-cols-5 gap-1">
                  {['bg-primary', 'bg-accent', 'bg-emerald-500', 'bg-blue-500', 'bg-pink-500'].map((c, i) => (
                    <div key={c} className={`h-4 w-4 rounded ${c} ${i === 0 ? 'ring-2 ring-foreground' : ''}`} />
                  ))}
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="text-[9px] text-muted-foreground">Padding</div>
                <div className="h-1.5 rounded-full bg-secondary relative">
                  <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-primary rounded-full" />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="text-[9px] text-muted-foreground">Radius</div>
                <div className="h-1.5 rounded-full bg-secondary relative">
                  <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-primary rounded-full" />
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-border/50">
                <div className="rounded-md bg-gradient-primary text-center py-1.5 text-[10px] font-semibold text-primary-foreground shadow-glow">
                  {isBn ? 'সংরক্ষণ' : 'Save'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ThemeMockup({ kind, label }: { kind: 'ecommerce' | 'course' | 'service' | 'event' | 'restaurant' | 'app' | 'portfolio' | 'agency'; label: string }) {
  const palettes: Record<string, { from: string; to: string; accent: string }> = {
    ecommerce: { from: 'from-orange-500/30', to: 'to-pink-500/30', accent: 'bg-orange-500' },
    course: { from: 'from-blue-500/30', to: 'to-cyan-500/30', accent: 'bg-blue-500' },
    service: { from: 'from-emerald-500/30', to: 'to-teal-500/30', accent: 'bg-emerald-500' },
    event: { from: 'from-violet-500/30', to: 'to-purple-500/30', accent: 'bg-violet-500' },
    restaurant: { from: 'from-rose-500/30', to: 'to-red-500/30', accent: 'bg-rose-500' },
    app: { from: 'from-indigo-500/30', to: 'to-blue-500/30', accent: 'bg-indigo-500' },
    portfolio: { from: 'from-amber-500/30', to: 'to-orange-500/30', accent: 'bg-amber-500' },
    agency: { from: 'from-fuchsia-500/30', to: 'to-pink-500/30', accent: 'bg-fuchsia-500' },
  };
  const p = palettes[kind] || palettes.ecommerce;

  return (
    <div className="rounded-xl bg-background/90 overflow-hidden border border-border/60 h-full">
      {/* mini browser top */}
      <div className="flex items-center gap-1 px-2.5 py-1.5 border-b border-border/50 bg-card/50">
        <div className="h-1.5 w-1.5 rounded-full bg-red-500/60" />
        <div className="h-1.5 w-1.5 rounded-full bg-yellow-500/60" />
        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500/60" />
      </div>
      {/* fake nav */}
      <div className="px-3 py-2 flex items-center justify-between border-b border-border/30">
        <div className={`h-2 w-10 rounded-full ${p.accent}`} />
        <div className="flex gap-1.5">
          <div className="h-1.5 w-5 rounded-full bg-foreground/20" />
          <div className="h-1.5 w-5 rounded-full bg-foreground/20" />
          <div className="h-1.5 w-5 rounded-full bg-foreground/20" />
        </div>
      </div>
      {/* hero */}
      <div className={`px-3 py-3 bg-gradient-to-br ${p.from} ${p.to}`}>
        <div className="h-2 w-3/4 rounded-full bg-foreground/30 mb-1.5" />
        <div className="h-1.5 w-1/2 rounded-full bg-foreground/15 mb-2.5" />
        <div className={`inline-block h-3 px-3 rounded-full ${p.accent}`} />
      </div>
      {/* content grid */}
      <div className="p-3 grid grid-cols-3 gap-1.5">
        {[1, 2, 3].map((i) => (
          <div key={i} className="aspect-square rounded bg-card/80 border border-border/40 p-1.5 flex flex-col gap-1">
            <div className="flex-1 rounded bg-foreground/10" />
            <div className="h-1 w-full rounded-full bg-foreground/15" />
            <div className={`h-1 w-2/3 rounded-full ${p.accent} opacity-70`} />
          </div>
        ))}
      </div>
      {/* footer label */}
      <div className="px-3 pb-2 text-[9px] uppercase tracking-wider text-muted-foreground font-semibold">{label}</div>
    </div>
  );
}
