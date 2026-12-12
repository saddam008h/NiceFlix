import { FaStar } from "@react-icons/all-files/fa/FaStar";

// Score out of 10 with five stars, filled in proportion to the score.
const HeroRating = ({ data }) => {
  const score = data?.vote_average > 0 ? data.vote_average : 0;
  const percent = Math.min(100, Math.max(0, (score / 10) * 100));

  return (
    <div
      className="flex items-center gap-2"
      aria-label={score ? `Rated ${score.toFixed(1)} out of 10` : "Not rated yet"}
    >
      <div className="relative flex text-sm 2xl:text-base" aria-hidden="true">
        <div className="flex gap-0.5 text-white/20">
          {[0, 1, 2, 3, 4].map((i) => (
            <FaStar key={i} />
          ))}
        </div>
        <div
          className="absolute inset-y-0 left-0 flex gap-0.5 overflow-hidden text-amber-400"
          style={{ width: `${percent}%` }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <FaStar key={i} className="shrink-0" />
          ))}
        </div>
      </div>
      <span className="font-bold text-white">{score ? score.toFixed(1) : "NR"}</span>
    </div>
  );
};
export default HeroRating;
