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
// Rows below the two trending rows. Show genre rows are left out because the
// backend's show genre endpoint does not filter by genre yet.
const MORE_ROWS = [
  movieList("popular", "Popular Movies", "/movies/category/popular"),
  showList("popular", "Popular Shows", "/shows/category/popular"),
  movieList("now_playing", "Now Playing in Theaters", "/movies/category/now-playing"),
  movieGenre(28, "Action Movies"),
  showList("on_the_air", "On TV This Week", "/shows/category/on-the-air"),
  movieList("top_rated", "Top-Rated Movies", "/movies/category/top-rated"),
  movieGenre(35, "Comedy Movies"),
  movieGenre(27, "Horror Movies"),
  showList("top_rated", "Top-Rated Shows", "/shows/category/top-rated"),
  movieGenre(878, "Sci-Fi Movies"),
  movieGenre(16, "Animated Movies"),
  movieGenre(53, "Thrillers"),
  movieList("upcoming", "Coming Soon", "/movies/category/upcoming"),
  movieGenre(80, "Crime Movies"),
  showList("airing_today", "Airing Today", "/shows/category/airing-today"),
  movieGenre(10749, "Romance Movies"),
  movieGenre(12, "Adventure Movies"),
  movieGenre(99, "Documentaries"),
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
