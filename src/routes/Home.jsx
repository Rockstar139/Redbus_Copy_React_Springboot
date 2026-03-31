import Banner from "../components/Banner";
import Info from "../components/Info";
import OffersSection from "../components/OffersSection";
import SearchHome from "../components/SearchHome";
import WhatsNew from "../components/WhatsNew";
import styles from "../css/Home.module.css";

const Home = () => {
  return (
    <>
      <main className={styles.main_div}>
        <Banner />
        <SearchHome/>
        <OffersSection />
        <div className={styles.seperate}></div>
        <WhatsNew />
        <div className={styles.seperate}></div>
        <Info/>
        <div className={styles.seperate}></div>
      </main>
    </>
  );
};

export default Home;
