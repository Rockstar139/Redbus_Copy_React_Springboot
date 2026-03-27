import styles from "../css/Search.module.css";

const Search = () => {
  return (
    <>
      <div className={styles.test}>
        <div className={`container text-center`} >
          <div className="row">
            <div className="col"><label>From </label><input type="text" id="txtFrom"/></div>
            <div className="col"><label>To </label><input type="text" id="txtFrom"/></div>
            <div className="col-4"><label>Date Of Journey </label><input type="text" id="txtFrom"/>
            <button>Today</button>
            <button>Tomorrow</button></div>
            <div className="col"><label>Booking For Women</label><input type="checkbox"></input></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Search;
