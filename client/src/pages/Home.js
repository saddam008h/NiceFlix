import Hero from "../components/general/Hero";
import Carousel from "../components/carousel/Carousel";
import LazyRow from "../components/carousel/LazyRow";
import Footer from "../components/general/Footer";
import {
  useGetSingleTrendingQuery,
  useGetTrendingQuery,
  useGetMovieListQuery,
  useGetShowListQuery,
  useGetMovieGenrePageQuery,
  useGetShowGenrePageQuery,
} from "../redux/tmdbApi";
import MainScreen from "../loaders/screens/MainScreen";

const movieList = (type, heading, explore) => ({
  useQuery: useGetMovieListQuery,
  arg: type,
  heading,
  explore,
  mediaType: "movie",
});
const showList = (type, heading, explore) => ({
  useQuery: useGetShowListQuery,
  arg: type,
  heading,
  explore,
  mediaType: "show",
});
const movieGenre = (id, heading) => ({
  useQuery: useGetMovieGenrePageQuery,
  arg: { genre: id, page: 1 },
  heading,
  explore: `/movies/genre/${id}`,
  mediaType: "movie",
});
const showGenre = (id, heading) => ({
  useQuery: useGetShowGenrePageQuery,
  arg: { genre: id, page: 1 },
  heading,
  explore: `/shows/genre/${id}`,
  mediaType: "show",
});

// Rows below the two trending rows, mixed so movies and shows alternate.
const MORE_ROWS = [
  movieList("popular", "Popular Movies", "/movies/category/popular"),
  showList("popular", "Popular Shows", "/shows/category/popular"),
  movieList("now_playing", "Now Playing in Theaters", "/movies/category/now-playing"),
  movieGenre(28, "Action Movies"),
  showGenre(10765, "Sci-Fi & Fantasy Shows"),
  movieList("top_rated", "Top-Rated Movies", "/movies/category/top-rated"),
  movieGenre(35, "Comedy Movies"),
  showGenre(80, "Crime Shows"),
  movieGenre(27, "Horror Movies"),
  showList("top_rated", "Top-Rated Shows", "/shows/category/top-rated"),
  movieGenre(878, "Sci-Fi Movies"),
  movieGenre(16, "Animated Movies"),
  showGenre(16, "Animated Shows"),
  movieGenre(53, "Thrillers"),
  showGenre(35, "Comedy Shows"),
  movieList("upcoming", "Coming Soon", "/movies/category/upcoming"),
  movieGenre(10749, "Romance Movies"),
  showGenre(10759, "Action & Adventure Shows"),
  movieGenre(99, "Documentaries"),
  showList("airing_today", "Airing Today", "/shows/category/airing-today"),
];

const Home = () => {
  const { data, isLoading: heroLoading, error } = useGetSingleTrendingQuery("all");
  const { data: list, isLoading: moviesLoading } = useGetTrendingQuery("movie");
  const { data: shows, isLoading: showsLoading } = useGetTrendingQuery("tv");

  return (
    <div className="w-full overflow-x-hidden">
      {!heroLoading && !moviesLoading && !showsLoading && data && list && shows ? (
        <>
          <Hero data={data} error={error} />
          <Carousel
            data={list}
            heading="Trending Movies"
            explore="/movies/category/trending"
          />
          <Carousel
            data={shows}
            heading="Trending Shows"
            explore="/shows/category/trending"
          />
          {MORE_ROWS.map((row) => (
            <LazyRow key={row.heading} {...row} />
          ))}
          <div className="h-8" />
          <Footer />
        </>
      ) : (
        <MainScreen />
      )}
    </div>
  );
};
export default Home;
