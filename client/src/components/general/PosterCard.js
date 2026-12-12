import { Link } from "react-router-dom";
import { FaEllipsisH } from "@react-icons/all-files/fa/FaEllipsisH";
import LoadingCard from "../../assets/LoadingCard.svg";
import LazyImage from "../../loaders/LazyImage";
import CardRating from "../rating/CardRating";

// One poster tile used by every carousel and grid, so they all look the same.
const PosterCard = ({ to, src, title, subtitle, item, onMore, className = "" }) => {
  return (
    <div className={`group relative flex flex-col ${className}`}>
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-card ring-1 ring-white/5 shadow-card transition duration-300 ease-out group-hover:-translate-y-1 group-hover:ring-brand-400/60 group-hover:shadow-glow">
        <Link to={to} aria-label={title} className="media-fill poster-zoom block h-full w-full">
          <LazyImage src={src} placeholder={LoadingCard} type="card" />
        </Link>

        {/* Hover shade */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {item && (
          <div className="pointer-events-none absolute left-2 top-2">
            <CardRating item={item} />
          </div>
        )}

        {onMore && (
          <button
            type="button"
            aria-label={`More options for ${title}`}
            onClick={onMore}
            className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white ring-1 ring-white/15 backdrop-blur-sm transition hover:bg-brand-500 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100"
          >
            <FaEllipsisH className="text-xs" />
          </button>
        )}
      </div>

      <Link to={to} className="mt-2.5 px-0.5" tabIndex={-1}>
        <h3 className="truncate text-xs sm:text-sm font-semibold text-slate-200 transition-colors group-hover:text-white">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-0.5 truncate text-[11px] sm:text-xs text-slate-500">{subtitle}</p>
        )}
      </Link>
    </div>
  );
};

export default PosterCard;
