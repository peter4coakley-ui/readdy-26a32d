import { useRef, type ReactNode, type MouseEvent, type CSSProperties } from "react";
import { Link } from "react-router-dom";

interface BaseProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  style?: CSSProperties;
}

function useMagnet(strength: number) {
  const ref = useRef<HTMLElement | null>(null);

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0, 0)";
  };

  return { ref, onMove, onLeave };
}

interface LinkProps extends BaseProps {
  to: string;
}
export function MagneticLink({ to, children, className, strength = 0.25, style }: LinkProps) {
  const { ref, onMove, onLeave } = useMagnet(strength);
  return (
    <Link
      to={to}
      ref={ref as never}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transition: "transform 250ms cubic-bezier(0.22,1,0.36,1)", ...style }}
      className={className}
    >
      {children}
    </Link>
  );
}

interface AnchorProps extends BaseProps {
  href: string;
}
export function MagneticAnchor({ href, children, className, strength = 0.25, style }: AnchorProps) {
  const { ref, onMove, onLeave } = useMagnet(strength);
  return (
    <a
      href={href}
      ref={ref as never}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transition: "transform 250ms cubic-bezier(0.22,1,0.36,1)", ...style }}
      className={className}
    >
      {children}
    </a>
  );
}