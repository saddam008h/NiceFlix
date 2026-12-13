import { Link, NavLink } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { BiSearch } from "@react-icons/all-files/bi/BiSearch";
import { useSelector } from "react-redux";
import Logo from "./Logo";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/movies", label: "Movies" },
  { to: "/shows", label: "TV Shows" },
];

// Pages that open with a full-bleed hero, where the bar starts transparent.
const HERO_PAGES = ["/", "/movies", "/shows"];
// Movie and show details pages open with a full-bleed backdrop too.
const isHeroPage = (path) =>
  HERO_PAGES.includes(path) || /^\/(movies|shows)\/\d+\/?$/.test(path);

const Navbar = () => {
  const searchBarRef = useRef();
  const searchInputRef = useRef();
  const wasInputOpen = useRef(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isInputOpen, setIsInputOpen] = useState(false);
  const [lastPage, setLastPage] = useState("/");
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParam, setSearchParam] = useSearchParams();

  const user = useSelector((state) => state.user.user);

  useEffect(() => {
    if (location && !location.pathname.includes("/search")) {
      setLastPage(location.pathname + location.search);
    }
    setIsClicked(false);
  }, [location]);

  // Keep the search box open when someone lands straight on a search URL.
  useEffect(() => {
    if (location.pathname === "/search" && searchParam.get("q")) {
      setIsInputOpen(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Searching
  const handleSearchParam = (e) => {
    const term = e.target.value;
    if (term) {
      navigate({
        pathname: "/search",
        search: `?q=${encodeURIComponent(term)}`,
      });
    }
    // Go back to previous page
    if (!term) {
      navigate(lastPage);
      setIsInputOpen(false);
    }
  };

  // When the search box closes, return to the page the person was on.
  useEffect(() => {
    if (wasInputOpen.current && !isInputOpen && location.pathname === "/search") {
      navigate(lastPage);
    }
    wasInputOpen.current = isInputOpen;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInputOpen]);

  useEffect(() => {
    if (isInputOpen && searchInputRef.current) searchInputRef.current.focus();
  }, [isInputOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      setScrolled(y > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const solid = scrolled || isClicked || !isHeroPage(location.pathname);

  const handleMenuClick = () => setIsClicked((open) => !open);

  const handleSearchButtonClick = () => {
    setIsInputOpen(true);
  };

  const handleClickOutside = (e) => {
    if (
      searchBarRef.current &&
      !searchBarRef.current.contains(e.target) &&
      e.target.id !== "searchButton" &&
      e.target.id !== "searchIcon" &&
      searchInputRef.current &&
      searchInputRef.current.value === ""
    ) {
      setIsInputOpen(false);
    }
  };

  // Handle search bar open & close
  useEffect(() => {
    document.addEventListener("click", handleClickOutside, true);
    return () => {
      document.removeEventListener("click", handleClickOutside, true);
    };
  }, []);

  const linkClass = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
      isActive
        ? "text-white after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand-gradient"
        : "text-slate-300 hover:text-white hover:bg-white/5"
    }`;

  return (
    <header
      id="navbar"
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "navbar-solid"
          : "bg-gradient-to-b from-black/70 via-black/30 to-transparent"
      }`}
    >
      <nav className="flex items-center gap-3 h-16 lg:h-[72px] px-4 md:px-10 lg:px-12">
        <Logo />

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-1 ml-8">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {/* Search */}
          {!isInputOpen ? (
            <button
              id="searchButton"
              aria-label="Search"
              onClick={handleSearchButtonClick}
              className="grid place-items-center h-10 w-10 rounded-full text-slate-200 hover:text-white hover:bg-white/10 transition"
            >
              <BiSearch className="text-xl pointer-events-none" />
            </button>
          ) : (
            <div
              id="searchIcon"
              ref={searchBarRef}
              className="fadeImage flex items-center gap-2 h-10 w-[52vw] sm:w-72 lg:w-80 rounded-full bg-ink-800/90 ring-1 ring-white/10 focus-within:ring-brand-400/70 px-3 backdrop-blur-md"
            >
              <BiSearch className="text-lg text-slate-400 shrink-0" />
              <input
                onChange={handleSearchParam}
                value={searchParam.get("q") ? searchParam.get("q") : ""}
                ref={searchInputRef}
                type="text"
                aria-label="Search movies, shows and people"
                placeholder="Search movies, shows, people"
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 outline-none focus-visible:outline-none"
              />
              {searchParam.get("q") && (
                <button
                  aria-label="Clear search"
                  onClick={() => setSearchParam("")}
                  className="text-slate-400 hover:text-white"
                >
                  <i className="bx bx-x text-2xl leading-none"></i>
                </button>
              )}
            </div>
          )}

          {/* Account */}
          <Link to="/account" aria-label={user ? "Your account" : "Sign in"}>
            {!user ? (
              <span className="btn-brand !px-4 !py-2">
                <i className="bx bx-user text-base leading-none"></i>
                <span className="hidden sm:inline">Sign in</span>
              </span>
            ) : (
              <span className="flex items-center gap-2 rounded-full pl-1 pr-1 sm:pr-3 py-1 bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition">
                <span className="grid place-items-center h-8 w-8 rounded-full bg-brand-gradient text-sm font-bold text-white">
                  {user.firstName?.charAt(0)?.toUpperCase()}
                </span>
                <span className="hidden sm:inline text-sm font-semibold text-white max-w-[8rem] truncate">
                  {user.firstName}
                </span>
              </span>
            )}
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={handleMenuClick}
            aria-label={isClicked ? "Close menu" : "Open menu"}
            aria-expanded={isClicked}
            className="lg:hidden grid place-items-center h-10 w-10 rounded-full text-slate-200 hover:text-white hover:bg-white/10 transition"
          >
            <i className={`bx ${isClicked ? "bx-x" : "bx-menu"} text-2xl leading-none`}></i>
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      {isClicked && (
        <div className="lg:hidden fadeImage border-t border-white/5 px-4 md:px-10 pb-4">
          <div className="flex flex-col gap-1 pt-3">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-base font-semibold transition ${
                    isActive
                      ? "bg-brand-500/15 text-white ring-1 ring-brand-400/30"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
export default Navbar;
