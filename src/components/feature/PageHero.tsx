import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";

interface PageHeroProps {
  title: string;
  crumb: string;
  intro?: string;
}

export default function PageHero({ title, crumb, intro }: PageHeroProps) {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      <div className="absolute inset-0 blueprint-grid-dark opacity-60 pointer-events-none"></div>
      <div className="absolute -top-24 -right-24 w-72 h-72 border border-accent/20 rounded-full pointer-events-none"></div>
      <div className="absolute -bottom-32 -left-16 w-80 h-80 border border-white/5 rounded-full pointer-events-none"></div>

      <div className="relative w-full px-5 md:px-8 lg:px-12 py-12 md:py-20">
        <Reveal direction="up">
          <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-white/45 mb-5">
            <Link to="/" className="cursor-pointer hover:text-accent whitespace-nowrap transition-colors">
              Home
            </Link>
            <i className="ri-arrow-right-s-line text-white/30"></i>
            <span className="text-white whitespace-nowrap">{crumb}</span>
          </nav>
        </Reveal>
        <Reveal direction="up" delay={100}>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-6xl leading-[1.05] tracking-tight max-w-4xl">
            {title}
          </h1>
        </Reveal>
        {intro && (
          <Reveal direction="up" delay={200}>
            <p className="mt-5 text-white/65 text-base md:text-lg leading-relaxed max-w-[52ch]">{intro}</p>
          </Reveal>
        )}
        <Reveal direction="up" delay={280}>
          <div className="mt-7 h-[3px] w-16 bg-brand"></div>
        </Reveal>
      </div>
    </section>
  );
}