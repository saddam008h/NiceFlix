import { Link } from "react-router-dom";

import { FaChevronLeft } from "@react-icons/all-files/fa/FaChevronLeft";
import { FaChevronRight } from "@react-icons/all-files/fa/FaChevronRight";

import { useEffect, useRef, useState } from "react";
import EmptyCard from "../../assets/EmptyCard.svg";
import { useSelector, useDispatch } from "react-redux";
import CardActions from "../general/CardActions";
import { setCardAction } from "../../redux/layoutSlice";
import { setUserInfo } from "../../redux/userSlice";
import PosterCard from "../general/PosterCard";

const Carousel = ({ data, heading, explore, mediaType }) => {
  const [dynamicWidth, setDynamicWidth] = useState(null);
  const itemsContainerRef = useRef();
  const carouselContainerRef = useRef();
  const rightButtonRef = useRef();
  const leftButtonRef = useRef();
  const poster = useSelector((state) => state.layout.poster);
  const cardAction = useSelector((state) => state.layout.cardAction);
  const dispatch = useDispatch();
  // Only the row whose card was tapped shows the actions sheet, so rows don't stack copies of it.
  const [ownsAction, setOwnsAction] = useState(false);

  useEffect(() => {
    if (!cardAction) setOwnsAction(false);
  }, [cardAction]);

  useEffect(() => {
    // setDynamicWidth on first mount
    setDynamicWidth(itemsContainerRef.current.offsetWidth);

    const setSizer = () => {
      setDynamicWidth(itemsContainerRef.current.offsetWidth);
    };
    window.addEventListener("resize", setSizer);

    // cleanup function
    return () => window.removeEventListener("resize", setSizer);
  }, [dynamicWidth]);

  // handle scroll
  const handleSlider = (direction) => {
    if (direction === "left") {
      itemsContainerRef.current.scrollBy(-dynamicWidth - 15, 0);
    }
    if (direction === "right") {
      itemsContainerRef.current.scrollBy(dynamicWidth - 15, 0);
    }
  };

  const handleScroll = (e) => {
    // last child visibility check
    if (
      carouselContainerRef.current.lastElementChild.getBoundingClientRect()
        .right < window.innerWidth
    ) {
      rightButtonRef.current.style.display = "none";
    }
    if (
      carouselContainerRef.current.lastElementChild.getBoundingClientRect()
        .right > window.innerWidth
    ) {
      rightButtonRef.current.style.display = "block";
    }

    // first child visibility check
    if (
      carouselContainerRef.current.firstElementChild.getBoundingClientRect()
        .left > 0
    ) {
      leftButtonRef.current.style.display = "none";
    }
    if (
      carouselContainerRef.current.firstElementChild.getBoundingClientRect()
        .left < 0
    ) {
      leftButtonRef.current.style.display = "block";
    }
  };

  const linkFor = (item) =>
    item.media_type === "movie" || mediaType === "movie"
      ? `/movies/${item.id}`
      : item.media_type === "tv" || mediaType === "show"
      ? `/shows/${item.id}`
      : item.media_type === "person"
      ? `/person/${item.id}`
      : "";

  return (
    <section className="w-full pl-4 md:pl-10 lg:pl-12">
      {/* Card Actions Body */}
      {cardAction && ownsAction && <CardActions mediaType={mediaType} />}

      {/* Heading */}
      <div className="mt-10 md:mt-12 mb-1 flex items-center justify-between gap-4 pr-4 md:pr-10 lg:pr-12">
        <h2 className="section-title">{heading}</h2>
        {explore && (
          <Link
            to={explore}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-300 hover:text-white transition-colors"
          >
            Explore all
            <FaChevronRight className="text-[10px]" />
          </Link>
        )}
      </div>

      {/* Carousel Wrapper */}
      <div className="relative h-fit w-full">
        {/* Carousel */}
        <div
          className="carousel w-full py-4 pr-2 space-x-4"
          ref={itemsContainerRef}
          onScroll={dynamicWidth > 768 ? handleScroll : () => null}
          onLoad={dynamicWidth > 768 ? handleScroll : () => null}
        >
          {/* Left Cursor */}
          {dynamicWidth > 768 && (
            <div
              ref={leftButtonRef}
              className="hidden absolute top-[36%] -left-5 carousel-item z-10"
            >
              <button
                aria-label="Scroll left"
                className="grid h-11 w-11 place-items-center rounded-full bg-ink-900/90 text-white ring-1 ring-white/15 shadow-card backdrop-blur transition hover:bg-brand-500 hover:ring-brand-400"
                onClick={() => handleSlider("left")}
              >
                <FaChevronLeft className="text-base" />
              </button>
            </div>
          )}

          {/* Items Container */}
          <div
            className="flex gap-3 md:gap-4 transition-all ease-in"
            ref={carouselContainerRef}
          >
            {/* Item */}
            {data &&
              data.results.map((item) => (
                <PosterCard
                  key={item.id}
                  className="carousel-item last:mr-4 last:md:mr-10 last:lg:mr-12 w-[28vw] sm:w-[22vw] md:w-[17vw] lg:w-[14.5vw] xl:w-[13vw] 2xl:w-[11.5vw]"
                  to={linkFor(item)}
                  src={item.poster_path ? poster + item.poster_path : EmptyCard}
                  title={item.title || item.name || item.original_title || item.original_name}
                  subtitle={(item.release_date || item.first_air_date || "").substring(0, 4)}
                  item={item}
                  onMore={() => {
                    setOwnsAction(true);
                    dispatch(setCardAction(true));
                    dispatch(setUserInfo(item));
                  }}
                />
              ))}

            {/* Explore More */}
            {explore && (
              <Link
                aria-label={`Explore all ${heading}`}
                className="group carousel-item last:mr-4 last:md:mr-10 last:lg:mr-12 w-[28vw] sm:w-[22vw] md:w-[17vw] lg:w-[14.5vw] xl:w-[13vw] 2xl:w-[11.5vw]"
                to={explore}
              >
                <div className="relative flex aspect-[2/3] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-br from-brand-500/25 via-ink-800 to-aqua-500/15 ring-1 ring-white/10 transition duration-300 group-hover:-translate-y-1 group-hover:ring-brand-400/60 group-hover:shadow-glow">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-gradient text-white shadow-glow transition-transform group-hover:scale-110">
                    <FaChevronRight />
                  </span>
                  <span className="px-3 text-center text-sm font-semibold text-white">
                    Explore all
                  </span>
                </div>
              </Link>
            )}
          </div>
        </div>

        {/* Right Cursor */}
        {dynamicWidth > 768 && (
          <div
            ref={rightButtonRef}
            className="hidden md:block absolute top-[36%] right-3 carousel-item z-10"
          >
            <button
              aria-label="Scroll right"
              className="grid h-11 w-11 place-items-center rounded-full bg-ink-900/90 text-white ring-1 ring-white/15 shadow-card backdrop-blur transition hover:bg-brand-500 hover:ring-brand-400"
              onClick={() => handleSlider("right")}
            >
              <FaChevronRight className="text-base" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Carousel;
