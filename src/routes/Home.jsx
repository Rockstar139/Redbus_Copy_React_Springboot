import Banner from "../components/Banner";
import Offers from "../components/Offers";
import Search from "../components/Search";
import styles from "../css/Home.module.css";

const Home = () => {
  return (
    <>
    <main className={styles.main_div}>
      <Banner />
      <Offers/>
      </main>
    </>
  );
};

export default Home;
