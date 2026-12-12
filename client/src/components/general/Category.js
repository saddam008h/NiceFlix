import CardListing from "./CardListing";

const Category = ({ data, isFetching, heading, totalPages, mediaType }) => {
  return (
    // Wrapper
    <div className="min-h-screen w-full px-4 md:px-10 lg:px-12 pt-24 lg:pt-28 pb-4">
      {/* Heading */}
      <div className="mb-6 md:mb-8">
        <h1 className="section-title !text-2xl sm:!text-3xl">{heading}</h1>
      </div>
      {/* Container */}
      <CardListing data={data} isFetching={isFetching} pages={totalPages} mediaType={mediaType} />
    </div>
  );
};
export default Category;
