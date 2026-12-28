import type { ReactNode, CSSProperties } from "react";
import { useInView } from "@/hooks/useInView";

type Direction = "up" | "down" | "left" | "right" | "fade" | "scale";

interface RevealProps {
  children: ReactNode;
  as?: "div" | "section" | "span" | "li";
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  style?: CSSProperties;
}

const transformMap: Record<Direction, string> = {
  up: "translate3d(0, 32px, 0)",
  down: "translate3d(0, -32px, 0)",
  left: "translate3d(32px, 0, 0)",
  right: "translate3d(-32px, 0, 0)",
  fade: "translate3d(0, 0, 0)",
  scale: "scale(0.96)",
};

export default function Reveal({
  children,
  as: Tag = "div",
  direction = "up",
  delay = 0,
  duration = 700,
  className,
  style,
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ once: true });

  const merged: CSSProperties = {
    opacity: inView ? 1 : 0,
    transform: inView ? "translate3d(0,0,0) scale(1)" : transformMap[direction],
    transition: `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
    willChange: "opacity, transform",
    ...style,
  };

  return (
    <Tag ref={ref as never} className={className} style={merged}>
      {children}
    </Tag>
  );
}