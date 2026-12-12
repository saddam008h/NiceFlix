import { useEffect, useRef } from "react";
import EmptyCard from "../../assets/EmptyCard.svg";
import { setPage } from "../../redux/layoutSlice";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import CardActions from "./CardActions";
import PosterCard from "./PosterCard";
import { setCardAction } from "../../redux/layoutSlice";
import { setUserInfo } from "../../redux/userSlice";
import useUniqueData from "../../hooks/useUniqueData";


const CardListing = ({data, isFetching, pages, mediaType}) => {
  const poster = useSelector(state => state.layout.poster);
  const page = useSelector(state => state.layout.page);
  const dispatch = useDispatch();
  const cardRef = useRef();
  const pathName = useLocation().pathname;
  const cardAction = useSelector((state) => state.layout.cardAction);
  const { uniqueItems } = useUniqueData(data)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !isFetching && (page < pages)) {
        dispatch(setPage());
      }
      // unobserve on intersection
      if (entries[0].isIntersecting) observer.unobserve(entries[0].target)
    });
    
    // observe card
    if(cardRef.current) observer.observe(cardRef.current);

  }, [data, cardRef, isFetching, dispatch, pages, page, uniqueItems])

  const linkFor = (item) =>
    item.media_type === "movie" || pathName.includes("/movies/")
      ? `/movies/${item.id}`
      : item.media_type === "tv" || pathName.includes("/shows/")
      ? `/shows/${item.id}`
      : item.media_type === "person" || pathName.includes("/person/")
      ? `/person/${item.id}`
      : "";

  const subtitleFor = (item) => {
    if (item.known_for_department) return item.known_for_department;
    const year = (item.release_date || item.first_air_date || "").substring(0, 4);
    const kind =
      item.media_type === "movie" ? "Movie" : item.media_type === "tv" ? "Series" : "";
    return [year, kind].filter(Boolean).join(" · ");
  };

  return (
    <div className="w-full grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-x-3 gap-y-6 md:gap-x-4 md:gap-y-8">

    {/* Card Actions Body */}
    {cardAction && <CardActions mediaType={mediaType} />}

      {uniqueItems &&
        uniqueItems.map((item) => (
          <div ref={cardRef} key={item.id} className="w-full">
            <PosterCard
              to={linkFor(item)}
              src={
                item.poster_path
                  ? poster + item.poster_path
                  : item.profile_path
                  ? poster + item.profile_path
                  : EmptyCard
              }
              title={item.title || item.name || item.original_title || item.original_name}
              subtitle={subtitleFor(item)}
              item={item.hasOwnProperty("vote_average") ? item : null}
              onMore={() => {
                dispatch(setCardAction(true));
                dispatch(setUserInfo(item));
              }}
            />
          </div>
        ))}
    </div>
  );
}
export default CardListing;