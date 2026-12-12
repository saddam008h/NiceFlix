import { useState } from "react";
import { useGetCollectionQuery } from "../../redux/userApi";
import UserMovies from "./UserMovies";
import UserPerson from "./UserPerson";
import UserShows from "./UserShows";

const UserTabs = ({ token }) => {
  const [movies, setMovies] = useState(true);
  const [shows, setShows] = useState(false);
  const [person, setPerson] = useState(false);
  const { data } = useGetCollectionQuery(token);

  const handleMovies = () => {
    setMovies(true);
    setShows(false);
    setPerson(false);
  };
  const handleShows = () => {
    setShows(true);
    setMovies(false);
    setPerson(false);
  };
  const handlePerson = () => {
    setPerson(true);
    setMovies(false);
    setShows(false);
  };
  return (
    <div className="w-full pb-4 md:pb-10 lg:pb-12">
      {/* Tab Header */}
      <div className="flex gap-6 sm:gap-10 overflow-x-auto mx-4 md:mx-10 lg:mx-12 mb-8 xl:mb-12 border-b border-white/10">
        <button
          onClick={handleMovies}
          className={`nw-tab ${
            movies ? "nw-tab-active" : ""
          }`}
        >
          MOVIES
        </button>
        <button
          onClick={handleShows}
          className={`nw-tab ${
            shows ? "nw-tab-active" : ""
          }`}
        >
          SHOWS
        </button>
        <button
          onClick={handlePerson}
          className={`nw-tab ${
            person ? "nw-tab-active" : ""
          }`}
        >
          PERSON
        </button>
      </div>

      <div className="p-4 md:p-10 lg:p-12">
        {/* Known For */}
        <div className={`${movies ? "" : "hidden"}`}>
          <UserMovies
            data={data?.collection.filter((item) => item.mediaType === "movie")}
          />
        </div>

        {/* Credits */}
        <div className={`${shows ? "" : "hidden"}`}>
          <UserShows
            data={data?.collection.filter(
              (item) => item.mediaType === "show" || item.mediaType === "tv"
            )}
          />
        </div>

        {/* Photos */}
        <div className={`${person ? "" : "hidden"}`}>
          <UserPerson
            data={data?.collection.filter(
              (item) => item.mediaType === "person"
            )}
          />
        </div>
      </div>
    </div>
  );
};
export default UserTabs;
