import { useEffect, useState } from "react";
import { FaTimes } from "@react-icons/all-files/fa/FaTimes";
import { FaRegPlayCircle } from "@react-icons/all-files/fa/FaRegPlayCircle";
import { FaInfoCircle } from "@react-icons/all-files/fa/FaInfoCircle";
import { useSelector } from "react-redux";
import LoadingHero from "../../assets/LoadingHero.svg";
import EmptyHero from "../../assets/EmptyHero.svg";
import { Link } from "react-router-dom";
import LazyImage from "../../loaders/LazyImage";
import ReactPlayer from "react-player/youtube";
import HeroRating from "../rating/HeroRating";

const Hero = ({ data, error }) => {
  const backdrop = useSelector((state) => state.layout.backdrop);
  const [certification, setCertification] = useState("");
  const [youtubeVideo, setYoutubeVideo] = useState(null);
  const [playTrailer, setPlayTrailer] = useState(false);

  useEffect(() => {
    if (data && data.release_dates) {
      const releases = data.release_dates.results.find(
        (release) => release.iso_3166_1 === "US"
      );
      if (!releases) return setCertification("");
      const item = releases.release_dates.find(
        (date) => date.certification !== ""
      );
      if (item) return setCertification(item.certification);
      // shows
    } else if (data && data.content_ratings) {
      const releases = data.content_ratings.results.find(
        (release) => release.iso_3166_1 === "US"
      );
      if (!releases) return setCertification("");
      return setCertification(releases.rating);
    }
  }, [data]);

  useEffect(() => {
    if (data && data.videos) {
      let videos = data.videos.results;
      if (!videos.length) return setYoutubeVideo(null);
      videos = videos.find((video) => video.type === "Trailer");
      if (videos)
        return setYoutubeVideo(`https://youtube.com/watch?v=${videos.key}`);
      if (!videos) return setYoutubeVideo(null);
    }
  }, [data]);


  // Close the trailer when the page switches to another title.
  useEffect(() => {
    setPlayTrailer(false);
  }, [data?.id]);

  const handleTrailer = () => {
    setPlayTrailer(true);
  };

  const title =
    data?.title || data?.name || data?.original_title || data?.original_name;
  const detailsLink =
    data && data.mediaType
      ? data.mediaType === "movie"
        ? `/movies/${data.id}`
        : `/shows/${data.id}`
      : null;
  const year = (data?.release_date || data?.first_air_date || "").substring(0, 4);
  const genres = data?.genres?.slice(0, 3) || [];
  const overview =
    data && data.overview && data.overview.length > 320
      ? `${data.overview.substring(0, 320)}...`
      : data?.overview;

  return (
    <>
      {data && playTrailer && (
        // Trailer view
        <section className="w-full bg-background pt-20 lg:pt-24 px-4 md:px-10 lg:px-12 pb-6">
          <div className="relative mx-auto w-full max-w-6xl aspect-video overflow-hidden rounded-2xl bg-black ring-1 ring-white/10 shadow-card">
            <ReactPlayer
              className="react-player"
              url={youtubeVideo}
              playing={playTrailer}
              controls={true}
              width="100%"
              height="100%"
              pip={true}
              onEnded={() => setPlayTrailer(false)}
            />
          </div>
          <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between gap-4">
            <h2 className="truncate text-base md:text-xl font-bold text-white">
              {title} <span className="font-medium text-slate-400">· Trailer</span>
            </h2>
            <button
              aria-label="Close trailer"
              onClick={() => setPlayTrailer(false)}
              className="btn-glass shrink-0"
            >
              <FaTimes /> Close
            </button>
          </div>
        </section>
      )}

      {data && !playTrailer && (
        <section className="relative w-full overflow-hidden bg-background">
          {/* Backdrop */}
          <div className="relative w-full h-[64vh] min-h-[440px] sm:h-[70vh] lg:h-[86vh] lg:min-h-[560px] max-h-[920px]">
            <div className="media-fill absolute inset-0">
              <LazyImage
                src={
                  data && data.backdrop_path
                    ? backdrop + data.backdrop_path
                    : EmptyHero
                }
                placeholder={LoadingHero}
                type="hero"
              />
            </div>
            {/* Readability overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent lg:via-background/50" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-black/30" />
            <div className="pointer-events-none absolute top-1/3 -left-24 h-72 w-72 rounded-full bg-brand-500/15 blur-3xl" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
          </div>

          {/* Copy */}
          <div className="absolute inset-x-0 bottom-0 px-4 md:px-10 lg:px-12 pb-8 md:pb-12 lg:pb-20">
            <div className="max-w-2xl flex flex-col gap-3 md:gap-4">
              {(data.mediaType || genres.length > 0) && (
                <div className="fadeHeroText flex flex-wrap items-center gap-2">
                  {data.mediaType && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-500/20 px-3 py-1 text-xs font-semibold text-brand-100 ring-1 ring-brand-400/40 backdrop-blur">
                      <span className="h-1.5 w-1.5 rounded-full bg-aqua-400" />
                      Trending {data.mediaType === "movie" ? "movie" : "series"}
                    </span>
                  )}
                  {genres.map((g) => (
                    <span key={g.id} className="text-xs font-medium text-slate-300">
                      {g.name}
                    </span>
                  )).reduce((acc, el, i) => (i === 0 ? [el] : [...acc, <span key={`dot-${i}`} className="text-slate-600">•</span>, el]), [])}
                </div>
              )}

              {/* Heading */}
              <h1 className="fadeHeroText text-3xl sm:text-4xl md:text-5xl 2xl:text-6xl font-extrabold leading-[1.05] tracking-tight text-white drop-shadow-sm">
                {detailsLink ? (
                  <Link to={detailsLink} className="hover:text-brand-100 transition-colors">
                    {title}
                  </Link>
                ) : (
                  title
                )}
              </h1>

              {/* Rating & meta */}
              <div className="fadeHeroText flex flex-wrap items-center gap-x-4 gap-y-2 text-sm 2xl:text-base text-slate-300">
                <HeroRating data={data} />
                {data?.vote_count > 0 && (
                  <span className="text-slate-400">{data.vote_count.toLocaleString()} reviews</span>
                )}
                {year && <span>{year}</span>}
                {data && data.number_of_seasons && (
                  <span>
                    {data.number_of_seasons} season{data.number_of_seasons > 1 ? "s" : ""}
                  </span>
                )}
                {data && data.runtime ? (
                  <span>
                    {Math.floor(data.runtime / 60)}h {data.runtime % 60}m
                  </span>
                ) : null}
                {data && certification && (
                  <span className="rounded-md border border-white/25 px-1.5 py-0.5 text-xs font-semibold text-slate-200">
                    {certification}
                  </span>
                )}
              </div>

              {/* Description */}
              {overview && (
                <p className="fadeHeroText hero-overview text-sm md:text-base xl:text-lg leading-relaxed text-slate-300 max-w-xl">
                  {overview}
                </p>
              )}

              {/* Actions */}
              {(youtubeVideo || detailsLink) && (
                <div className="fadeHeroText mt-1 flex flex-wrap items-center gap-3">
                  {youtubeVideo && (
                    <button
                      aria-label="Play trailer"
                      onClick={handleTrailer}
                      className="btn-brand"
                    >
                      <FaRegPlayCircle className="text-lg" />
                      Watch trailer
                    </button>
                  )}
                  {detailsLink && (
                    <Link to={detailsLink} className="btn-glass">
                      <FaInfoCircle />
                      More info
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
export default Hero;
