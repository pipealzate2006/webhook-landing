import "./Badge.css";

interface BadgeProps {
  text: string;
  variant?: "success" | "info";
}

export function Badge({ text, variant = "success" }: BadgeProps) {
  return <span className={`badge badge--${variant}`}>{text}</span>;
}
