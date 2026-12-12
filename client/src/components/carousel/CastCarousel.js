import { useEffect, useRef, useState } from "react";
import EmptyCard from "../../assets/EmptyCard.svg";
import { useSelector, useDispatch } from "react-redux";

import { FaChevronLeft } from "@react-icons/all-files/fa/FaChevronLeft";
import { FaChevronRight } from "@react-icons/all-files/fa/FaChevronRight";

import CastCardActions from "../general/CastCardActions";
import PosterCard from "../general/PosterCard";
import { setCastCardAction } from "../../redux/layoutSlice";
import { setUserInfo } from "../../redux/userSlice";

const CastCarousel = ({data, heading}) => {
    const [dynamicWidth, setDynamicWidth] = useState(null);
    const itemsContainerRef = useRef();
    const carouselContainerRef = useRef();
    const rightButtonRef = useRef();
    const leftButtonRef = useRef();
    const poster = useSelector((state) => state.layout.poster);
    const castCardAction = useSelector((state) => state.layout.castCardAction);
    const dispatch = useDispatch();

    useEffect(() => {
        // setDynamicWidth on first mount
        setDynamicWidth(itemsContainerRef.current.offsetWidth);
    
        const setSizer = () => {
          setDynamicWidth(itemsContainerRef.current.offsetWidth);
        };
        window.addEventListener("resize", setSizer);
    
        // cleanup function
        return () => window.removeEventListener("resize", setSizer);
      }, [dynamicWidth, carouselContainerRef]);
    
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
  return (
    <section className="w-full pl-4 md:pl-10 lg:pl-12">

      {/* Card Actions Body */}
      {castCardAction && <CastCardActions mediaType="person" />}

      {/* Heading */}
      <div className="mt-10 md:mt-12 mb-1 flex items-center gap-4 pr-4 md:pr-10 lg:pr-12">
        <h2 className="section-title">{heading}</h2>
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
              data.map((item) => (
                <PosterCard
                  key={item.credit_id || item.id}
                  className="carousel-item last:mr-4 last:md:mr-10 last:lg:mr-12 w-[28vw] sm:w-[22vw] md:w-[17vw] lg:w-[14.5vw] xl:w-[13vw] 2xl:w-[11.5vw]"
                  to={`/person/${item.id}`}
                  src={item.profile_path ? poster + item.profile_path : EmptyCard}
                  title={item.name || item.original_name || item.original_title}
                  subtitle={item.character}
                  onMore={() => {
                    dispatch(setCastCardAction(true));
                    dispatch(setUserInfo(item));
                  }}
                />
              ))}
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
}
export default CastCarousel