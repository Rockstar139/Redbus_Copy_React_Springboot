import styles from "../css/OffersSection.module.css";

import { FaArrowCircleLeft } from "react-icons/fa";
import { FaArrowAltCircleRight } from "react-icons/fa";
import { useRef, useState } from "react";
import { useSelector } from "react-redux";
import Card from "./Card";
import { Link } from "react-router";

const OffersSection = () => {
  const offers = useSelector((store) => store.offers);
  const [offerType, setOfferType] = useState("ALL");
  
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

  const handleCouponTypeChange = (selected) => {
    setOfferType(selected);
  };

  return (
    <>
      <div className={styles.offerMain}>
        <div className={styles.offerTitleDiv}>
          <h4 className={styles.title}>Offers for you</h4>
          <Link to="/offers" className={`btn btn-light`} >
            View More
          </Link>
        </div>
        <div className={styles.selectionDiv}>
          <button
            type="button"
            className={`btn btn-light ${offerType == "ALL" ? styles.selectedBtn : ""}`}
            onClick={() => handleCouponTypeChange("ALL")}
          >
            All
          </button>
          <button
            type="button"
            className={`btn btn-light ${offerType == "BUS" ? styles.selectedBtn : ""}`}
            onClick={() => handleCouponTypeChange("BUS")}
          >
            Bus
          </button>
          <button
            type="button"
            className={`btn btn-light ${offerType == "TRAIN" ? styles.selectedBtn : ""}`}
            onClick={() => handleCouponTypeChange("TRAIN")}
          >
            Train
          </button>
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
            {offers.map((offer) =>
              offerType == "ALL" ? (
                <Card key={offer.id} card={offer} type="OFFERS"/>
              ) : offerType == offer.offerType ? (
                <Card key={offer.id} card={offer} type="OFFERS"/>
              ) : null,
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

export default OffersSection;
