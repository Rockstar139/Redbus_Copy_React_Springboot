-- Script to generate bulk dummy data for the next 15 days
-- Locations: Delhi, Mumbai, Agra, Jaipur, Dehradun
-- 5 BUS and 5 TRAIN records daily

DELIMITER //

CREATE PROCEDURE IF NOT EXISTS GenerateBulkTransportData()
BEGIN
    DECLARE i INT DEFAULT 1;
    DECLARE j INT DEFAULT 1;
    DECLARE k INT DEFAULT 1;
    DECLARE journey_date DATE;
    DECLARE from_loc VARCHAR(100);
    DECLARE to_loc VARCHAR(100);
    DECLARE transport_type VARCHAR(10);
    DECLARE comp_name VARCHAR(100);
    DECLARE bus_model VARCHAR(100);
    DECLARE price_val DECIMAL(10,2);
    DECLARE arr_date DATE;
    DECLARE dep_time TIME;
    DECLARE arr_time TIME;
    DECLARE duration_str VARCHAR(50);
    DECLARE rand_loc_from INT;
    DECLARE rand_loc_to INT;

    -- Starting from tomorrow (Today is 2026-04-01)
    SET journey_date = '2026-04-02';

    WHILE i <= 15 DO
        -- Generate for both BUS and TRAIN
        SET j = 1;
        WHILE j <= 2 DO
            SET transport_type = IF(j = 1, 'BUS', 'TRAIN');
            
            -- 5 records per type per day
            SET k = 1;
            WHILE k <= 5 DO
                -- Randomly pick from and to locations
                SET rand_loc_from = FLOOR(1 + RAND() * 5);
                SET rand_loc_to = FLOOR(1 + RAND() * 5);
                
                -- Ensure from and to are different
                IF rand_loc_from = rand_loc_to THEN
                    SET rand_loc_to = IF(rand_loc_from = 5, 1, rand_loc_from + 1);
                END IF;

                SET from_loc = ELT(rand_loc_from, 'Delhi', 'Mumbai', 'Agra', 'Jaipur', 'Dehradun');
                SET to_loc = ELT(rand_loc_to, 'Delhi', 'Mumbai', 'Agra', 'Jaipur', 'Dehradun');

                -- Randomize transport details
                IF transport_type = 'BUS' THEN
                    SET comp_name = ELT(FLOOR(1 + RAND() * 5), 'Zingbus', 'PTC-SkyBus', 'VRL Travels', 'Orange Travels', 'Neeta Travels');
                    SET bus_model = ELT(FLOOR(1 + RAND() * 3), 'Volvo Multi-Axle', 'Bharat Benz', 'Scania AC');
                    SET price_val = 400 + (RAND() * 800);
                ELSE
                    SET comp_name = ELT(FLOOR(1 + RAND() * 5), 'Rajdhani Express', 'Shatabdi Express', 'Duronto Express', 'Vande Bharat', 'Tejas Express');
                    SET bus_model = ELT(FLOOR(1 + RAND() * 2), 'LHB AC Coach', 'Executive Chair Car');
                    SET price_val = 600 + (RAND() * 1400);
                END IF;

                -- Randomize Timing
                SET dep_time = SEC_TO_TIME(FLOOR(RAND() * 86400));
                SET arr_time = ADDTIME(dep_time, SEC_TO_TIME(FLOOR(18000 + RAND() * 18000))); -- 5 to 10 hours later
                SET arr_date = journey_date;

                IF HOUR(arr_time) >= 24 THEN
                    SET arr_time = SUBTIME(arr_time, '24:00:00');
                    SET arr_date = DATE_ADD(journey_date, INTERVAL 1 DAY);
                END IF;
                SET duration_str = CONCAT(FLOOR(5 + RAND() * 5), 'h ', FLOOR(RAND() * 60), 'm');

                INSERT INTO transport_results (
                    type, fromLocation, toLocation, journeyDate, companyName, model, 
                    isAc, isSeater, isSleeper, isDirect, rating, totalNoOfRatings, 
                    departureTime, arrivalTime,arrivalDate, duration, price, noOfSingleSeatsFree, 
                    noOfSleepersFree, tags
                ) VALUES (
                    transport_type, from_loc, to_loc, journey_date, comp_name, bus_model,
                    1, 1, IF(transport_type = 'BUS', 1, 1), 1, 
                    3.5 + (RAND() * 1.5), FLOOR(100 + RAND() * 2000),
                    dep_time, arr_time, arr_date, duration_str, price_val,
                    FLOOR(RAND() * 10), FLOOR(RAND() * 30),
                    IF(transport_type = 'BUS', 
                       '["Clean", "GPS", "CCTV"]', 
                       '["Punctual", "Food Included", "Charging Point"]')
                );

                SET k = k + 1;
            END WHILE;
            SET j = j + 1;
        END WHILE;
        
        SET journey_date = DATE_ADD(journey_date, INTERVAL 1 DAY);
        SET i = i + 1;
    END WHILE;
END //

DELIMITER ;

-- Execute the procedure
CALL GenerateBulkTransportData();

-- Cleanup (Optional: uncomment if you want to remove the procedure after execution)
-- DROP PROCEDURE GenerateBulkTransportData;
