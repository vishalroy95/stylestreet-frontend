import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  linkText,
  to = "/products",
  centered = false,
}) {
  return (
    <div
      className={`flex items-end justify-between gap-6 ${centered ? "mx-auto max-w-2xl text-center" : ""}`}
    >
      <div className={centered ? "w-full" : ""}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="page-title">{title}</h2>
        {description && (
          <p className="mt-4 text-sm leading-6 text-black/55 sm:text-base">
            {description}
          </p>
        )}
      </div>
      {linkText && !centered && (
        <Link
          to={to}
          className="hidden shrink-0 items-center gap-2 text-sm font-semibold hover:text-accent sm:flex"
        >
          {linkText}
          <ArrowRight size={17} />
        </Link>
      )}
    </div>
  );
}
