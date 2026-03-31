import styles from "../css/SearchResults.module.css";
import { FaLongArrowAltUp } from "react-icons/fa";
import { FaLongArrowAltDown } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import SearchResultCard from "./SearchResultCard";
const SearchResults = ({data}) => {
  const filter = [null, "asc", "desc"];
  const [filterRating, setFilterRating] = useState(0);
  const [filterDeparture, setFilterDeparture] = useState(0);
  const [filterPrice, setFilterPrice] = useState(0);
  const page = "buses";
  const [results, setResults] = useState(data);

  const noOfResult = data.length;

  //sorting started
  const timeToMinutes = (timeStr) => {
    const [hours, minutes] = timeStr.split(":").map(Number);
    return hours * 60 + minutes;
  };

  const sortRules = [
    { key: "rating", order: filter[filterRating]}, // sort ascending by name
    {
      key: "departureTime",
      order: filter[filterDeparture],
      type: "time"
    }, // ignore age
    { key: "price", order: filter[filterPrice] }, // sort descending by city
  ];

  const filteredResults = (results, rules) => {
  return [...results].sort((a, b) => {
    for (let rule of rules) {
      if (!rule.order) continue;

      let valA = a[rule.key];
      let valB = b[rule.key];

      // handle null/undefined
      if (valA == null) return 1;
      if (valB == null) return -1;

      // time handling
      if (rule.type === "time") {
        valA = timeToMinutes(valA);
        valB = timeToMinutes(valB);
      }

      let result = 0;

      // detect numeric strings
      const isNumberA = !isNaN(valA);
      const isNumberB = !isNaN(valB);

      if (isNumberA && isNumberB) {
        result = Number(valA) - Number(valB);
      } else {
        result = String(valA).localeCompare(String(valB));
      }

      if (result !== 0) {
        return rule.order === "asc" ? result : -result;
      }
    }
    return 0;
  });
};
//sorting ends

  const handleFilter = (filterName) => {
    setFilter(filterName);
  };

  // Recalculate results automatically when filters change
useEffect(() => {
  if (data.length > 0) {
    if(filterRating == 0 && filterDeparture == 0 && filterPrice == 0){
      setResults(data);
    }
    else{
      setResults(filteredResults(data, sortRules));
    }
  }
}, [filterRating, filterDeparture, filterPrice]);

  const toggleFilter = (value) => (value + 1) % 3;
  const setFilter = (filterName) => {
    if (filterName == "RATING") {
      setFilterRating(toggleFilter(filterRating));
    }
    if (filterName == "DEPARTURE") {
      setFilterDeparture(toggleFilter(filterDeparture));
    }
    if (filterName == "PRICE") {
      setFilterPrice(toggleFilter(filterPrice));
    }
  };

  return (
    <>
      <div className={styles.outerWrapper}>
        <div className={`row ${styles.innerWrapper}`}>
          {/* <div className={`col-4 ${styles.leftWrapper}`}></div> */}
          <div className={`col ${styles.rightWrapper}`}>
            {/* filter Code Start*/}
            <div
              className={`row bgWhite borderRadius24 ${styles.filterWrapper}`}
            >
              <div className={`col-6 bold`}>
                {noOfResult} {page} found
              </div>
              <div className="col-6 displayFlex">
                <div className="col-2 bold700">Sort By:</div>
                <div
                  className={`col-3 bold500 pointer ${styles.filter}`}
                  onClick={() => {
                    handleFilter("RATING");
                  }}
                >
                  Ratings{" "}
                  {filterRating == 0 ? (
                    ""
                  ) : filterRating == 1 ? (
                    <FaLongArrowAltUp />
                  ) : (
                    <FaLongArrowAltDown />
                  )}
                </div>
                <div
                  className={`col-5 bold500 pointer ${styles.filter}`}
                  onClick={() => {
                    handleFilter("DEPARTURE");
                  }}
                >
                  Departure time{" "}
                  {filterDeparture == 0 ? (
                    ""
                  ) : filterDeparture == 1 ? (
                    <FaLongArrowAltUp />
                  ) : (
                    <FaLongArrowAltDown />
                  )}
                </div>
                <div
                  className={`col-2 bold500 pointer ${styles.filter}`}
                  onClick={() => {
                    handleFilter("PRICE");
                  }}
                >
                  Price
                  {filterPrice == 0 ? (
                    ""
                  ) : filterPrice == 1 ? (
                    <FaLongArrowAltUp />
                  ) : (
                    <FaLongArrowAltDown />
                  )}
                </div>
              </div>
            </div>
            {/* filer code ends */}
            {/* Results Code Start */}

            {results.map((result) => (
              <SearchResultCard key={result.id} result={result} />
            ))}
            {/* Results Code End */}
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchResults;
