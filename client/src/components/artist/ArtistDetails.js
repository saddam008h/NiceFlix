import { useState } from "react";
import ArtistCredits from "./ArtistCredits";
import ArtistPhotos from "./ArtistPhotos";
import ArtistSummary from "./ArtistSummary";
import CardListing from "../general/CardListing";

const ArtistDetails = ({data}) => {
  const [knownFor, setKnownFor] = useState(true);
  const [credits, setCredits] = useState(false);
  const [photos, setPhotos] = useState(false);

  const handleKnownFor = () => {
    setKnownFor(true);
    setCredits(false);
    setPhotos(false);
  };
  const handleCredits = () => {
    setCredits(true);
    setKnownFor(false);
    setPhotos(false);
  };
  const handlePhotos = () => {
    setPhotos(true);
    setKnownFor(false);
    setCredits(false);
  };
  return (
    <div className="w-full">
      <div className="p-4 md:p-10 lg:p-12">
      <ArtistSummary data={data} />
      </div>

      {/* Tab Header */}
      <div className="flex gap-6 sm:gap-10 overflow-x-auto mx-4 md:mx-10 lg:mx-12 mb-8 xl:mb-12 border-b border-white/10">
        <button
          onClick={handleKnownFor}
          className={`nw-tab ${
            knownFor ? "nw-tab-active" : ""
          }`}
        >
          Known for
        </button>
        <button
          onClick={handleCredits}
          className={`nw-tab ${
            credits ? "nw-tab-active" : ""
          }`}
        >
          Credits
        </button>
        <button
          onClick={handlePhotos}
          className={`nw-tab ${
            photos ? "nw-tab-active" : ""
          }`}
        >
          Photos
        </button>
      </div>

      <div className="px-4 md:px-10 lg:px-12">
      {/* Known For */}
      <div className={`${knownFor ? "" : "hidden"}`}>
        <CardListing data={data?.combined_credits.cast.concat(data?.combined_credits.crew)} />
      </div>

      {/* Credits */}
      <div className={`${credits ? "" : "hidden"}`}>
        <ArtistCredits data={data?.combined_credits}/>
      </div>

      {/* Photos */}
      <div className={`${photos ? "" : "hidden"}`}>
        <ArtistPhotos data={data?.images.profiles} />
      </div>
      </div>

    </div>
  );
};
export default ArtistDetails;
