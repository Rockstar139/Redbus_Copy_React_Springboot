import { createSlice } from "@reduxjs/toolkit";

const offerSlice = createSlice({
  name: "offers",
  initialState: [offersDummy],
  reducers: {
    addInitialOffers: (state, action) => {
      return action.payload;
    },
  },
});
export const offersActions = offerSlice.actions;

export default offerSlice;

const offersDummy = [
  {
    id: "001",
    offerType: "Bus",
    title: "Save up to Rs 500 on bus tickets",
    validity: "Valid till 31 April",
    couponCode: "BUS500",
    image: "Offers/Offer1.png",
  },
  {
    id: "002",
    offerType: "Bus",
    title: "Save up to Rs 500 on IDFC FIRST Bank Credit cards",
    validity: "Valid till 31 May",
    couponCode: "IDFC500",
    image: "Offers/Offer1.png",
  },
  {
    id: "003",
    offerType: "Bus",
    title: "Save up to 500 with HDFC Bank credit cards",
    validity: "Valid till 31 Oct",
    couponCode: "HDFC500",
    image: "Offers/Offer1.png",
  },
  {
    id: "004",
    offerType: "Bus",
    title: "Save up to Rs. 500 with ICICI Bank Net Banking",
    validity: "Valid till 31 Dec",
    couponCode: "ICICINB500",
    image: "Offers/Offer1.png",
  },
  {
    id: "005",
    offerType: "Train",
    title: "Get Rs 120 off on train tickets",
    validity: "Valid till 31 Dec",
    couponCode: "SUMMERNEW",
    image: "Offers/Offer2.avif",
  },
  {
    id: "006",
    offerType: "Train",
    title: "Get 50% off upto Rs.300 on Alternate Trip Premium",
    validity: "Valid till 31 Dec",
    couponCode: "HALFPRICE",
    image: "Offers/Offer2.avif",
  },
  {
    id: "007",
    offerType: "Train",
    title: "Get Rs 150 off on train tickets",
    validity: "Valid till 31 Dec",
    couponCode: "CHARDHAM",
    image: "Offers/Offer2.avif",
  },
  {
    id: "008",
    offerType: "Train",
    title: "Get upto Rs.100 off on train tickets",
    validity: "Valid till 31 Dec",
    couponCode: "STARTRAIL",
    image: "Offers/Offer2.avif",
  },
];
