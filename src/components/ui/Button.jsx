import { Link } from "react-router-dom";

export default function Button({
  to,
  children,
  variant = "dark",
  className = "",
  ...props
}) {
  const variants = {
    dark: "bg-charcoal text-white hover:bg-accent",
    light: "bg-white text-charcoal hover:bg-accent hover:text-white",
    outline:
      "border border-charcoal text-charcoal hover:bg-charcoal hover:text-white",
  };
  const styles = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold ${variants[variant] ?? variants.dark} ${className}`;
  return to ? (
    <Link to={to} className={styles}>
      {children}
    </Link>
  ) : (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}
