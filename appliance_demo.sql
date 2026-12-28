-- Appliance Inventory Management System | MySQL 8+ demo
-- Import once into an empty database. Set DB_NAME to that database.
-- Example: mysql -u YOUR_USER -p ApplianceDemo < appliance_demo.sql
-- Fictional records only. No database is created, selected or dropped here.

CREATE TABLE `User` (
  `UserID` int NOT NULL AUTO_INCREMENT,
  `FirstName` varchar(50) NOT NULL,
  `LastName` varchar(50) NOT NULL,
  `Address` varchar(255) DEFAULT NULL,
  `Mobile` varchar(20) DEFAULT NULL,
  `Email` varchar(50) DEFAULT NULL,
  `Eircode` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`UserID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE `Appliance` (
  `ApplianceID` int NOT NULL AUTO_INCREMENT,
  `UserID` int DEFAULT NULL,
  `ApplianceType` varchar(50) DEFAULT NULL,
  `Brand` varchar(50) DEFAULT NULL,
  `ModelNumber` varchar(50) DEFAULT NULL,
  `SerialNumber` varchar(100) DEFAULT NULL,
  `PurchaseDate` date DEFAULT NULL,
  `WarrantyExpirationDate` date DEFAULT NULL,
  `Cost` int DEFAULT NULL,
  PRIMARY KEY (`ApplianceID`),
  UNIQUE KEY `SerialNumber` (`SerialNumber`),
  KEY `UserID` (`UserID`),
  CONSTRAINT `appliance_ibfk_1` FOREIGN KEY (`UserID`) REFERENCES `User` (`UserID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

START TRANSACTION;
INSERT INTO `User` (`UserID`, `FirstName`, `LastName`, `Address`, `Mobile`, `Email`, `Eircode`) VALUES
  (1, 'Alex', 'Sample', '1 Demo Street', NULL, 'alex@example.com', NULL),
  (2, 'Maya', 'Example', '2 Demo Street', NULL, 'maya@example.com', NULL),
  (3, 'Sam', 'Test', '3 Demo Street', NULL, 'sam@example.com', NULL);

INSERT INTO `Appliance`
  (`ApplianceID`, `UserID`, `ApplianceType`, `Brand`, `ModelNumber`, `SerialNumber`, `PurchaseDate`, `WarrantyExpirationDate`, `Cost`)
VALUES
  (1, 1, 'Fridge', 'Frostline', 'FR-210', 'DEMO-0001', '2025-01-15', '2028-01-15', 549),
  (2, 1, 'Toaster', 'Sunrise', 'TS-100', 'DEMO-0002', '2024-06-02', '2025-06-02', 39),
  (3, 2, 'Phone', 'Orbit', 'P-12', 'DEMO-0003', '2026-03-20', '2028-03-20', 399),
  (4, 3, 'Fridge', 'Frostline', 'FR-210', 'DEMO-0004', '2026-05-01', '2029-05-01', 529);
COMMIT;
