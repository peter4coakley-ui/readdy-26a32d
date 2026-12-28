import { Link } from "react-router-dom";

interface PostCardProps {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  dateDisplay: string;
  dateTime: string;
  readTime: string;
}

export default function PostCard({
  slug,
  title,
  excerpt,
  category,
  dateDisplay,
  dateTime,
  readTime,
}: PostCardProps) {
  return (
    <article className="group relative border-b border-line pt-6 pb-8">
      <span className="absolute left-0 bottom-0 w-full h-[3px] bg-brand scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500"></span>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.18em] mb-4">
        <span className="inline-flex items-center gap-1.5 text-brand font-bold">
          <i className="ri-file-text-line"></i>
          {category}
        </span>
        <span className="inline-flex items-center gap-1.5 text-muted">
          <i className="ri-calendar-line"></i>
          <time dateTime={dateTime}>{dateDisplay}</time>
        </span>
        <span className="inline-flex items-center gap-1.5 text-muted">
          <i className="ri-time-line"></i>
          {readTime}
        </span>
      </div>

      <h2 className="font-display font-extrabold text-xl md:text-3xl leading-[1.15] tracking-tight text-ink">
        <Link
          to={`/blog/${slug}`}
          className="cursor-pointer hover:text-brand transition-colors duration-300"
        >
          {title}
        </Link>
      </h2>

      <p className="mt-3 text-[15px] text-body leading-relaxed max-w-[62ch]">{excerpt}</p>

      <Link
        to={`/blog/${slug}`}
        className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-bold text-ink hover:text-brand cursor-pointer whitespace-nowrap transition-colors"
      >
        Read the post
        <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
      </Link>
    </article>
  );
}