-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Hôte : mysql:3306
-- Généré le : mer. 08 oct. 2025 à 10:59
-- Version du serveur : 8.0.42
-- Version de PHP : 8.2.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `entreprise_manager`
--

-- --------------------------------------------------------

--
-- Structure de la table `attendances`
--

CREATE TABLE `attendances` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `employeeId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payRunId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `date` datetime(3) NOT NULL,
  `type` enum('PRESENCE','ABSENCE_JUSTIFIEE','ABSENCE_INJUSTIFIEE','CONGE','MALADIE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `hours` double DEFAULT NULL,
  `isPresent` tinyint(1) NOT NULL DEFAULT '0',
  `notes` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `attendances`
--

INSERT INTO `attendances` (`id`, `employeeId`, `payRunId`, `date`, `type`, `hours`, `isPresent`, `notes`, `createdAt`, `updatedAt`) VALUES
('cmg9ex8vp000xtpw5hhlx86qs', 'cmg7v7aoz0009tp6dxx480djr', 'cmgaogs3r0003tpfld8i47g4t', '2025-10-06 00:00:00.000', 'PRESENCE', 8, 1, '', '2025-10-02 12:49:48.854', '2025-10-03 10:32:17.184'),
('cmg9ex8vu000ztpw5mq92kr6u', 'cmg7v7aoz0009tp6dxx480djr', 'cmgaogs3r0003tpfld8i47g4t', '2025-10-07 00:00:00.000', 'PRESENCE', 8, 1, '', '2025-10-02 12:49:48.859', '2025-10-03 10:32:24.617'),
('cmg9ex8vz0011tpw5h3m11suq', 'cmg7v7aoz0009tp6dxx480djr', 'cmgaogs3r0003tpfld8i47g4t', '2025-10-08 00:00:00.000', 'PRESENCE', 8, 1, '', '2025-10-02 12:49:48.863', '2025-10-03 10:33:19.367'),
('cmg9ex8w30013tpw5ne4yz4pd', 'cmg7v7aoz0009tp6dxx480djr', 'cmgaogs3r0003tpfld8i47g4t', '2025-10-09 00:00:00.000', 'PRESENCE', 8, 1, '', '2025-10-02 12:49:48.868', '2025-10-03 10:33:29.856'),
('cmg9ex8w90015tpw5e0cnuxyi', 'cmg7v7aoz0009tp6dxx480djr', 'cmgaogs3r0003tpfld8i47g4t', '2025-10-10 00:00:00.000', 'PRESENCE', 8, 1, '', '2025-10-02 12:49:48.874', '2025-10-03 10:33:41.357'),
('cmgaoo42i0009tpfl0ud4hlvw', 'cmg7v7aoz0009tp6dxx480djr', 'cmgaogs3r0003tpfld8i47g4t', '2025-10-03 00:00:00.000', 'PRESENCE', NULL, 1, '', '2025-10-03 10:10:25.051', '2025-10-03 10:15:37.432'),
('cmgapfukd000ftpflq3vbz6m8', 'cmg7v7aoz0009tp6dxx480djr', 'cmgaogs3r0003tpfld8i47g4t', '2025-10-04 00:00:00.000', 'PRESENCE', NULL, 1, '', '2025-10-03 10:31:59.102', '2025-10-03 10:31:59.102'),
('cmgapg1ql000htpflyclqb0m9', 'cmg7v7aoz0009tp6dxx480djr', 'cmgaogs3r0003tpfld8i47g4t', '2025-10-05 00:00:00.000', 'PRESENCE', NULL, 1, '', '2025-10-03 10:32:08.397', '2025-10-03 10:32:08.397'),
('cmgapicwa000jtpflcf3mk4yj', 'cmg7v7aoz0009tp6dxx480djr', 'cmgaogs3r0003tpfld8i47g4t', '2025-10-11 00:00:00.000', 'PRESENCE', NULL, 1, '', '2025-10-03 10:33:56.170', '2025-10-03 10:33:56.170'),
('cmgapik3y000ltpfldr7uds7g', 'cmg7v7aoz0009tp6dxx480djr', 'cmgaogs3r0003tpfld8i47g4t', '2025-10-12 00:00:00.000', 'PRESENCE', NULL, 1, '', '2025-10-03 10:34:05.518', '2025-10-03 10:34:05.518'),
('cmgaplniq000xtpflaebtnh5a', 'cmgap0hrq000btpfljx9zln4i', 'cmgaogs3r0003tpfld8i47g4t', '2025-10-03 00:00:00.000', 'PRESENCE', 8, 1, '', '2025-10-03 10:36:29.907', '2025-10-03 10:36:29.907'),
('cmgapm3bq000ztpfl3hsjzuq1', 'cmgap0hrq000btpfljx9zln4i', 'cmgaogs3r0003tpfld8i47g4t', '2025-10-06 00:00:00.000', 'PRESENCE', 5, 1, '', '2025-10-03 10:36:50.390', '2025-10-03 10:36:50.390'),
('cmgapme5t0011tpflkatg5m7u', 'cmgap0hrq000btpfljx9zln4i', 'cmgaogs3r0003tpfld8i47g4t', '2025-10-07 00:00:00.000', 'PRESENCE', 5, 1, '', '2025-10-03 10:37:04.433', '2025-10-03 10:37:04.433'),
('cmgf31h3f0009tptt1owzwq7y', 'cmgf2zb170001tptt1d4ljfwl', 'cmgf30i0q0003tpttz0d9g23q', '2029-11-07 00:00:00.000', 'PRESENCE', 5, 1, '', '2025-10-06 12:03:47.787', '2025-10-06 12:04:19.455'),
('cmgf31m5a000btptt5ndsigk8', 'cmgf2zb170001tptt1d4ljfwl', 'cmgf30i0q0003tpttz0d9g23q', '2029-11-08 00:00:00.000', 'PRESENCE', 5, 1, '', '2025-10-06 12:03:54.334', '2025-10-06 12:04:11.875'),
('cmgf31q16000dtpttiqlpu8ij', 'cmgf2zb170001tptt1d4ljfwl', 'cmgf30i0q0003tpttz0d9g23q', '2029-11-09 00:00:00.000', 'PRESENCE', 8, 1, '', '2025-10-06 12:03:59.371', '2025-10-06 12:04:03.440'),
('cmgf4pigy000htpttqm0618m7', 'cmgf2zb170001tptt1d4ljfwl', 'cmgf30i0q0003tpttz0d9g23q', '2025-10-06 00:00:00.000', 'PRESENCE', NULL, 1, '', '2025-10-06 12:50:28.930', '2025-10-06 14:29:48.829'),
('cmggcdc6w0009tp8g2yns98my', 'cmgf2zb170001tptt1d4ljfwl', 'cmgf30i0q0003tpttz0d9g23q', '2025-10-07 00:00:00.000', 'PRESENCE', NULL, 1, '', '2025-10-07 09:12:44.024', '2025-10-07 10:22:13.165'),
('cmggky00a000utp00v257zel5', 'cmggkw1kb000atp00p2436h6m', 'cmggq1wx3002atp00u8f01jqk', '2025-10-07 00:00:00.000', 'ABSENCE_INJUSTIFIEE', 8, 0, '', '2025-10-07 13:12:44.938', '2025-10-07 15:37:57.993'),
('cmggky16m000wtp00gkwy1jcz', 'cmggkvgj50008tp00qc4tlsk7', 'cmggkwyjk000ctp00y5ox2262', '2025-10-07 00:00:00.000', 'PRESENCE', NULL, 1, '', '2025-10-07 13:12:46.463', '2025-10-07 13:12:46.463'),
('cmggkya9x000ytp00dsgj2913', 'cmggkw1kb000atp00p2436h6m', 'cmggkwyjk000ctp00y5ox2262', '2025-10-08 00:00:00.000', 'PRESENCE', 8, 1, '', '2025-10-07 13:12:58.245', '2025-10-07 13:13:18.234'),
('cmggkyaxx0010tp00nvdswnqs', 'cmggkvgj50008tp00qc4tlsk7', 'cmggkwyjk000ctp00y5ox2262', '2025-10-08 00:00:00.000', 'PRESENCE', NULL, 1, '', '2025-10-07 13:12:59.109', '2025-10-07 13:12:59.109'),
('cmggkye9n0012tp004s792njr', 'cmggkw1kb000atp00p2436h6m', 'cmggkwyjk000ctp00y5ox2262', '2025-10-09 00:00:00.000', 'PRESENCE', 8, 1, '', '2025-10-07 13:13:03.419', '2025-10-07 13:13:09.388'),
('cmggkyjo60014tp00c488b5xu', 'cmggkvgj50008tp00qc4tlsk7', 'cmggkwyjk000ctp00y5ox2262', '2025-10-09 00:00:00.000', 'PRESENCE', NULL, 1, '', '2025-10-07 13:13:10.423', '2025-10-07 13:13:10.423'),
('cmggkyx0l0016tp00o9iylvlw', 'cmggkw1kb000atp00p2436h6m', 'cmggkwyjk000ctp00y5ox2262', '2025-10-10 00:00:00.000', 'PRESENCE', 8, 1, '', '2025-10-07 13:13:27.717', '2025-10-07 13:13:30.716'),
('cmggkz0400018tp00kjtf36ku', 'cmggkvgj50008tp00qc4tlsk7', 'cmggkwyjk000ctp00y5ox2262', '2025-10-10 00:00:00.000', 'PRESENCE', NULL, 1, '', '2025-10-07 13:13:31.728', '2025-10-07 13:13:31.728'),
('cmggkz4ef001atp00ssylajx3', 'cmggkw1kb000atp00p2436h6m', 'cmggkwyjk000ctp00y5ox2262', '2025-10-11 00:00:00.000', 'PRESENCE', 8, 1, '', '2025-10-07 13:13:37.287', '2025-10-07 13:13:43.183'),
('cmggkz592001ctp00s7n6y614', 'cmggkvgj50008tp00qc4tlsk7', 'cmggkwyjk000ctp00y5ox2262', '2025-10-11 00:00:00.000', 'PRESENCE', NULL, 1, '', '2025-10-07 13:13:38.390', '2025-10-07 13:13:38.390'),
('cmggl4g3o001wtp00zwjzx3wc', 'cmggkw1kb000atp00p2436h6m', 'cmggl3o6s001etp0054rm5ti1', '2025-09-07 00:00:00.000', 'PRESENCE', 8, 1, '', '2025-10-07 13:17:45.732', '2025-10-07 13:17:49.903'),
('cmggl4kef001ytp00i9043rdh', 'cmggkvgj50008tp00qc4tlsk7', 'cmggl3o6s001etp0054rm5ti1', '2025-09-07 00:00:00.000', 'PRESENCE', NULL, 1, '', '2025-10-07 13:17:51.304', '2025-10-07 13:17:51.304'),
('cmggq6ksw002stp00zpx8o4gh', 'cmggkvgj50008tp00qc4tlsk7', 'cmggq1wx3002atp00u8f01jqk', '2026-01-01 00:00:00.000', 'PRESENCE', NULL, 1, '', '2025-10-07 15:39:23.217', '2025-10-07 15:39:23.217'),
('cmggq6mnx002utp00y2uu8jzv', 'cmggkw1kb000atp00p2436h6m', 'cmggq1wx3002atp00u8f01jqk', '2026-01-01 00:00:00.000', 'PRESENCE', 5, 1, '', '2025-10-07 15:39:25.629', '2025-10-07 15:39:33.376'),
('cmghrfv8y003xtp00uvyhm676', 'cmghr0q8u003btp00cvo5tf5k', 'cmghrewus003jtp001649k2fw', '2025-10-08 00:00:00.000', 'PRESENCE', NULL, 1, '', '2025-10-08 09:02:22.450', '2025-10-08 09:02:22.450'),
('cmghrfxyk003ztp00h6x8c29q', 'cmghr1gwa003dtp001tlwkgtd', 'cmghrewus003jtp001649k2fw', '2025-10-08 00:00:00.000', 'PRESENCE', 5, 1, '', '2025-10-08 09:02:25.964', '2025-10-08 09:02:25.964'),
('cmghrjzwl0041tp00z9pa9cai', 'cmghr1gwa003dtp001tlwkgtd', 'cmghrewus003jtp001649k2fw', '2025-10-09 00:00:00.000', 'ABSENCE_INJUSTIFIEE', NULL, 0, '', '2025-10-08 09:05:35.109', '2025-10-08 09:05:39.663');

-- --------------------------------------------------------

--
-- Structure de la table `companies`
--

CREATE TABLE `companies` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `address` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `phone` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  `logo` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `color` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT '#f97316'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `companies`
--

INSERT INTO `companies` (`id`, `name`, `address`, `phone`, `email`, `createdAt`, `updatedAt`, `logo`, `color`) VALUES
('cmg7v5a6x0005tp6dnzgd10up', 'Aly', 'Mermoz', '756998374', 'aly@gmail.com', '2025-10-01 10:48:25.305', '2025-10-01 10:48:25.305', 'https://res.cloudinary.com/dt7pusjxq/image/upload/v1759315704/company-logos/1759315703057-me%20professionnel.jpeg.jpg', '#dc2626'),
('cmggks1x00000tp00cvpd30gt', 'Orange Digital Center', 'Mermoz Sacre coeur', '761574037', 'odc@gmail.com', '2025-10-07 13:08:07.474', '2025-10-07 13:08:07.474', 'https://res.cloudinary.com/dt7pusjxq/image/upload/v1759842485/company-logos/1759842484788-images.jpg.jpg', '#f97316'),
('cmghqrvym0035tp00a4d6u7dl', 'Breukh', 'thiaroye', '775432434', 'breukh@gmail.com', '2025-10-08 08:43:43.630', '2025-10-08 08:43:43.630', 'https://res.cloudinary.com/dt7pusjxq/image/upload/v1759913023/company-logos/1759913021968-logo.jpeg.jpg', '#D2691E');

-- --------------------------------------------------------

--
-- Structure de la table `employees`
--

CREATE TABLE `employees` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `firstName` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `lastName` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `position` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `contractType` enum('JOURNALIER','FIXE','HONORAIRE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `rate` double NOT NULL,
  `bankDetails` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT '1',
  `companyId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  `qrCodeId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `employees`
--

INSERT INTO `employees` (`id`, `firstName`, `lastName`, `position`, `contractType`, `rate`, `bankDetails`, `isActive`, `companyId`, `createdAt`, `updatedAt`, `qrCodeId`) VALUES
('cmg7v7aoz0009tp6dxx480djr', 'mohamed', 'lo', 'Developpeur', 'JOURNALIER', 1200, 'CBHH23434', 0, 'cmg7v5a6x0005tp6dnzgd10up', '2025-10-01 10:49:59.265', '2025-10-06 12:02:18.563', NULL),
('cmgap0hrq000btpfljx9zln4i', 'modou', 'khoulei ', 'Comptable ', 'HONORAIRE', 1200, 'CBPRERU1323', 0, 'cmg7v5a6x0005tp6dnzgd10up', '2025-10-03 10:20:02.677', '2025-10-06 12:02:15.844', NULL),
('cmgap77qq000dtpfl12tvz05a', 'papa', 'sow', 'Designer ', 'FIXE', 45000, 'CBPTR2344', 1, 'cmg7v5a6x0005tp6dnzgd10up', '2025-10-03 10:25:16.239', '2025-10-07 09:12:20.128', 'cmggcctqv0005tp8gbs7ssaoa'),
('cmgf2zb170001tptt1d4ljfwl', 'mohamed', 'gueye', 'Dev', 'HONORAIRE', 1200, 'CBTR3463467', 1, 'cmg7v5a6x0005tp6dnzgd10up', '2025-10-06 12:02:06.618', '2025-10-07 12:19:11.233', 'cmggj14ag000ftp8g2pbqj2o0'),
('cmggku08z0004tp00jvumjfvm', 'birane', 'wane', 'Coach', 'FIXE', 50000, 'BWEYYWYU377', 1, 'cmggks1x00000tp00cvpd30gt', '2025-10-07 13:09:38.627', '2025-10-07 15:40:39.950', 'cmggq8807002wtp00nkjtl3aa'),
('cmggkulrj0006tp006w2ibbe5', 'Aly ', 'Niang', 'Coach', 'FIXE', 50000, 'CBALT12233', 1, 'cmggks1x00000tp00cvpd30gt', '2025-10-07 13:10:06.511', '2025-10-07 15:40:39.963', 'cmggq880n002ytp00lce2k1hk'),
('cmggkvgj50008tp00qc4tlsk7', 'dominic ', 'lo', 'controller', 'JOURNALIER', 12000, 'CBRI23343', 1, 'cmggks1x00000tp00cvpd30gt', '2025-10-07 13:10:46.384', '2025-10-07 15:40:39.974', 'cmggq880x0030tp00r1kfsyyt'),
('cmggkw1kb000atp00p2436h6m', 'laurent', 'sarr', 'vigile', 'HONORAIRE', 3000, 'CBUU32434', 1, 'cmggks1x00000tp00cvpd30gt', '2025-10-07 13:11:13.643', '2025-10-07 15:40:39.990', 'cmggq881c0032tp00vsa4ssdu'),
('cmghr07zw0039tp00saap39zd', 'naby ', 'niang', 'Developpeur', 'FIXE', 200000, 'CBRUYER123', 1, 'cmghqrvym0035tp00a4d6u7dl', '2025-10-08 08:50:12.476', '2025-10-08 08:50:12.476', NULL),
('cmghr0q8u003btp00cvo5tf5k', 'pape', 'niang', 'Comptable', 'JOURNALIER', 12000, 'CBU3434', 1, 'cmghqrvym0035tp00a4d6u7dl', '2025-10-08 08:50:36.126', '2025-10-08 08:50:36.126', NULL),
('cmghr1gwa003dtp001tlwkgtd', 'aicha ', 'diagne', 'Managere ', 'HONORAIRE', 3000, 'CUHJEUDWEU324', 1, 'cmghqrvym0035tp00a4d6u7dl', '2025-10-08 08:51:10.665', '2025-10-08 08:51:21.262', NULL),
('cmghr86u8003ftp00z7949edx', 'fatou ', 'niang', 'Caissier', 'FIXE', 250000, 'CBIUUIIU234', 0, 'cmghqrvym0035tp00a4d6u7dl', '2025-10-08 08:56:24.222', '2025-10-08 08:58:06.201', NULL);

-- --------------------------------------------------------

--
-- Structure de la table `leaves`
--

CREATE TABLE `leaves` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `employeeId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` enum('ANNUEL','MALADIE','EXCEPTIONNEL','MATERNITE','PATERNITE','SANS_SOLDE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('EN_ATTENTE','APPROUVEE','REFUSEE','ANNULEE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'EN_ATTENTE',
  `startDate` datetime(3) NOT NULL,
  `endDate` datetime(3) NOT NULL,
  `reason` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `notes` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `approvedBy` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `approvedAt` datetime(3) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `payments`
--

CREATE TABLE `payments` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payslipId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `amount` double NOT NULL,
  `method` enum('ESPECES','VIREMENT','ORANGE_MONEY','WAVE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `date` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `receiptPdf` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `payments`
--

INSERT INTO `payments` (`id`, `payslipId`, `amount`, `method`, `date`, `receiptPdf`, `createdAt`, `updatedAt`) VALUES
('cmgapral30015tpfl0xmz7492', 'cmgaom7vd0005tpfl2onwv622', 12000, 'ESPECES', '2025-10-03 10:40:53.079', NULL, '2025-10-03 10:40:53.079', '2025-10-03 10:40:53.079'),
('cmgaprcgu0017tpflytgu31qy', 'cmgapj7dt000ttpfl8db2y9cw', 45000, 'ESPECES', '2025-10-03 10:40:55.518', NULL, '2025-10-03 10:40:55.518', '2025-10-03 10:40:55.518'),
('cmggqcg7l0034tp00lqpiih81', 'cmggq2r8n002ctp00pmn21wox', 50000, 'ESPECES', '2025-10-07 15:43:57.201', NULL, '2025-10-07 15:43:57.201', '2025-10-07 15:43:57.201'),
('cmghryqb60049tp00p744oytz', 'cmghrf8xw003ltp00qktiwpt0', 200000, 'ESPECES', '2025-10-08 09:17:02.514', NULL, '2025-10-08 09:17:02.514', '2025-10-08 09:17:02.514'),
('cmghsmlfc004btp00l0r4c774', 'cmghrf8yt003ptp002vsqq4hn', 12000, 'ESPECES', '2025-10-08 09:35:35.928', NULL, '2025-10-08 09:35:35.928', '2025-10-08 09:35:35.928'),
('cmghsmniv004dtp00k1alz7qm', 'cmghrf8zj003ttp00gu5wqp41', 15000, 'ESPECES', '2025-10-08 09:35:38.647', NULL, '2025-10-08 09:35:38.647', '2025-10-08 09:35:38.647');

-- --------------------------------------------------------

--
-- Structure de la table `payslips`
--

CREATE TABLE `payslips` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `employeeId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payRunId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `gross` double NOT NULL,
  `deductions` double NOT NULL DEFAULT '0',
  `net` double NOT NULL,
  `status` enum('EN_ATTENTE','PAYE','PARTIEL') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'EN_ATTENTE',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `payslips`
--

INSERT INTO `payslips` (`id`, `employeeId`, `payRunId`, `gross`, `deductions`, `net`, `status`, `createdAt`, `updatedAt`) VALUES
('cmgaom7vd0005tpfl2onwv622', 'cmg7v7aoz0009tp6dxx480djr', 'cmgaogs3r0003tpfld8i47g4t', 12000, 0, 12000, 'PAYE', '2025-10-03 10:08:56.665', '2025-10-03 10:40:53.090'),
('cmgapj7cq000ptpflleq0xi4p', 'cmgap0hrq000btpfljx9zln4i', 'cmgaogs3r0003tpfld8i47g4t', 0, 0, 0, 'EN_ATTENTE', '2025-10-03 10:34:35.643', '2025-10-03 10:34:35.643'),
('cmgapj7dt000ttpfl8db2y9cw', 'cmgap77qq000dtpfl12tvz05a', 'cmgaogs3r0003tpfld8i47g4t', 45000, 0, 45000, 'PAYE', '2025-10-03 10:34:35.681', '2025-10-03 10:40:55.532'),
('cmgf30l6z0005tpttf3a99umx', 'cmgf2zb170001tptt1d4ljfwl', 'cmgf30i0q0003tpttz0d9g23q', 21600, 0, 21600, 'EN_ATTENTE', '2025-10-06 12:03:06.443', '2025-10-06 12:04:37.759'),
('cmggkxdjk000etp00ibtxociy', 'cmggku08z0004tp00jvumjfvm', 'cmggkwyjk000ctp00y5ox2262', 50000, 0, 50000, 'EN_ATTENTE', '2025-10-07 13:12:15.824', '2025-10-07 13:12:15.824'),
('cmggkxdle000itp006vd84b0i', 'cmggkulrj0006tp006w2ibbe5', 'cmggkwyjk000ctp00y5ox2262', 50000, 0, 50000, 'EN_ATTENTE', '2025-10-07 13:12:15.890', '2025-10-07 13:12:15.890'),
('cmggkxdmb000mtp000ig6t2km', 'cmggkvgj50008tp00qc4tlsk7', 'cmggkwyjk000ctp00y5ox2262', 0, 0, 0, 'EN_ATTENTE', '2025-10-07 13:12:15.923', '2025-10-07 13:12:15.923'),
('cmggkxdn8000qtp007lcsp728', 'cmggkw1kb000atp00p2436h6m', 'cmggkwyjk000ctp00y5ox2262', 0, 0, 0, 'EN_ATTENTE', '2025-10-07 13:12:15.956', '2025-10-07 13:12:15.956'),
('cmggl3r3p001gtp002okf8jxi', 'cmggku08z0004tp00jvumjfvm', 'cmggl3o6s001etp0054rm5ti1', 50000, 0, 50000, 'EN_ATTENTE', '2025-10-07 13:17:13.333', '2025-10-07 13:17:57.930'),
('cmggl3r55001ktp00b9h1dl9s', 'cmggkulrj0006tp006w2ibbe5', 'cmggl3o6s001etp0054rm5ti1', 50000, 0, 50000, 'EN_ATTENTE', '2025-10-07 13:17:13.385', '2025-10-07 13:17:57.972'),
('cmggl3r69001otp00ybavd2w4', 'cmggkvgj50008tp00qc4tlsk7', 'cmggl3o6s001etp0054rm5ti1', 12000, 0, 12000, 'EN_ATTENTE', '2025-10-07 13:17:13.426', '2025-10-07 13:17:58.017'),
('cmggl3r7g001stp00hb960hdq', 'cmggkw1kb000atp00p2436h6m', 'cmggl3o6s001etp0054rm5ti1', 48000, 0, 48000, 'EN_ATTENTE', '2025-10-07 13:17:13.468', '2025-10-07 13:17:58.060'),
('cmggq2r8n002ctp00pmn21wox', 'cmggku08z0004tp00jvumjfvm', 'cmggq1wx3002atp00u8f01jqk', 50000, 0, 50000, 'PAYE', '2025-10-07 15:36:24.935', '2025-10-07 15:43:57.210'),
('cmggq2r9m002gtp009as6n9ah', 'cmggkulrj0006tp006w2ibbe5', 'cmggq1wx3002atp00u8f01jqk', 50000, 0, 50000, 'EN_ATTENTE', '2025-10-07 15:36:24.970', '2025-10-07 15:36:24.970'),
('cmggq2rak002ktp00w6d6nkp6', 'cmggkvgj50008tp00qc4tlsk7', 'cmggq1wx3002atp00u8f01jqk', 0, 0, 0, 'EN_ATTENTE', '2025-10-07 15:36:25.005', '2025-10-07 15:36:25.005'),
('cmggq2rbg002otp005tnt20c5', 'cmggkw1kb000atp00p2436h6m', 'cmggq1wx3002atp00u8f01jqk', 0, 0, 0, 'EN_ATTENTE', '2025-10-07 15:36:25.036', '2025-10-07 15:36:25.036'),
('cmghrf8xw003ltp00qktiwpt0', 'cmghr07zw0039tp00saap39zd', 'cmghrewus003jtp001649k2fw', 200000, 0, 200000, 'PAYE', '2025-10-08 09:01:53.540', '2025-10-08 09:17:02.522'),
('cmghrf8yt003ptp002vsqq4hn', 'cmghr0q8u003btp00cvo5tf5k', 'cmghrewus003jtp001649k2fw', 12000, 0, 12000, 'PAYE', '2025-10-08 09:01:53.573', '2025-10-08 09:35:35.949'),
('cmghrf8zj003ttp00gu5wqp41', 'cmghr1gwa003dtp001tlwkgtd', 'cmghrewus003jtp001649k2fw', 15000, 0, 15000, 'PAYE', '2025-10-08 09:01:53.600', '2025-10-08 09:35:38.658');

-- --------------------------------------------------------

--
-- Structure de la table `payslip_details`
--

CREATE TABLE `payslip_details` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payslipId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `quantity` double DEFAULT NULL,
  `unitPrice` double DEFAULT NULL,
  `amount` double NOT NULL,
  `type` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `payslip_details`
--

INSERT INTO `payslip_details` (`id`, `payslipId`, `description`, `quantity`, `unitPrice`, `amount`, `type`, `createdAt`, `updatedAt`) VALUES
('cmgapj7c0000ntpflh48y79nv', 'cmgaom7vd0005tpfl2onwv622', 'Salaire journalier', 10, 1200, 12000, 'worked_days', '2025-10-03 10:34:35.616', '2025-10-03 10:34:35.616'),
('cmgapj7d3000rtpfl7hbm0fci', 'cmgapj7cq000ptpflleq0xi4p', 'Salaire horaire', 0, 1200, 0, 'worked_hours', '2025-10-03 10:34:35.655', '2025-10-03 10:34:35.655'),
('cmgapj7e3000vtpflbk7jy2gy', 'cmgapj7dt000ttpfl8db2y9cw', 'Salaire mensuel de base', 1, 45000, 45000, 'base_salary', '2025-10-03 10:34:35.691', '2025-10-03 10:34:35.691'),
('cmgf32jo3000ftpttzeys3u8x', 'cmgf30l6z0005tpttf3a99umx', 'Salaire horaire', 18, 1200, 21600, 'worked_hours', '2025-10-06 12:04:37.780', '2025-10-06 12:04:37.780'),
('cmggkxdkl000gtp00436yk3kf', 'cmggkxdjk000etp00ibtxociy', 'Salaire mensuel de base', 1, 50000, 50000, 'base_salary', '2025-10-07 13:12:15.861', '2025-10-07 13:12:15.861'),
('cmggkxdln000ktp00tjuoht0a', 'cmggkxdle000itp006vd84b0i', 'Salaire mensuel de base', 1, 50000, 50000, 'base_salary', '2025-10-07 13:12:15.899', '2025-10-07 13:12:15.899'),
('cmggkxdmj000otp00909t0lnp', 'cmggkxdmb000mtp000ig6t2km', 'Jours travaillés', 0, 12000, 0, 'worked_days', '2025-10-07 13:12:15.931', '2025-10-07 13:12:15.931'),
('cmggkxdni000stp00stj1xkx1', 'cmggkxdn8000qtp007lcsp728', 'Salaire horaire', 0, 3000, 0, 'worked_hours', '2025-10-07 13:12:15.967', '2025-10-07 13:12:15.967'),
('cmggl4piz0020tp00marv0ri1', 'cmggl3r3p001gtp002okf8jxi', 'Salaire mensuel de base', 1, 50000, 50000, 'base_salary', '2025-10-07 13:17:57.948', '2025-10-07 13:17:57.948'),
('cmggl4pk40022tp007o89m98f', 'cmggl3r55001ktp00b9h1dl9s', 'Salaire mensuel de base', 1, 50000, 50000, 'base_salary', '2025-10-07 13:17:57.988', '2025-10-07 13:17:57.988'),
('cmggl4plc0024tp00l1l44ggq', 'cmggl3r69001otp00ybavd2w4', 'Jours travaillés', 1, 12000, 12000, 'worked_days', '2025-10-07 13:17:58.033', '2025-10-07 13:17:58.033'),
('cmggl4pmm0026tp00vv1tambb', 'cmggl3r7g001stp00hb960hdq', 'Salaire horaire', 16, 3000, 48000, 'worked_hours', '2025-10-07 13:17:58.079', '2025-10-07 13:17:58.079'),
('cmggq2r8x002etp003perxt4p', 'cmggq2r8n002ctp00pmn21wox', 'Salaire mensuel de base', 1, 50000, 50000, 'base_salary', '2025-10-07 15:36:24.946', '2025-10-07 15:36:24.946'),
('cmggq2r9u002itp00o4ywqavx', 'cmggq2r9m002gtp009as6n9ah', 'Salaire mensuel de base', 1, 50000, 50000, 'base_salary', '2025-10-07 15:36:24.978', '2025-10-07 15:36:24.978'),
('cmggq2ras002mtp00r0jsum35', 'cmggq2rak002ktp00w6d6nkp6', 'Jours travaillés', 0, 12000, 0, 'worked_days', '2025-10-07 15:36:25.013', '2025-10-07 15:36:25.013'),
('cmggq2rbo002qtp00knip52w7', 'cmggq2rbg002otp005tnt20c5', 'Salaire horaire', 0, 3000, 0, 'worked_hours', '2025-10-07 15:36:25.044', '2025-10-07 15:36:25.044'),
('cmghrni2m0043tp00nxwgmypw', 'cmghrf8xw003ltp00qktiwpt0', 'Salaire mensuel de base', 1, 200000, 200000, 'base_salary', '2025-10-08 09:08:18.622', '2025-10-08 09:08:18.622'),
('cmghrni3h0045tp00airop0wi', 'cmghrf8yt003ptp002vsqq4hn', 'Jours travaillés', 1, 12000, 12000, 'worked_days', '2025-10-08 09:08:18.654', '2025-10-08 09:08:18.654'),
('cmghrni4g0047tp00aogw4p0y', 'cmghrf8zj003ttp00gu5wqp41', 'Salaire horaire', 5, 3000, 15000, 'worked_hours', '2025-10-08 09:08:18.688', '2025-10-08 09:08:18.688');

-- --------------------------------------------------------

--
-- Structure de la table `pay_runs`
--

CREATE TABLE `pay_runs` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `period` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` enum('BROUILLON','APPROUVE','CLOTURE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'BROUILLON',
  `companyId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  `endDate` datetime(3) DEFAULT NULL,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `startDate` datetime(3) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `pay_runs`
--

INSERT INTO `pay_runs` (`id`, `period`, `status`, `companyId`, `createdAt`, `updatedAt`, `endDate`, `name`, `startDate`) VALUES
('cmgaogs3r0003tpfld8i47g4t', NULL, 'BROUILLON', 'cmg7v5a6x0005tp6dnzgd10up', '2025-10-03 10:04:42.951', '2025-10-03 10:04:42.951', '2025-10-31 00:00:00.000', 'premiere cycle ', '2025-10-03 00:00:00.000'),
('cmgf30i0q0003tpttz0d9g23q', NULL, 'BROUILLON', 'cmg7v5a6x0005tp6dnzgd10up', '2025-10-06 12:03:02.331', '2025-10-06 12:03:02.331', '2029-12-14 00:00:00.000', 'test 233', '2029-11-07 00:00:00.000'),
('cmggkwyjk000ctp00y5ox2262', NULL, 'APPROUVE', 'cmggks1x00000tp00cvpd30gt', '2025-10-07 13:11:56.385', '2025-10-07 13:12:37.076', '2025-10-31 00:00:00.000', 'octobre 2025', '2025-10-01 00:00:00.000'),
('cmggl3o6s001etp0054rm5ti1', NULL, 'BROUILLON', 'cmggks1x00000tp00cvpd30gt', '2025-10-07 13:17:09.556', '2025-10-07 13:17:09.556', '2025-09-30 00:00:00.000', 'septembre 2025', '2025-09-01 00:00:00.000'),
('cmggq1wx3002atp00u8f01jqk', NULL, 'BROUILLON', 'cmggks1x00000tp00cvpd30gt', '2025-10-07 15:35:45.639', '2025-10-07 15:35:45.639', '2026-01-31 00:00:00.000', 'cycle', '2026-01-01 00:00:00.000'),
('cmghrewus003jtp001649k2fw', NULL, 'BROUILLON', 'cmghqrvym0035tp00a4d6u7dl', '2025-10-08 09:01:37.876', '2025-10-08 09:01:37.876', '2025-10-31 00:00:00.000', 'cycle 1', '2025-10-01 00:00:00.000');

-- --------------------------------------------------------

--
-- Structure de la table `qr_codes`
--

CREATE TABLE `qr_codes` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `employeeId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `data` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiresAt` datetime(3) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `qr_codes`
--

INSERT INTO `qr_codes` (`id`, `employeeId`, `data`, `expiresAt`, `createdAt`, `updatedAt`) VALUES
('cmgfamcnd0001tpnn7fsadkwx', 'cmgf2zb170001tptt1d4ljfwl', '{\"employeeId\":\"cmgf2zb170001tptt1d4ljfwl\",\"code\":\"524c374dc9619df0802d896471bb787b\",\"timestamp\":1759764959111,\"expiresAt\":1762356959111}', '2025-11-05 15:35:59.111', '2025-10-06 15:35:59.113', '2025-10-06 15:35:59.113'),
('cmggcctqv0005tp8gbs7ssaoa', 'cmgap77qq000dtpfl12tvz05a', '{\"employeeId\":\"cmgap77qq000dtpfl12tvz05a\",\"code\":\"1170290d5e56120afb427efdd9c72c7e\",\"timestamp\":1759828340118,\"expiresAt\":1762420340118}', '2025-11-06 09:12:20.118', '2025-10-07 09:12:20.119', '2025-10-07 09:12:20.119'),
('cmggj14ag000ftp8g2pbqj2o0', 'cmgf2zb170001tptt1d4ljfwl', '{\"employeeId\":\"cmgf2zb170001tptt1d4ljfwl\",\"code\":\"45e6fd5fe07a948bc4c5ab6ca5eea380\",\"timestamp\":1759839551223,\"expiresAt\":1762431551223}', '2025-11-06 12:19:11.223', '2025-10-07 12:19:11.224', '2025-10-07 12:19:11.224'),
('cmggq8807002wtp00nkjtl3aa', 'cmggku08z0004tp00jvumjfvm', '{\"employeeId\":\"cmggku08z0004tp00jvumjfvm\",\"code\":\"9479b07a84815e1d672f90b975cb7742\",\"timestamp\":1759851639942,\"expiresAt\":1762443639942}', '2025-11-06 15:40:39.942', '2025-10-07 15:40:39.943', '2025-10-07 15:40:39.943'),
('cmggq880n002ytp00lce2k1hk', 'cmggkulrj0006tp006w2ibbe5', '{\"employeeId\":\"cmggkulrj0006tp006w2ibbe5\",\"code\":\"8b1913aa98d41989b69b082c33c38494\",\"timestamp\":1759851639958,\"expiresAt\":1762443639958}', '2025-11-06 15:40:39.958', '2025-10-07 15:40:39.959', '2025-10-07 15:40:39.959'),
('cmggq880x0030tp00r1kfsyyt', 'cmggkvgj50008tp00qc4tlsk7', '{\"employeeId\":\"cmggkvgj50008tp00qc4tlsk7\",\"code\":\"d4e8429e7ccc1314859a26c7ea21ad16\",\"timestamp\":1759851639969,\"expiresAt\":1762443639969}', '2025-11-06 15:40:39.969', '2025-10-07 15:40:39.970', '2025-10-07 15:40:39.970'),
('cmggq881c0032tp00vsa4ssdu', 'cmggkw1kb000atp00p2436h6m', '{\"employeeId\":\"cmggkw1kb000atp00p2436h6m\",\"code\":\"1f19b5bcd0debb2fb3fbac16d4fd8059\",\"timestamp\":1759851639983,\"expiresAt\":1762443639983}', '2025-11-06 15:40:39.983', '2025-10-07 15:40:39.984', '2025-10-07 15:40:39.984');

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('SUPER_ADMIN','ADMIN','CAISSIER','EMPLOYEE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `companyId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `email`, `password`, `role`, `companyId`, `createdAt`, `updatedAt`) VALUES
('cmg4g38ey0000tpzg2v8vn40d', 'super@test.com', '$2b$10$LfIyQRFMSODCdl75LL1PiOxZEGUdqQuu8OhHswwj.zjCkPlAwxQQ.', 'SUPER_ADMIN', NULL, '2025-09-29 01:23:36.923', '2025-09-29 01:23:36.923'),
('cmg7v5aaj0007tp6dvjf2j49p', 'alyadmin@gmail.com', '$2b$10$MGbXg0rwOMEUN2tSSbYYZun4oNxPMdQ1DsoD2HA5HWROmUnTHvpAW', 'ADMIN', 'cmg7v5a6x0005tp6dnzgd10up', '2025-10-01 10:48:25.432', '2025-10-01 10:48:25.432'),
('cmgapqmtu0013tpfl8slqmy1t', 'alycaisier@gmail.com', '$2b$10$ts4Ev1PRcD04ljY8YY8PNu3m4A5AbbW4iIVuh1JVT7hECOwXZn.0q', 'CAISSIER', 'cmg7v5a6x0005tp6dnzgd10up', '2025-10-03 10:40:22.290', '2025-10-03 10:40:22.290'),
('cmggks2050002tp00lldm1fpn', 'ousseynousane@gmail.com', '$2b$10$.uOVM5.KIgoEqMjBJ1APP.bepugxVzvgBGR/s9cIzM2VmYAUoQK7S', 'ADMIN', 'cmggks1x00000tp00cvpd30gt', '2025-10-07 13:08:07.589', '2025-10-07 13:08:07.589'),
('cmggl5jts0028tp00lasrk3l6', 'caisierodc@gmail.com', '$2b$10$PX3bYQatmhepGf4dXsHcNedEsNYXZaWs0rb55R2YNadpYrLDTi2QW', 'CAISSIER', 'cmggks1x00000tp00cvpd30gt', '2025-10-07 13:18:37.215', '2025-10-07 13:18:37.215'),
('cmghqrw0z0037tp003o3blgfl', 'aly@breukh.org', '$2b$10$8yLkdxUw/xjfxn5IsLdjT.1S73VbHg.Ws.If4e8KrozRig2v96g.O', 'ADMIN', 'cmghqrvym0035tp00a4d6u7dl', '2025-10-08 08:43:43.714', '2025-10-08 08:43:43.714'),
('cmghr8y7r003htp00t222ikhf', 'caisierbreukh@gmail.com', '$2b$10$S1UQeNdIAWXpjXKIwBoKH.ICPVMV/nSzNjZaDXZwx2IBK/qJbYTgK', 'CAISSIER', 'cmghqrvym0035tp00a4d6u7dl', '2025-10-08 08:56:59.702', '2025-10-08 08:56:59.702');

-- --------------------------------------------------------

--
-- Structure de la table `_prisma_migrations`
--

CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `checksum` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `logs` text COLLATE utf8mb4_unicode_ci,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `applied_steps_count` int UNSIGNED NOT NULL DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `_prisma_migrations`
--

INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `logs`, `rolled_back_at`, `started_at`, `applied_steps_count`) VALUES
('1d61f25c-0207-413d-acda-01087040d71b', '08113978c5a2ef5645824bd743a8432b2c1263f8ec984337904ce40e6c83e3d3', '2025-10-02 11:16:17.278', '20251002111616_add_attendance_and_payroll_features', NULL, NULL, '2025-10-02 11:16:16.763', 1),
('3f6c0fd0-7aa8-4f00-9a89-aa691ddcbb29', '3e6ba1fd908e7f5d198f43b122f2d0505a4bb18718322193c521e7aec8d0a0fd', '2025-09-29 09:48:46.343', '20250929094846_add_logo_to_company', NULL, NULL, '2025-09-29 09:48:46.309', 1),
('5bd788fb-f28d-402e-a2d0-6eb57ca230b4', '46f9c6e660574b46916d90ca1ac10430d7db365f5cbe1948a842b32e65fe5a7f', '2025-09-29 01:22:52.423', '20250929012251_init', NULL, NULL, '2025-09-29 01:22:51.720', 1),
('8fc79bfb-c6ba-44c1-a818-d26ce3a55351', '2e76268ceef5c7d859d71a01f10b5175982d0b919ef7d9d709ab44ab13a74c38', '2025-09-30 10:33:19.759', '20250930103319_add_color_to_company', NULL, NULL, '2025-09-30 10:33:19.717', 1),
('b48b2d4d-4a23-42df-a4b6-28bf069d9f9e', 'd3eef1dce1beb8277d36ead2d3b8326bed97bac87317f0b6f2c98a1b2c79b64d', '2025-10-06 11:26:21.307', '20251006112621_add_leave_and_qr_features', NULL, NULL, '2025-10-06 11:26:21.124', 1);

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `attendances`
--
ALTER TABLE `attendances`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `attendances_employeeId_date_key` (`employeeId`,`date`),
  ADD KEY `attendances_payRunId_fkey` (`payRunId`);

--
-- Index pour la table `companies`
--
ALTER TABLE `companies`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `employees`
--
ALTER TABLE `employees`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `employees_qrCodeId_key` (`qrCodeId`),
  ADD KEY `employees_companyId_fkey` (`companyId`);

--
-- Index pour la table `leaves`
--
ALTER TABLE `leaves`
  ADD PRIMARY KEY (`id`),
  ADD KEY `leaves_employeeId_fkey` (`employeeId`);

--
-- Index pour la table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `payments_payslipId_fkey` (`payslipId`);

--
-- Index pour la table `payslips`
--
ALTER TABLE `payslips`
  ADD PRIMARY KEY (`id`),
  ADD KEY `payslips_employeeId_fkey` (`employeeId`),
  ADD KEY `payslips_payRunId_fkey` (`payRunId`);

--
-- Index pour la table `payslip_details`
--
ALTER TABLE `payslip_details`
  ADD PRIMARY KEY (`id`),
  ADD KEY `payslip_details_payslipId_fkey` (`payslipId`);

--
-- Index pour la table `pay_runs`
--
ALTER TABLE `pay_runs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pay_runs_companyId_fkey` (`companyId`);

--
-- Index pour la table `qr_codes`
--
ALTER TABLE `qr_codes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `qr_codes_employeeId_fkey` (`employeeId`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_key` (`email`),
  ADD KEY `users_companyId_fkey` (`companyId`);

--
-- Index pour la table `_prisma_migrations`
--
ALTER TABLE `_prisma_migrations`
  ADD PRIMARY KEY (`id`);

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `attendances`
--
ALTER TABLE `attendances`
  ADD CONSTRAINT `attendances_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `employees` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `attendances_payRunId_fkey` FOREIGN KEY (`payRunId`) REFERENCES `pay_runs` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `employees`
--
ALTER TABLE `employees`
  ADD CONSTRAINT `employees_companyId_fkey` FOREIGN KEY (`companyId`) REFERENCES `companies` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `leaves`
--
ALTER TABLE `leaves`
  ADD CONSTRAINT `leaves_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `employees` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_payslipId_fkey` FOREIGN KEY (`payslipId`) REFERENCES `payslips` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `payslips`
--
ALTER TABLE `payslips`
  ADD CONSTRAINT `payslips_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `employees` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `payslips_payRunId_fkey` FOREIGN KEY (`payRunId`) REFERENCES `pay_runs` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `payslip_details`
--
ALTER TABLE `payslip_details`
  ADD CONSTRAINT `payslip_details_payslipId_fkey` FOREIGN KEY (`payslipId`) REFERENCES `payslips` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `pay_runs`
--
ALTER TABLE `pay_runs`
  ADD CONSTRAINT `pay_runs_companyId_fkey` FOREIGN KEY (`companyId`) REFERENCES `companies` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `qr_codes`
--
ALTER TABLE `qr_codes`
  ADD CONSTRAINT `qr_codes_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `employees` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_companyId_fkey` FOREIGN KEY (`companyId`) REFERENCES `companies` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
