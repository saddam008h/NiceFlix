import { FaChevronLeft } from "@react-icons/all-files/fa/FaChevronLeft";
import { useNavigate } from "react-router-dom";

// overlay: float a small "Go back" pill over a full-bleed hero instead of a bar,
// so the backdrop runs all the way up behind the navbar.
const BackNavigation = ({ overlay = false }) => {
  const navigate = useNavigate();

  if (overlay) {
    return (
      <div className="relative z-20 h-0 xl:hidden">
        <button
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="absolute left-4 md:left-10 top-[76px] lg:top-[84px] flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 text-sm font-medium text-slate-100 ring-1 ring-white/15 backdrop-blur-md hover:bg-black/60 transition"
        >
          <FaChevronLeft className="text-xs" />
          <span>Back</span>
        </button>
      </div>
    );
  }

  return (
      <div className="xl:hidden w-full mt-16 flex items-center gap-1 px-2 md:px-8 lg:px-10 py-1 border-b border-white/5 bg-nav/60 text-sm font-medium text-slate-300">
        <button
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="btn btn-circle btn-ghost btn-sm">
            <FaChevronLeft className="text-base"/>
        </button>
        <span>Go back</span>
      </div>
  )
}
export default BackNavigation
