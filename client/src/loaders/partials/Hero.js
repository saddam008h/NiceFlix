const Hero = () => {
  return (
    <div className="w-full h-[64vh] min-h-[440px] sm:h-[70vh] lg:h-[86vh] lg:min-h-[560px] max-h-[920px] bg-gradient-to-b from-card to-background flex flex-col justify-end lg:justify-center gap-3 p-4 md:p-10 lg:p-12">
      {/* Texts  */}
      <div className="h-8 lg:h-16 bg-tab-active w-3/4 lg:w-1/4 animate-pulse"></div>
      <div className="h-6 lg:h-12 bg-tab-active w-2/4 lg:w-2/4 animate-pulse"></div>
      <div className="h-6 lg:h-20 bg-tab-active w-3/5 lg:w-2/5 animate-pulse"></div>
      <div className="hidden lg:block h-6 lg:h-12 bg-tab-active w-1/6 animate-pulse"></div>
    </div>
  );
};
export default Hero;
