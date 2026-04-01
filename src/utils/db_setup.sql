-- MySQL Database Setup and Dummy Data Insertion Scripts (Auto-generating IDs)

-- 1. Table for Offers
CREATE TABLE IF NOT EXISTS offers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    offerType ENUM('BUS', 'TRAIN'),
    title VARCHAR(255),
    validity VARCHAR(100),
    couponCode VARCHAR(50),
    backgroundImage VARCHAR(255)
);

INSERT INTO offers (offerType, title, validity, couponCode, backgroundImage) VALUES
('BUS', 'Save up to Rs 500 on bus tickets', 'Valid till 31 April', 'BUS500', 'offers/offer1.png'),
('BUS', 'Save up to Rs 500 on IDFC FIRST Bank Credit cards', 'Valid till 31 May', 'IDFC500', 'offers/offer1.png'),
('BUS', 'Save up to 500 with HDFC Bank credit cards', 'Valid till 31 Oct', 'HDFC500', 'offers/offer1.png'),
('BUS', 'Save up to Rs. 500 with ICICI Bank Net Banking', 'Valid till 31 Dec', 'ICICINB500', 'offers/offer1.png'),
('TRAIN', 'Get Rs 120 off on train tickets', 'Valid till 31 Dec', 'SUMMERNEW', 'offers/offer2.avif'),
('TRAIN', 'Get 50% off upto Rs.300 on Alternate Trip Premium', 'Valid till 31 Dec', 'HALFPRICE', 'offers/offer2.avif'),
('TRAIN', 'Get Rs 150 off on train tickets', 'Valid till 31 Dec', 'CHARDHAM', 'offers/offer2.avif'),
('TRAIN', 'Get upto Rs.100 off on train tickets', 'Valid till 31 Dec', 'STARTRAIL', 'offers/offer2.avif');

-- 2. Table for What's New
CREATE TABLE IF NOT EXISTS whats_new (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    backgroundImage VARCHAR(255)
);

INSERT INTO whats_new (backgroundImage) VALUES
('whatsNew/1.webp'),
('whatsNew/2.webp'),
('whatsNew/3.webp'),
('whatsNew/4.webp'),
('whatsNew/5.webp'),
('whatsNew/6.webp'),
('whatsNew/7.webp'),
('whatsNew/8.webp');

-- 3. Table for Offers Page
CREATE TABLE IF NOT EXISTS offers_page (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    backgroundImage VARCHAR(255),
    title VARCHAR(255),
    couponCode VARCHAR(50)
);

INSERT INTO offers_page (backgroundImage, title, couponCode) VALUES
('offerPage/1.png', 'Save up to Rs. 300 in AP, Telangana routes', 'SUPERHIT'),
('offerPage/2.png', 'Save up to Rs 300 on Karnataka,Tamil Nadu, Kerala routes', 'CASH300'),
('offerPage/3.png', 'Save up to Rs 500 on IDFC FIRST Bank Credit cards', 'IDFC500'),
('offerPage/4.png', 'Save up to 500 with HDFC Bank credit cards', 'HDFC500'),
('offerPage/5.png', 'Save up to Rs. 500 with ICICI Bank Net Banking', 'ICICINB500'),
('offerPage/6.png', 'Save upto Rs 200 with AU Bank Credit Cards', 'AUBUS200'),
('offerPage/7.png', 'Save up to Rs 200 on Primo operators.', 'PRIMODAY'),
('offerPage/8.png', 'Save up to Rs 500 on bus tickets', 'RED500'),
('offerPage/9.png', 'Enjoy 10% off on Karnataka routes.', 'NAMMA101'),
('offerPage/10.png', 'Save up to Rs 300 on Chartered Bus', 'CHARTED15');

-- 4. Table for Transport Results (Buses and Trains)
CREATE TABLE IF NOT EXISTS transport_results (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    type ENUM('BUS', 'TRAIN'),
    fromLocation VARCHAR(255),
    toLocation VARCHAR(255),
    journeyDate DATE,
    companyName VARCHAR(255),
    model VARCHAR(255),
    isAc BOOLEAN,
    isSeater BOOLEAN,
    isSleeper BOOLEAN,
    isDirect BOOLEAN,
    rating DECIMAL(3, 1),
    totalNoOfRatings INT,
    departureTime TIME,
    arrivalTime TIME,
    arrivalDate DATE,
    duration VARCHAR(50),
    price DECIMAL(10, 2),
    noOfSingleSeatsFree INT,
    noOfSleepersFree INT,
    tags JSON
);

-- Insertion for Bus Results (Adding location and date)
INSERT INTO transport_results (type, fromLocation, toLocation, journeyDate, companyName, model, isAc, isSeater, isSleeper, isDirect, rating, totalNoOfRatings, departureTime, arrivalTime, duration, price, noOfSingleSeatsFree, noOfSleepersFree, tags) VALUES
('BUS', 'Delhi', 'Lucknow', '2026-04-01', 'PTC-SkyBus', 'Bharat Benz', 1, 1, 1, 1, 4.8, 630, '23:15:00', '07:30:00', '8h 15m', 529.00, 5, 25, '["New Bus", "On Time", "Highly rated by women"]'),
('BUS', 'Delhi', 'Lucknow', '2026-04-01', 'Zingbus', 'Volvo B11R', 1, 0, 1, 1, 4.5, 420, '21:00:00', '05:30:00', '8h 30m', 750.00, 2, 15, '["Water Bottle", "Blanket", "Live Tracking"]'),
('BUS', 'Mumbai', 'Pune', '2026-04-01', 'VRL Travels', 'Scania Multi-Axle', 1, 1, 0, 0, 4.2, 850, '18:45:00', '03:15:00', '8h 30m', 450.00, 10, 0, '["Experienced Driver", "Clean", "CCTV"]'),
('BUS', 'Delhi', 'Lucknow', '2026-04-01', 'IntrCity SmartBus', 'Volvo', 1, 1, 1, 1, 4.6, 1200, '22:30:00', '06:45:00', '8h 15m', 899.00, 4, 20, '["Toilet", "Lounge Access", "WIFI"]'),
('BUS', 'Mumbai', 'Pune', '2026-04-01', 'SRS Travels', 'Ashok Leyland', 0, 1, 1, 1, 3.8, 310, '20:00:00', '04:30:00', '8h 30m', 350.00, 8, 12, '["Budget", "Multiple Stops"]'),
('BUS', 'Delhi', 'Lucknow', '2026-04-01', 'Orange Travels', 'Volvo Multi-Axle', 1, 0, 1, 1, 4.7, 540, '23:55:00', '08:15:00', '8h 20m', 1100.00, 1, 18, '["Pillow", "Reading Light", "USB Port"]'),
('BUS', 'Bangalore', 'Chennai', '2026-04-01', 'Neeta Travels', 'Mercedes-Benz', 1, 1, 0, 1, 4.0, 670, '16:30:00', '00:45:00', '8h 15m', 600.00, 15, 0, '["Express", "Movie"]'),
('BUS', 'Bangalore', 'Chennai', '2026-04-01', 'Mahasagar Travels', 'Bharat Benz AC', 1, 1, 1, 0, 3.5, 220, '19:15:00', '04:00:00', '8h 45m', 499.00, 6, 10, '["Reliable", "Emergency Contact"]'),
('BUS', 'Bangalore', 'Chennai', '2026-04-01', 'Kallada Travels', 'Scania', 1, 1, 1, 1, 4.3, 480, '22:00:00', '06:15:00', '8h 15m', 850.00, 3, 22, '["GPS", "Premium", "Water"]'),
('BUS', 'Mumbai', 'Pune', '2026-04-01', 'Greenline Travels', 'Volvo Hybrid', 1, 1, 0, 1, 4.4, 390, '15:00:00', '23:30:00', '8h 30m', 650.00, 12, 0, '["Eco-friendly", "Spacious", "Snacks"]');

-- Insertion for Train Results (Adding location and date)
INSERT INTO transport_results (type, fromLocation, toLocation, journeyDate, companyName, model, isAc, isSeater, isSleeper, isDirect, rating, totalNoOfRatings, departureTime, arrivalTime, duration, price, noOfSingleSeatsFree, noOfSleepersFree, tags) VALUES
('TRAIN', 'Delhi', 'Lucknow', '2026-04-01', 'Rajdhani Express', 'Superfast AC', 1, 1, 1, 1, 4.9, 2500, '16:00:00', '22:00:00', '6h 00m', 1200.00, 50, 120, '["Food Included", "On Time", "Clean"]'),
('TRAIN', 'Delhi', 'Lucknow', '2026-04-01', 'Shatabdi Express', 'Chair Car AC', 1, 1, 0, 1, 4.7, 1800, '06:15:00', '12:45:00', '6h 30m', 950.00, 80, 0, '["Fast", "Breakfast", "New Coaches"]'),
('TRAIN', 'Delhi', 'Lucknow', '2026-04-01', 'Duronto Express', 'Non-stop AC', 1, 0, 1, 1, 4.6, 1100, '20:30:00', '03:00:00', '6h 30m', 1100.00, 0, 90, '["No Halts", "Priority", "Quiet"]'),
('TRAIN', 'Mumbai', 'Pune', '2026-04-01', 'Garib Rath', 'Economy AC', 1, 0, 1, 0, 4.0, 900, '21:45:00', '05:15:00', '7h 30m', 600.00, 0, 45, '["Pocket Friendly", "Bedding Provided"]'),
('TRAIN', 'Mumbai', 'Pune', '2026-04-01', 'Sampark Kranti', 'Superfast Express', 0, 1, 1, 0, 4.2, 1300, '14:20:00', '22:50:00', '8h 30m', 450.00, 100, 200, '["Budget", "Good Connectivity"]'),
('TRAIN', 'Mumbai', 'Pune', '2026-04-01', 'Tejas Express', 'Corporate AC', 1, 1, 0, 1, 4.8, 750, '08:30:00', '15:00:00', '6h 30m', 1500.00, 40, 0, '["Infotainment", "Premium Food", "CCTV"]'),
('TRAIN', 'Bangalore', 'Chennai', '2026-04-01', 'Humsafar Express', 'Premium 3AC', 1, 0, 1, 1, 4.4, 600, '22:15:00', '06:45:00', '8h 30m', 1050.00, 0, 75, '["Modern", "Mobile Charging", "GPS"]'),
('TRAIN', 'Bangalore', 'Chennai', '2026-04-01', 'Gatiman Express', 'High Speed AC', 1, 1, 0, 1, 4.9, 400, '08:10:00', '09:50:00', '1h 40m', 800.00, 60, 0, '["Fastest in India", "Hostesses", "Wifi"]'),
('TRAIN', 'Bangalore', 'Chennai', '2026-04-01', 'Vande Bharat', 'Next Gen AC', 1, 1, 0, 1, 4.9, 1500, '06:00:00', '14:00:00', '8h 00m', 1600.00, 120, 0, '["Made in India", "Rotating Seats", "Auto Doors"]'),
('TRAIN', 'Mumbai', 'Pune', '2026-04-01', 'Jan Shatabdi', 'Intercity Express', 0, 1, 0, 0, 3.9, 2100, '12:00:00', '19:30:00', '7h 30m', 300.00, 150, 0, '["Frequent", "Affordable", "Daily"]');
