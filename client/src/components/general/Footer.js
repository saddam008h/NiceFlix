import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-16 border-t border-white/5 bg-gradient-to-b from-transparent to-ink-900/80">
      {/* Accent line */}
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-brand-500/60 to-transparent" />

      <div className="px-4 md:px-10 lg:px-12 py-10 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Discover trending movies and TV shows, watch trailers, explore cast
              and crew, and keep track of what you want to watch next.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Browse
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/" className="text-slate-300 hover:text-white transition">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/movies" className="text-slate-300 hover:text-white transition">
                    Movies
                  </Link>
                </li>
                <li>
                  <Link to="/shows" className="text-slate-300 hover:text-white transition">
                    TV Shows
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Discover
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/movies/category/trending" className="text-slate-300 hover:text-white transition">
                    Trending
                  </Link>
                </li>
                <li>
                  <Link to="/movies/category/top-rated" className="text-slate-300 hover:text-white transition">
                    Top rated
                  </Link>
                </li>
                <li>
                  <Link to="/account" className="text-slate-300 hover:text-white transition">
                    My account
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col-reverse gap-4 border-t border-white/5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-slate-500 space-y-1">
            <p>© {year} NextWatch. All rights reserved.</p>
            <p>
              Movie and TV data from{" "}
              <a
                href="https://www.themoviedb.org/"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-white underline-offset-2 hover:underline"
              >
                TMDB
              </a>
              . This product uses the TMDB API but is not endorsed or certified by TMDB.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/saddam008h/NiceFlix"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid place-items-center h-9 w-9 rounded-full bg-white/5 ring-1 ring-white/10 text-slate-300 hover:text-white hover:bg-brand-500/20 hover:ring-brand-400/40 transition"
            >
              <i className="bx bxl-github text-xl"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/saddam-hussain-3719b2248"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid place-items-center h-9 w-9 rounded-full bg-white/5 ring-1 ring-white/10 text-slate-300 hover:text-white hover:bg-brand-500/20 hover:ring-brand-400/40 transition"
            >
              <i className="bx bxl-linkedin text-xl"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
