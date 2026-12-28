import { Link } from "react-router-dom";
import Reveal from "@/components/base/Reveal";

interface PostHeaderProps {
  title: string;
  category: string;
  dateDisplay: string;
  dateTime: string;
  readTime: string;
}

export default function PostHeader({ title, category, dateDisplay, dateTime, readTime }: PostHeaderProps) {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      <div className="absolute inset-0 blueprint-grid-dark opacity-60 pointer-events-none"></div>
      <div className="absolute -top-24 -right-24 w-72 h-72 border border-accent/20 rounded-full pointer-events-none"></div>
      <div className="absolute -bottom-32 -left-16 w-80 h-80 border border-white/5 rounded-full pointer-events-none"></div>

      <div className="relative w-full px-5 md:px-8 lg:px-12 py-12 md:py-16">
        <Reveal direction="up">
          <nav className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-white/45 mb-5">
            <Link to="/" className="cursor-pointer hover:text-accent whitespace-nowrap transition-colors">
              Home
            </Link>
            <i className="ri-arrow-right-s-line text-white/30"></i>
            <Link to="/blog" className="cursor-pointer hover:text-accent whitespace-nowrap transition-colors">
              Blog
            </Link>
            <i className="ri-arrow-right-s-line text-white/30"></i>
            <span className="text-white/80 whitespace-nowrap">Drains &amp; Sewer Lines</span>
          </nav>
        </Reveal>

        <Reveal direction="up" delay={100}>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl md:text-5xl leading-[1.08] tracking-tight max-w-4xl">
            {title}
          </h1>
        </Reveal>

        <Reveal direction="up" delay={200}>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.16em] text-white/55">
            <span className="inline-flex items-center gap-2 text-accent font-bold">
              <i className="ri-file-text-line"></i>
              {category}
            </span>
            <span className="inline-flex items-center gap-2">
              <i className="ri-calendar-line text-white/40"></i>
              <time dateTime={dateTime}>{dateDisplay}</time>
            </span>
            <span className="inline-flex items-center gap-2">
              <i className="ri-time-line text-white/40"></i>
              {readTime}
            </span>
            <span className="inline-flex items-center gap-2">
              <i className="ri-building-2-line text-white/40"></i>
              Jackowski Plumbing Infrastructure, LLC
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}