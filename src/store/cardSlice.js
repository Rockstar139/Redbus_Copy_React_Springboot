import { createSlice } from "@reduxjs/toolkit";

const OFFERS_DUMMY_DATA = [
  {
    id: "001",
    offerType: "BUS",
    title: "Save up to Rs 500 on bus tickets",
    validity: "Valid till 31 April",
    couponCode: "BUS500",
    backgroundImage: "offers/offer1.png",
  },
  {
    id: "002",
    offerType: "BUS",
    title: "Save up to Rs 500 on IDFC FIRST Bank Credit cards",
    validity: "Valid till 31 May",
    couponCode: "IDFC500",
    backgroundImage: "offers/offer1.png",
  },
  {
    id: "003",
    offerType: "BUS",
    title: "Save up to 500 with HDFC Bank credit cards",
    validity: "Valid till 31 Oct",
    couponCode: "HDFC500",
    backgroundImage: "offers/offer1.png",
  },
  {
    id: "004",
    offerType: "BUS",
    title: "Save up to Rs. 500 with ICICI Bank Net Banking",
    validity: "Valid till 31 Dec",
    couponCode: "ICICINB500",
    backgroundImage: "offers/offer1.png",
  },
  {
    id: "005",
    offerType: "TRAIN",
    title: "Get Rs 120 off on train tickets",
    validity: "Valid till 31 Dec",
    couponCode: "SUMMERNEW",
    backgroundImage: "offers/offer2.avif",
  },
  {
    id: "006",
    offerType: "TRAIN",
    title: "Get 50% off upto Rs.300 on Alternate Trip Premium",
    validity: "Valid till 31 Dec",
    couponCode: "HALFPRICE",
    backgroundImage: "offers/offer2.avif",
  },
  {
    id: "007",
    offerType: "TRAIN",
    title: "Get Rs 150 off on train tickets",
    validity: "Valid till 31 Dec",
    couponCode: "CHARDHAM",
    backgroundImage: "offers/offer2.avif",
  },
  {
    id: "008",
    offerType: "TRAIN",
    title: "Get upto Rs.100 off on train tickets",
    validity: "Valid till 31 Dec",
    couponCode: "STARTRAIL",
    backgroundImage: "offers/offer2.avif",
  },
];

export const offerSlice = createSlice({
  name: "offers",
  initialState: OFFERS_DUMMY_DATA,
  reducers: {
    addInitialOffers: (state, action) => {
      return action.payload;
    },
  },
});
export const offersActions = offerSlice.actions;

const WHATS_NEW_DUMMY = [
  {
    id: "001",
    backgroundImage: "whatsNew/1.webp",
  },
  {
    id: "002",
    backgroundImage: "whatsNew/2.webp",
  },
  {
    id: "003",
    backgroundImage: "whatsNew/3.webp",
  },
  {
    id: "004",
    backgroundImage: "whatsNew/4.webp",
  },
  {
    id: "005",
    backgroundImage: "whatsNew/5.webp",
  },
  {
    id: "006",
    backgroundImage: "whatsNew/6.webp",
  },
  {
    id: "007",
    backgroundImage: "whatsNew/7.webp",
  },
  {
    id: "008",
    backgroundImage: "whatsNew/8.webp",
  },
];

export const whatsNewSlice = createSlice({
  name: "whatsNew",
  initialState: WHATS_NEW_DUMMY,
  reducers: {
    initialState: (state, action) => {
      return action.payload;
    },
  },
});

export const whatsNewActions = whatsNewSlice.actions;

const OFFERS_PAGE_DUMMY = [
  {
    id:"001",
    backgroundImage: "offerPage/1.png",
    title: "Save up to Rs. 300 in AP, Telangana routes",
    couponCode: "SUPERHIT",
  },
  {
    id:"002",
    backgroundImage: "offerPage/2.png",
    title: "Save up to Rs 300 on Karnataka,Tamil Nadu, Kerala routes",
    couponCode: "CASH300",
  },
  {
    id:"003",
    backgroundImage: "offerPage/3.png",
    title: "Save up to Rs 500 on IDFC FIRST Bank Credit cards",
    couponCode: "IDFC500",
  },
  {
    id:"004",
    backgroundImage: "offerPage/4.png",
    title: "Save up to 500 with HDFC Bank credit cards",
    couponCode: "HDFC500",
  },
  {
    id:"005",
    backgroundImage: "offerPage/5.png",
    title: "Save up to Rs. 500 with ICICI Bank Net Banking",
    couponCode: "ICICINB500",
  },
  {
    id:"006",
    backgroundImage: "offerPage/6.png",
    title: "Save upto Rs 200 with AU Bank Credit Cards",
    couponCode: "AUBUS200",
  },
  {
    id:"007",
    backgroundImage: "offerPage/7.png",
    title: "Save up to Rs 200 on Primo operators.",
    couponCode: "PRIMODAY",
  },
  {
    id:"008",
    backgroundImage: "offerPage/8.png",
    title: "Save up to Rs 500 on bus tickets",
    couponCode: "RED500",
  },
  {
    id:"009",
    backgroundImage: "offerPage/9.png",
    title: "Enjoy 10% off on Karnataka routes.",
    couponCode: "NAMMA101",
  },
  {
    id:"010",
    backgroundImage: "offerPage/10.png",
    title: "Save up to Rs 300 on Chartered Bus",
    couponCode: "CHARTED15",
  }
];
export const offersPageSlice = createSlice({
  name: "offersPage",
  initialState: OFFERS_PAGE_DUMMY,
  reducers: {
    initialState: (state, action) => {
      return action.payload;
    },
  },
});

export const offersPageActions = offersPageSlice.actions;



