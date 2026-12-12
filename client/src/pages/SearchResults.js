import SearchCategory from "../components/general/Category";
import Footer from "../components/general/Footer";
import { useGetSearchResultsQuery } from "../redux/tmdbApi";
import { resetPage } from "../redux/layoutSlice";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import useUniqueData from "../hooks/useUniqueData";
import { useSearchParams } from "react-router-dom";
import ListingScreen from "../loaders/screens/ListingScreen";

const SearchResults = () => {
  const { isSearch, page } = useSelector((state) => state.layout);
  const [searchParam] = useSearchParams();
  const [waiting, setWaiting] = useState(true);

  const { data, isFetching, isLoading } = useGetSearchResultsQuery({
    query: searchParam.get("q"),
    page: page,
  }, {skip: waiting});
  const [final, setFinal] = useState([]);
  const dispatch = useDispatch();
  const { uniqueItems } = useUniqueData(final);

  // Debounce fetch
  useEffect(() => {
    setWaiting(true);
    const handler = setTimeout(() => {
      setWaiting(false);
    }, 500);

    return () => clearTimeout(handler);
  },[searchParam])

  useEffect(() => {
    if (data && !isFetching) {
      setFinal((final) => final.concat(...data.results));
    }
  }, [data, isFetching]);

  // Reset to page 1 when unmounts
  useEffect(() => {
    return () => {
      dispatch(resetPage());
      setFinal([]);
    };
  }, [dispatch]);

  // Reset Page && Clear data on searchQuery
  useEffect(() => {
    if (searchParam) {
      setFinal([]);
      dispatch(resetPage());
    }
  }, [searchParam, dispatch]);

  return (
    <div
      className={`w-full transition-all`}
    >
      {!isLoading && data && data.total_results === 0 && !isFetching
      ?
      <>
      <div className="min-h-[70vh] w-full flex flex-col items-center justify-center gap-4 px-4 pt-24 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-500/15 ring-1 ring-brand-400/30 text-brand-200">
          <i className="bx bx-search-alt text-3xl"></i>
        </span>
        <h1 className="text-xl sm:text-2xl font-bold text-white">
          No results for “{searchParam.get("q")}”
        </h1>
        <p className="max-w-md text-sm text-slate-400">
          Check the spelling or try a different title, show or person.
        </p>
      </div>
      <Footer />
      </>
      :
      !isLoading && data
      ?
      <>
      <SearchCategory
        data={uniqueItems}
        isFetching={isFetching}
        heading={`Results for “${
          searchParam.get("q") ? searchParam.get("q") : ""
        }”`}
        totalPages={data?.total_pages}
      />
      <Footer />
      </>
      :
      <ListingScreen />
      }
    </div>
  );
};
export default SearchResults;
