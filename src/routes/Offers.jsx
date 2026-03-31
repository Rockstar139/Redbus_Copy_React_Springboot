import HalfCard from "../components/HalfCard";
import styles from "../css/Offers.module.css";
import { useSelector } from "react-redux";
import { useLocation } from "react-router";

const Offers = () => {
    const location = useLocation();
    const offersPage = useSelector(store=>store.offersPage)
    const { couponCode} = location.state || {};

  return (
    <>
      <main>
        <div className={styles.outerWrapper}>
          <div className={styles.innerWrapper}>
            <div className={styles.title}>
              <h1>Offers for you</h1>
            </div>
            <div className={styles.cardWrapper}>
                {offersPage.map(offer=><HalfCard key={offer.id} offer={offer} triggerDialogue = {couponCode == offer.couponCode?true:false}/>)}
            </div>
            
          </div>
        </div>
      </main>
    </>
  );
};

export default Offers;
