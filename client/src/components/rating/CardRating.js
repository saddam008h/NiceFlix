import { FaStar } from "@react-icons/all-files/fa/FaStar";

// Compact score badge shown on top of a poster.
const CardRating = ({ item }) => {
  if (!item || !(item.vote_average > 0)) return null;
  return (
    <span
      className="inline-flex items-center gap-1 rounded-md bg-black/65 px-1.5 py-0.5 text-[11px] font-bold text-amber-300 ring-1 ring-white/10 backdrop-blur-sm"
      aria-label={`Rated ${item.vote_average.toFixed(1)} out of 10`}
    >
      <FaStar className="text-[10px]" />
      {item.vote_average.toFixed(1)}
    </span>
  );
};
export default CardRating;
