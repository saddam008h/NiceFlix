import { FaChevronLeft } from "@react-icons/all-files/fa/FaChevronLeft";
import { useNavigate } from "react-router-dom";

const BackNavigation = () => {
  const navigate = useNavigate();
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