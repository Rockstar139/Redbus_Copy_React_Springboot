import styles from "../css/Offers.module.css";
import { MdOutlineLocalOffer } from "react-icons/md";
import { FaArrowCircleLeft } from "react-icons/fa";
import { FaArrowAltCircleRight } from "react-icons/fa";
import { useRef, useState } from "react";

const Offers = () => {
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
      <div className={styles.offerMain}>
        <div className={styles.offerDiv}>
          <h4 className={styles.title}>Offers for you</h4>
          <button type="button" className={`btn btn-light`}>
            View More
          </button>
        </div>
        <div className={styles.selectionDiv}>
          <button
            type="button"
            className={`btn btn-light ${styles.selectedBtn}`}
          >
            All
          </button>
          <button type="button" className={`btn btn-light`}>
            Bus
          </button>
          <button type="button" className={`btn btn-light`}>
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
            <div className={`card ${styles.cardWidth}`}>
              <div className="card-body">
                <span className="badge text-bg-secondary">Bus</span>
                <h5 className={`card-title ${styles.cardTitle}`}>
                  Save up to Rs 500 on bus tickets
                </h5>
                <h6
                  className={`card-subtitle mb-2 text-body-secondary ${styles.cardSubTitle}`}
                >
                  Valid till 31 Mar
                </h6>
                <div className={styles.offerBtnDiv}>
                  <button
                    type="button"
                    className={`btn btn-light ${styles.offerBtn}`}
                  >
                    <MdOutlineLocalOffer className={styles.offerIcon} /> BUS500
                  </button>
                </div>
              </div>
            </div>
            <div className={`card ${styles.cardWidth}`}>
              <div className="card-body">
                <span className="badge text-bg-secondary">Bus</span>
                <h5 className={`card-title ${styles.cardTitle}`}>
                  Save up to Rs 500 on IDFC FIRST Bank Credit cards
                </h5>
                <h6
                  className={`card-subtitle mb-2 text-body-secondary ${styles.cardSubTitle}`}
                >
                  Valid till 31 Mar
                </h6>
                <div className={styles.offerBtnDiv}>
                  <button
                    type="button"
                    className={`btn btn-light ${styles.offerBtn}`}
                  >
                    <MdOutlineLocalOffer className={styles.offerIcon} /> IDFC500
                  </button>
                </div>
              </div>
            </div>
            <div className={`card ${styles.cardWidth}`}>
              <div className="card-body">
                <span className="badge text-bg-secondary">Bus</span>
                <h5 className={`card-title ${styles.cardTitle}`}>
                  Save up to 500 with HDFC Bank credit cards
                </h5>
                <h6
                  className={`card-subtitle mb-2 text-body-secondary ${styles.cardSubTitle}`}
                >
                  Valid till 31 Mar
                </h6>
                <div className={styles.offerBtnDiv}>
                  <button
                    type="button"
                    className={`btn btn-light ${styles.offerBtn}`}
                  >
                    <MdOutlineLocalOffer className={styles.offerIcon} /> HDFC500
                  </button>
                </div>
              </div>
            </div>
            <div className={`card ${styles.cardWidth}`}>
              <div className="card-body">
                <span className="badge text-bg-secondary">Bus</span>
                <h5 className={`card-title ${styles.cardTitle}`}>
                  Save up to Rs. 500 with ICICI Bank Net Banking
                </h5>
                <h6
                  className={`card-subtitle mb-2 text-body-secondary ${styles.cardSubTitle}`}
                >
                  Valid till 31 Mar
                </h6>
                <div className={styles.offerBtnDiv}>
                  <button
                    type="button"
                    className={`btn btn-light ${styles.offerBtn}`}
                  >
                    <MdOutlineLocalOffer className={styles.offerIcon} />{" "}
                    ICICINB500
                  </button>
                </div>
              </div>
            </div>
            <div className={`card ${styles.cardWidth}`}>
              <div className="card-body">
                <span className="badge text-bg-secondary">Bus</span>
                <h5 className={`card-title ${styles.cardTitle}`}>
                  Save up to Rs 500 on bus tickets
                </h5>
                <h6
                  className={`card-subtitle mb-2 text-body-secondary ${styles.cardSubTitle}`}
                >
                  Valid till 31 Mar
                </h6>
                <div className={styles.offerBtnDiv}>
                  <button
                    type="button"
                    className={`btn btn-light ${styles.offerBtn}`}
                  >
                    <MdOutlineLocalOffer className={styles.offerIcon} /> BUS500
                  </button>
                </div>
              </div>
            </div>
            <div className={`card ${styles.cardWidth}`}>
              <div className="card-body">
                <span className="badge text-bg-secondary">Bus</span>
                <h5 className={`card-title ${styles.cardTitle}`}>
                  Save up to Rs 500 on IDFC FIRST Bank Credit cards
                </h5>
                <h6
                  className={`card-subtitle mb-2 text-body-secondary ${styles.cardSubTitle}`}
                >
                  Valid till 31 Mar
                </h6>
                <div className={styles.offerBtnDiv}>
                  <button
                    type="button"
                    className={`btn btn-light ${styles.offerBtn}`}
                  >
                    <MdOutlineLocalOffer className={styles.offerIcon} /> IDFC500
                  </button>
                </div>
              </div>
            </div>
            <div className={`card ${styles.cardWidth}`}>
              <div className="card-body">
                <span className="badge text-bg-secondary">Bus</span>
                <h5 className={`card-title ${styles.cardTitle}`}>
                  Save up to 500 with HDFC Bank credit cards
                </h5>
                <h6
                  className={`card-subtitle mb-2 text-body-secondary ${styles.cardSubTitle}`}
                >
                  Valid till 31 Mar
                </h6>
                <div className={styles.offerBtnDiv}>
                  <button
                    type="button"
                    className={`btn btn-light ${styles.offerBtn}`}
                  >
                    <MdOutlineLocalOffer className={styles.offerIcon} /> HDFC500
                  </button>
                </div>
              </div>
            </div>
            <div className={`card ${styles.cardWidth}`}>
              <div className="card-body">
                <span className="badge text-bg-secondary">Bus</span>
                <h5 className={`card-title ${styles.cardTitle}`}>
                  Save up to Rs. 500 with ICICI Bank Net Banking
                </h5>
                <h6
                  className={`card-subtitle mb-2 text-body-secondary ${styles.cardSubTitle}`}
                >
                  Valid till 31 Mar
                </h6>
                <div className={styles.offerBtnDiv}>
                  <button
                    type="button"
                    className={`btn btn-light ${styles.offerBtn}`}
                  >
                    <MdOutlineLocalOffer className={styles.offerIcon} />{" "}
                    ICICINB500
                  </button>
                </div>
              </div>
            </div>
            <div className={`card ${styles.cardWidth}`}>
              <div className="card-body">
                <span className="badge text-bg-secondary">Bus</span>
                <h5 className={`card-title ${styles.cardTitle}`}>
                  Save up to Rs. 500 with ICICI Bank Net Banking
                </h5>
                <h6
                  className={`card-subtitle mb-2 text-body-secondary ${styles.cardSubTitle}`}
                >
                  Valid till 31 Mar
                </h6>
                <div className={styles.offerBtnDiv}>
                  <button
                    type="button"
                    className={`btn btn-light ${styles.offerBtn}`}
                  >
                    <MdOutlineLocalOffer className={styles.offerIcon} />{" "}
                    ICICINB500
                  </button>
                </div>
              </div>
            </div>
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

export default Offers;
