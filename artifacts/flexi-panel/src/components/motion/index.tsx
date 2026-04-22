import { ReactNode, useEffect, useRef, useState, CSSProperties, MouseEvent } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform, useReducedMotion, useScroll, AnimatePresence, Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export const staggerContainerVariant: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

type FadeInUpTag = 'div' | 'section' | 'span' | 'h1' | 'h2' | 'h3' | 'p';

export function FadeInUp({ children, className, delay = 0, as = 'div', once = true }: { children: ReactNode; className?: string; delay?: number; as?: FadeInUpTag; once?: boolean }) {
  const reduce = useReducedMotion();
  const components: Record<FadeInUpTag, typeof motion.div> = {
    div: motion.div,
    section: motion.section,
    span: motion.span as unknown as typeof motion.div,
    h1: motion.h1 as unknown as typeof motion.div,
    h2: motion.h2 as unknown as typeof motion.div,
    h3: motion.h3 as unknown as typeof motion.div,
    p: motion.p as unknown as typeof motion.div,
  };
  const Comp = components[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : 'hidden'}
      whileInView={reduce ? undefined : 'show'}
      viewport={{ once, amount: 0.2 }}
      variants={fadeUpVariant}
      transition={{ delay }}
    >
      {children}
    </Comp>
  );
}

export function StaggerContainer({ children, className, amount = 0.15 }: { children: ReactNode; className?: string; amount?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : 'hidden'}
      whileInView={reduce ? undefined : 'show'}
      viewport={{ once: true, amount }}
      variants={staggerContainerVariant}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={fadeUpVariant}>
      {children}
    </motion.div>
  );
}

export function ParallaxBlob({ className, color = 'primary', size = 380, intensity = 18 }: { className?: string; color?: 'primary' | 'accent'; size?: number; intensity?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 50, damping: 20 });
  const sy = useSpring(y, { stiffness: 50, damping: 20 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: globalThis.MouseEvent) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      x.set(((e.clientX - w / 2) / w) * intensity);
      y.set(((e.clientY - h / 2) / h) * intensity);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [x, y, intensity, reduce]);

  const bg = color === 'primary' ? 'bg-primary/25' : 'bg-accent/25';

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy, width: size, height: size }}
      className={cn('pointer-events-none absolute rounded-full blur-[120px]', bg, className)}
    />
  );
}

export function CountUp({ to, suffix = '', duration = 1.8, decimals = 0 }: { to: number; suffix?: string; duration?: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(0);
  const reduce = useReducedMotion();
  const factor = Math.pow(10, decimals);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(to * eased * factor) / factor);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduce, factor]);

  const display = decimals > 0 ? val.toFixed(decimals) : val.toLocaleString();
  return (
    <span ref={ref}>
      {display}{suffix}
    </span>
  );
}

export function Marquee({ children, direction = 'left', speed = 40, pauseOnHover = true, className }: { children: ReactNode; direction?: 'left' | 'right'; speed?: number; pauseOnHover?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={cn('group relative overflow-hidden', className)}>
      <div
        className={cn('flex w-max gap-12', pauseOnHover && 'group-hover:[animation-play-state:paused]')}
        style={
          reduce
            ? undefined
            : ({
                animation: `marquee-${direction} ${speed}s linear infinite`,
              } as CSSProperties)
        }
      >
        <div className="flex shrink-0 gap-12 items-center">{children}</div>
        <div className="flex shrink-0 gap-12 items-center" aria-hidden>{children}</div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}

export function BiMarquee({ children, speed = 45, gap = 'gap-3', className }: { children: ReactNode; speed?: number; gap?: string; className?: string }) {
  return (
    <div className={cn('flex flex-col', gap, className)}>
      <Marquee direction="left" speed={speed}>{children}</Marquee>
      <Marquee direction="right" speed={speed * 1.15}>{children}</Marquee>
    </div>
  );
}

export function TiltCard({ children, className, max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 18 });
  const sry = useSpring(ry, { stiffness: 200, damping: 18 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * max);
    rx.set(-py * max);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
}

export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -200, y: -200, opacity: 0 });
  const reduce = useReducedMotion();

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top, opacity: 1 });
  };
  const onLeave = () => setPos((p) => ({ ...p, opacity: 0 }));

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn('group relative overflow-hidden', className)}
    >
      <div
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, hsl(var(--primary) / 0.18), transparent 50%)`,
        }}
      />
      {children}
    </div>
  );
}

export function TypeRotate({ words, className, interval = 2400 }: { words: string[]; className?: string; interval?: number }) {
  const [idx, setIdx] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval, reduce]);

  if (reduce) {
    return <span className={cn('inline-block text-gradient align-baseline', className)}>{words[0]}</span>;
  }

  return (
    <span className={cn('inline-block relative align-baseline', className)}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[idx]}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block text-gradient"
        >
          {words[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export { motion, useScroll, useTransform, useReducedMotion, useInView, AnimatePresence };
