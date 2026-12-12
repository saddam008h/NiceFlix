import UserTabs from "./UserTabs";
import { removeUser } from "../../redux/userSlice";
import { useDispatch } from "react-redux";
import userHero from "../../assets/userHero.svg";

const UserProfile = ({ heading, token }) => {
  const dispatch = useDispatch();

  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 md:px-10 lg:px-12 pt-28 lg:pt-32 pb-10 md:pb-12">
        {/* Background art */}
        <div className="absolute inset-0 -z-10">
          <img src={userHero} alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
          <div className="absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" />
        </div>

        <div className="fadeHeroText flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
          <span className="grid h-16 w-16 md:h-20 md:w-20 shrink-0 place-items-center rounded-2xl bg-brand-gradient text-2xl md:text-3xl font-extrabold text-white shadow-glow">
            {heading ? heading.charAt(0).toUpperCase() : "N"}
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-300">My account</p>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white">
              Hi, {heading}
            </h1>
            <p className="mt-1 text-slate-400">
              Your watchlist, favorite people and saved shows, all in one place.
            </p>
          </div>
          <button
            className="btn-glass max-w-fit"
            onClick={() => dispatch(removeUser())}
          >
            <i className="bx bx-log-out text-lg"></i>
            Log out
          </button>
        </div>
      </section>

      {/* UserTabs */}
      <UserTabs token={token} />
    </div>
  );
};
export default UserProfile;
