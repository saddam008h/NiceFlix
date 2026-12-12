import { Link } from "react-router-dom";

// Brand mark: a rounded play tile in the violet to cyan gradient, plus the wordmark.
const Logo = ({ className = "", size = "md" }) => {
  const tile = size === "lg" ? "h-10 w-10 rounded-xl" : "h-8 w-8 rounded-lg";
  const text = size === "lg" ? "text-2xl" : "text-xl";
  return (
    <Link
      to="/"
      aria-label="NextWatch home"
      className={`group inline-flex items-center gap-2.5 shrink-0 ${className}`}
    >
      <span
        className={`${tile} grid place-items-center bg-brand-gradient shadow-glow transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105`}
      >
        <svg viewBox="0 0 24 24" className="h-1/2 w-1/2 translate-x-[1px]" aria-hidden="true">
          <path
            d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z"
            fill="#fff"
          />
        </svg>
      </span>
      <span className={`${text} font-extrabold tracking-tight text-white`}>
        Next<span className="text-gradient">Watch</span>
      </span>
    </Link>
  );
};

export default Logo;
