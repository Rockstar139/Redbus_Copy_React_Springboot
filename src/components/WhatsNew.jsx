import { useSelector } from "react-redux";
import styles from "../css/WhatsNew.module.css";
import { FaArrowCircleLeft } from "react-icons/fa";
import { FaArrowAltCircleRight } from "react-icons/fa";
import { useRef, useState } from "react";
import Card from "./Card";

const WhatsNew = () => {
  const whatsNew = useSelector((store) => store.whatsNew);
  // Scrollable Carousel Methods
  const scrollRef = useRef();

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth);
  };

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = container.offsetWidth; // scroll full width

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className={styles.WhatsNewMain}>
        <div className={styles.WhatsNewDiv}>
          <h4 className={styles.title}>What's New</h4>
        </div>

        <div className={styles.sliderContainer}>
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className={[styles.scrollBtn, styles.left].join(" ")}
            >
              <FaArrowCircleLeft />
            </button>
          )}
          <div
            className={styles.cardCarousel}
            ref={scrollRef}
            onScroll={checkScroll}
          >
            {whatsNew.map((news) =><Card key={news.id} card={news} type="WHATSNEW"/>
              
            )}
          </div>
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className={[styles.scrollBtn, styles.right].join(" ")}
            >
              <FaArrowAltCircleRight />
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default WhatsNew;
