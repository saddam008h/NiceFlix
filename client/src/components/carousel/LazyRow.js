import { useEffect, useRef, useState } from "react";
import Carousel from "./Carousel";
import CarouselSkeleton from "../../loaders/partials/Carousel";

// Fetches and draws its row only once it comes near the screen,
// so the Home page loads fast however many rows it has.
const RowContent = ({ useQuery, arg, ...rest }) => {
  const { data, isError } = useQuery(arg);
  if (isError) return null;
  if (!data) return <CarouselSkeleton />;
  if (!data.results || data.results.length === 0) return null;
  return <Carousel data={data} {...rest} />;
};

const LazyRow = (props) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div ref={ref} className={visible ? "" : "min-h-[320px]"}>
      {visible ? <RowContent {...props} /> : <CarouselSkeleton />}
    </div>
  );
};

export default LazyRow;
