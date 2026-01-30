-- MariaDB dump 10.19-11.3.2-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: impsegura
-- ------------------------------------------------------
-- Server version	11.3.2-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `cantidades_adhesivos`
--

DROP TABLE IF EXISTS `cantidades_adhesivos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `cantidades_adhesivos` (
  `id_cantidad` int(11) NOT NULL AUTO_INCREMENT,
  `cantidad` int(11) NOT NULL DEFAULT 0,
  `tamano` double NOT NULL DEFAULT 0,
  `fecha_registro` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_cantidad`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cantidades_adhesivos`
--

LOCK TABLES `cantidades_adhesivos` WRITE;
/*!40000 ALTER TABLE `cantidades_adhesivos` DISABLE KEYS */;
INSERT INTO `cantidades_adhesivos` VALUES
(1,294,2,'2025-11-12 20:28:01'),
(2,140,3,'2025-11-12 20:28:01'),
(3,96,3.5,'2025-11-12 20:28:01'),
(4,77,4,'2025-11-12 20:28:01'),
(5,60,4.5,'2025-11-12 20:28:01'),
(6,54,5,'2025-11-12 20:28:01'),
(7,40,5.5,'2025-11-12 20:28:01'),
(8,24,6,'2025-11-12 20:28:01'),
(9,18,6.5,'2025-11-12 20:28:01'),
(10,12,7,'2025-11-12 20:28:01'),
(11,108,2,'2025-11-13 20:25:10'),
(12,48,3,'2025-11-13 20:25:10'),
(13,35,3.5,'2025-11-13 20:25:10'),
(14,24,4,'2025-11-13 20:25:10'),
(15,20,4.5,'2025-11-13 20:25:10'),
(16,15,5,'2025-11-13 20:25:10'),
(17,12,5.5,'2025-11-13 20:25:10'),
(18,12,6,'2025-11-13 20:25:10'),
(19,6,6.5,'2025-11-13 20:25:10'),
(20,6,7,'2025-11-13 20:25:10');
/*!40000 ALTER TABLE `cantidades_adhesivos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cantidades_invitaciones`
--

DROP TABLE IF EXISTS `cantidades_invitaciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `cantidades_invitaciones` (
  `id_cantidad` int(11) NOT NULL AUTO_INCREMENT,
  `cantidad` int(11) NOT NULL DEFAULT 0,
  `tamano` varchar(100) NOT NULL DEFAULT '0',
  `fecha_registro` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_cantidad`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cantidades_invitaciones`
--

LOCK TABLES `cantidades_invitaciones` WRITE;
/*!40000 ALTER TABLE `cantidades_invitaciones` DISABLE KEYS */;
INSERT INTO `cantidades_invitaciones` VALUES
(1,2,'1/2 carta','2025-11-14 22:30:47'),
(2,3,'1/3 carta','2025-11-14 22:30:47'),
(3,4,'1/4 carta','2025-11-14 22:30:47');
/*!40000 ALTER TABLE `cantidades_invitaciones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cantidades_notas`
--

DROP TABLE IF EXISTS `cantidades_notas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `cantidades_notas` (
  `id_cantidad` int(11) NOT NULL AUTO_INCREMENT,
  `cantidad` int(11) NOT NULL DEFAULT 0,
  `fecha_registro` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_cantidad`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cantidades_notas`
--

LOCK TABLES `cantidades_notas` WRITE;
/*!40000 ALTER TABLE `cantidades_notas` DISABLE KEYS */;
INSERT INTO `cantidades_notas` VALUES
(1,2000,'2025-11-04 20:03:58'),
(2,1000,'2025-11-04 20:03:58'),
(3,500,'2025-11-04 20:03:58'),
(4,100,'2025-11-04 20:03:58');
/*!40000 ALTER TABLE `cantidades_notas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `colores`
--

DROP TABLE IF EXISTS `colores`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `colores` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  `hex` varchar(7) NOT NULL,
  `ruta_textura` varchar(255) DEFAULT NULL,
  `tipo` enum('Sólido','Jaspe','Metalizado','Fluorescente','diseños') NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=155 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `colores`
--

LOCK TABLES `colores` WRITE;
/*!40000 ALTER TABLE `colores` DISABLE KEYS */;
INSERT INTO `colores` VALUES
(1,'Beige','#D6D0B4',NULL,'Sólido'),
(2,'Marino','#1E2B5C',NULL,'Sólido'),
(3,'Verde Bosque','#2E3E1E',NULL,'Sólido'),
(4,'Marron','#73001B',NULL,'Sólido'),
(5,'Carbon','#555555',NULL,'Sólido'),
(6,'Chocolate','#5B3A1B',NULL,'Sólido'),
(7,'Royal','#0A2472',NULL,'Sólido'),
(8,'Jade','#058240',NULL,'Sólido'),
(9,'Ladrillo','#7A0A0A',NULL,'Sólido'),
(10,'Olivo','#5A4B1C',NULL,'Sólido'),
(11,'Negro','#000000',NULL,'Sólido'),
(12,'Rojo','#E01B24',NULL,'Sólido'),
(13,'Turquesa','#00A6D6',NULL,'Sólido'),
(14,'Naranja','#FF7B00',NULL,'Sólido'),
(15,'Fucsia','#C2185B',NULL,'Sólido'),
(16,'Ocre','#B24C00',NULL,'Sólido'),
(17,'Morado','#4C2E91',NULL,'Sólido'),
(18,'Lima','#94C11F',NULL,'Sólido'),
(19,'Canario','#FFF59D',NULL,'Sólido'),
(20,'Delfin','#C2C2C2',NULL,'Sólido'),
(21,'Mango','#FFD700',NULL,'Sólido'),
(22,'Coral','#F4A582',NULL,'Sólido'),
(23,'Aqua','#9DD3A8',NULL,'Sólido'),
(24,'Arena','#FFF8DC',NULL,'Sólido'),
(25,'Rosa Pastel','#FFD3D3',NULL,'Sólido'),
(26,'Azul Claro','#B3E5FC',NULL,'Sólido'),
(27,'Platiado','#D0D0D0',NULL,'Sólido'),
(28,'Celeste','#3A6EA5',NULL,'Sólido'),
(29,'Gris Jaspe','#666666','imagenes/colores/gris jaspe.png','Jaspe'),
(30,'Blanco','#FFFFFF',NULL,'Sólido'),
(31,'Gris','#808080',NULL,'Sólido'),
(32,'Royal Jaspe','#0A2472','imagenes/colores/royal jaspe.png','Jaspe'),
(33,'Jade Jaspe','#058240','imagenes/colores/jade jaspe.png','Jaspe'),
(34,'Negro Jaspe','#000000','imagenes/colores/negro jaspe.png','Jaspe'),
(35,'Rojo Jaspe','#E01B24','imagenes/colores/rojo jaspe.png','Jaspe'),
(36,'Marino Jaspe','#1E2B5C','imagenes/colores/marino jaspe.png','Jaspe'),
(37,'Marron Jaspe','#73001B','imagenes/colores/marron jaspe.png','Jaspe'),
(38,'Turquesa Jaspe','#00A6D6','imagenes/colores/turquesa jaspe.png','Jaspe'),
(39,'Fucsia Jaspe','#C2185B','imagenes/colores/fucsia jaspe.png','Jaspe'),
(40,'Rosa Jaspe','#FFD3D3','imagenes/colores/rosa jaspe.png','Jaspe'),
(41,'Indigo Claro','#4169E1','imagenes/colores/indigo claro.png','Jaspe'),
(42,'Azul Cielo','#87CEEB','','Sólido'),
(43,'Azul Francia','#318CE7','','Sólido'),
(44,'Vino','#722F37','','Sólido'),
(45,'Rosa','#FFC0CB','','Sólido'),
(46,'Cobalto','#0047AB','','Sólido'),
(47,'Lavanda','#E6E6FA','','Sólido'),
(48,'Indigo Oscuro','#3F00FF','imagenes/colores/indigo oscuro.png','Jaspe'),
(49,'Kaki','#C3B091',NULL,'Sólido'),
(50,'Verde','#008000',NULL,'Sólido'),
(51,'Amarillo','#FFFF00',NULL,'Sólido'),
(52,'Rosa Mexicano','#E4007C',NULL,'Sólido'),
(53,'Azul','#0000FF',NULL,'Sólido'),
(59,'Fluorescente','#CCFF00','imagenes/bolsas/colores/BMC06.png','Metalizado'),
(60,'Azul ','#0047AB','imagenes/bolsas/colores/BMET01.png','Metalizado'),
(61,'Plata','#C0C0C0','imagenes/bolsas/colores/BMET02.png','Metalizado'),
(62,'Dorado','#FFD700','imagenes/bolsas/colores/BMET03.png','Metalizado'),
(63,'Oro Rosa','#B87333','imagenes/bolsas/colores/BMET04.png','Metalizado'),
(69,'La Leyenda de los Volcanes','#FFFFFF','imagenes/bolsas/diseños/BI01.png','Jaspe'),
(71,'Entre las Flores','#FFFFFF','imagenes/bolsas/diseños/BI02.png','Jaspe'),
(72,'Morenita del Tepeyac','#FFFFFF','imagenes/bolsas/diseños/BI03.png','Jaspe'),
(73,'Frutas Frescas','#FFFFFF','imagenes/bolsas/diseños/BI04.png','Jaspe'),
(74,'Dulce Despertar','#FFFFFF','imagenes/bolsas/diseños/BI05.png','Jaspe'),
(75,'Linda Marchantita','#FFFFFF','imagenes/bolsas/diseños/BI06.png','Jaspe'),
(76,'Al Son del Mariachi','#FFFFFF','imagenes/bolsas/diseños/BI07.png','Jaspe'),
(77,'Noche en Paris','#FFFFFF','imagenes/bolsas/diseños/BI08.png','Jaspe'),
(78,'Sazon Mexicano','#FFFFFF','imagenes/bolsas/diseños/BI09.png','Jaspe'),
(79,'el Sabor del Maiz','#FFFFFF','imagenes/bolsas/diseños/BI10.png','Jaspe'),
(80,'De Flor en Flor','#FFFFFF','imagenes/bolsas/diseños/BI11.png','Jaspe'),
(81,'Rincon Pintoresco','#FFFFFF','imagenes/bolsas/diseños/BMP01.png','Jaspe'),
(82,'Abundancia Para Mi Mesa','#FFFFFF','imagenes/bolsas/diseños/BMP02.png','Jaspe'),
(83,'Paraiso Bajo el Sol','#FFFFFF','imagenes/bolsas/diseños/BMP03.png','Jaspe'),
(84,'Estampa Otoñal','#FFFFFF','imagenes/bolsas/diseños/BMP04.png','Jaspe'),
(85,'Cantos Primaverales','#FFFFFF','imagenes/bolsas/diseños/BMP05.png','Jaspe'),
(86,'Nuevos Amigos en el Rancho','#FFFFFF','imagenes/bolsas/diseños/BMP06.png','Jaspe'),
(87,'Fiesta de Mi Pueblo','#FFFFFF','imagenes/bolsas/diseños/BMP07.png','Jaspe'),
(88,'Nobleza Mexicana','#FFFFFF','imagenes/bolsas/diseños/BMP08.png','Jaspe'),
(89,'Acuarela Floral','#FFFFFF','imagenes/bolsas/diseños/BMP09.png','Jaspe'),
(90,'Encanto de Sabores','#FFFFFF','imagenes/bolsas/diseños/BMP11.png','Jaspe'),
(91,'Pan, Chocolate y Cafe','#FFFFFF','imagenes/bolsas/diseños/BMP12.png','Jaspe'),
(92,'Armonia de Color','#FFFFFF','imagenes/bolsas/diseños/BMP13.png','Jaspe'),
(93,'Bendicion Guadalupana','#FFFFFF','imagenes/bolsas/diseños/BMP14.png','Jaspe'),
(94,'Emblemas de Mi Patria','#FFFFFF','imagenes/bolsas/diseños/BMP15.png','Jaspe'),
(95,'Paris Luminoso','#FFFFFF','imagenes/bolsas/diseños/BMP16.png','Jaspe'),
(96,'Alegria Artesanal','#FFFFFF','imagenes/bolsas/diseños/BMP17.png','Jaspe'),
(97,'Frescura del Dia','#FFFFFF','imagenes/bolsas/diseños/BMP18.png','Jaspe'),
(98,'Regalo Especial','#FFFFFF','imagenes/bolsas/diseños/BMP19.png','Jaspe'),
(99,'Virgen Guadalupana','#FFFFFF','imagenes/bolsas/diseños/BMP20.png','Jaspe'),
(100,'Gorra Gris Oxford','#FFFFFF','imagenes/gorras/Acrilico/Gris Oxford.png','Jaspe'),
(101,'Gorra Roja','#FFFFFF','imagenes/gorras/Acrilico/Rojo.png','Jaspe'),
(102,'Gorra Fiusha','#FFFFFF','imagenes/gorras/Acrilico/Fiusha.png','Jaspe'),
(103,'Gorra Verde Militar','#FFFFFF','imagenes/gorras/Acrilico/Verde Militar.png','Jaspe'),
(104,'Gorra Naranja','#FFFFFF','imagenes/gorras/Acrilico/Naranja.png','Jaspe'),
(105,'Gorra Verde Limon','#FFFFFF','imagenes/gorras/Acrilico/Verde Limon.png','Jaspe'),
(106,'Gorra Verde Bandera','#FFFFFF','imagenes/gorras/Acrilico/Verde Bandera.png','Jaspe'),
(107,'Gorra Azul Rey','#FFFFFF','imagenes/gorras/Acrilico/Azul Rey.png','Jaspe'),
(108,'Gorra Azul Cielo','#FFFFFF','imagenes/gorras/Acrilico/Azul Cielo.png','Jaspe'),
(109,'Gorra Azul Turquesa','#FFFFFF','imagenes/gorras/Acrilico/Azul Turquesa.png','Jaspe'),
(110,'Gorra Amarillo Mango','#FFFFFF','imagenes/gorras/Acrilico/Amarillo Mango.png','Jaspe'),
(111,'Gorra Vino','#FFFFFF','imagenes/gorras/Acrilico/Vino.png','Jaspe'),
(112,'Gorra Caqui','#FFFFFF','imagenes/gorras/Acrilico/Caqui.png','Jaspe'),
(113,'Gorra Morada','#FFFFFF','imagenes/gorras/Acrilico/Morado.png','Jaspe'),
(114,'Gorra Verde Botella','#FFFFFF','imagenes/gorras/Acrilico/Verde botella.png','Jaspe'),
(115,'Gorra Negra','#FFFFFF','imagenes/gorras/Acrilico/Negro.png','Jaspe'),
(116,'Gorra Gris Perla','#FFFFFF','imagenes/gorras/Acrilico/Gris perla.png','Jaspe'),
(117,'Gorra Marino','#FFFFFF','imagenes/gorras/Acrilico/Marino.png','Jaspe'),
(118,'Gorra Rosa Pastel','#FFFFFF','imagenes/gorras/Acrilico/Rosa pastel.png','Jaspe'),
(119,'Gorra Cafe','#FFFFFF','imagenes/gorras/Acrilico/Cafe.png','Jaspe'),
(120,'Gorra Amarillo Canario','#FFFFFF','imagenes/gorras/Acrilico/Amarillo Canario.png','Jaspe'),
(122,'Gorra Malla Gris Perla','#FFFFFF','imagenes/gorras/Malla/Gris Perla.png','Jaspe'),
(123,'Gorra Malla Amarillo Mango','#FFFFFF','imagenes/gorras/Malla/Amarillo Mango.png','Jaspe'),
(124,'Gorra Malla Cafe','#FFFFFF','imagenes/gorras/Malla/Cafe.png','Jaspe'),
(125,'Gorra Malla Azul Rey','#FFFFFF','imagenes/gorras/Malla/Azul Rey.png','Jaspe'),
(126,'Gorra Malla Gris Oxford','#FFFFFF','imagenes/gorras/Malla/Gris Oxford.png','Jaspe'),
(127,'Gorra Malla Lila','#FFFFFF','imagenes/gorras/Malla/Lila.png','Jaspe'),
(128,'Gorra Malla Menta','#FFFFFF','imagenes/gorras/Malla/Menta.png','Jaspe'),
(129,'Gorra Malla Vino','#FFFFFF','imagenes/gorras/Malla/Vino.png','Jaspe'),
(130,'Gorra Malla Verde Militar','#FFFFFF','imagenes/gorras/Malla/Verde Militar.png','Jaspe'),
(131,'Gorra Malla Verde Botella','#FFFFFF','imagenes/gorras/Malla/Verde Botella.png','Jaspe'),
(132,'Gorra Malla Morada','#FFFFFF','imagenes/gorras/Malla/Morada.png','Jaspe'),
(133,'Gorra Malla Amarillo Canario','#FFFFFF','imagenes/gorras/Malla/Amarillo Canario.png','Jaspe'),
(134,'Gorra Malla Amarillo Fosfo','#FFFFFF','imagenes/gorras/Malla/Amarillo Fosfo.png','Jaspe'),
(135,'Gorra Malla Naranja Fosfo','#FFFFFF','imagenes/gorras/Malla/Naranja Fosfo.png','Jaspe'),
(136,'Gorra Malla Rosa Fosfo','#FFFFFF','imagenes/gorras/Malla/Rosa Fosfo.png','Jaspe'),
(137,'Gorra Malla Rosa Pastel','#FFFFFF','imagenes/gorras/Malla/Rosa Pastel.png','Jaspe'),
(138,'Gorra Malla Verde Fosfo','#FFFFFF','imagenes/gorras/Malla/Verde Fosfo.png','Jaspe'),
(139,'Gorra Malla Azul Pastel','#FFFFFF','imagenes/gorras/Malla/Azul Pastel.png','Jaspe'),
(140,'Gorra Malla Blanco','#FFFFFF','imagenes/gorras/Malla/Blanco.png','Jaspe'),
(141,'Gorra Malla Caqui','#FFFFFF','imagenes/gorras/Malla/Caqui.png','Jaspe'),
(142,'Gorra Malla Fiusha','#FFFFFF','imagenes/gorras/Malla/Fiusha.png','Jaspe'),
(143,'Gorra Malla Mamey','#FFFFFF','imagenes/gorras/Malla/Mamey.png','Jaspe'),
(145,'Taza Blanca','#FFFFFF','imagenes/tazas/colores/TAZABL.png','Jaspe'),
(146,'Taza Amarilla','#FFFFFF','imagenes/tazas/colores/TAZAAM.png','Jaspe'),
(147,'Taza Azul Cielo','#FFFFFF','imagenes/tazas/colores/TAZAAC.png','Jaspe'),
(148,'Taza Azul Marino','#FFFFFF','imagenes/tazas/colores/TAZAAZ.png','Jaspe'),
(149,'Taza Naranja','#FFFFFF','imagenes/tazas/colores/TAZANA.png','Jaspe'),
(150,'Taza Negra','#FFFFFF','imagenes/tazas/colores/TAZANE.png','Jaspe'),
(151,'Taza Roja','#FFFFFF','imagenes/tazas/colores/TAZARJ.png','Jaspe'),
(152,'Taza Rosa','#FFFFFF','imagenes/tazas/colores/TAZARS.png','Jaspe'),
(153,'Taza Verde Limon','#FFFFFF','imagenes/tazas/colores/TAZAVL.png','Jaspe'),
(154,'Taza Magica Negra','#FFFFFF','imagenes/tazas/colores/TAZAMG.png','Jaspe');
/*!40000 ALTER TABLE `colores` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `corte`
--

DROP TABLE IF EXISTS `corte`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `corte` (
  `id_corte` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `fecha_registro` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_corte`),
  UNIQUE KEY `nombre` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `corte`
--

LOCK TABLES `corte` WRITE;
/*!40000 ALTER TABLE `corte` DISABLE KEYS */;
INSERT INTO `corte` VALUES
(1,'Sin corte','2025-11-12 20:28:45'),
(2,'Con corte','2025-11-12 20:28:45'),
(3,'Corte especial','2025-11-12 20:28:45');
/*!40000 ALTER TABLE `corte` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_bolsas`
--

DROP TABLE IF EXISTS `disenos_bolsas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_bolsas` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(15) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `tipo_bolsa` enum('Canasta','Con Diseño','Metalizada','Nom Woven','Mochila','Tela Poliester','Pet Nom Woven') NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `dimensiones` varchar(50) DEFAULT NULL COMMENT 'Ej: 30x30 cm',
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_bolsas`
--

LOCK TABLES `disenos_bolsas` WRITE;
/*!40000 ALTER TABLE `disenos_bolsas` DISABLE KEYS */;
INSERT INTO `disenos_bolsas` VALUES
(1,'BCP00','Bolsa de Canasta Asa de Popote','Canasta','imagenes/bolsas/BCP00.png',NULL,'2025-10-21 21:09:46'),
(2,'BCT00','Bolsa de Canasta Asa Tejida','Canasta','imagenes/bolsas/BCT00.png',NULL,'2025-10-21 21:09:46'),
(3,'BMP00','Bolsa Mandadera Plus Con Diseño','Con Diseño','imagenes/bolsas/BMP00.png',NULL,'2025-10-21 21:09:46'),
(4,'BI000','Bolsa Mandadera Ideal Con Diseño','Con Diseño','imagenes/bolsas/BI000.png',NULL,'2025-10-21 21:09:46'),
(5,'BMET0','Bolsa Metalizada','Metalizada','imagenes/bolsas/BMET0.png',NULL,'2025-10-21 21:09:46'),
(6,'BE000','Bolsa Ecológica','Nom Woven','imagenes/bolsas/BE000.png',NULL,'2025-10-21 21:09:46'),
(7,'BC000','Bolsa Confort','Nom Woven','imagenes/bolsas/BC000.png',NULL,'2025-10-21 21:09:46'),
(8,'BB000','Bolsa Boutique','Nom Woven','imagenes/bolsas/BB000.png',NULL,'2025-10-21 21:09:46'),
(9,'BMC00','Mochila Con Cordón','Mochila','imagenes/bolsas/BMC00.png',NULL,'2025-10-21 21:09:46');
/*!40000 ALTER TABLE `disenos_bolsas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_camisas`
--

DROP TABLE IF EXISTS `disenos_camisas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_camisas` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `sexo` enum('Caballero','Joven','Dama','Niño','Bebé') NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_camisas`
--

LOCK TABLES `disenos_camisas` WRITE;
/*!40000 ALTER TABLE `disenos_camisas` DISABLE KEYS */;
INSERT INTO `disenos_camisas` VALUES
(1,'C0600','Camisa De Mezclilla Manga Corta','Caballero','imagenes/camisas/C0600.png','2025-10-08 18:01:36'),
(2,'C0601','Camisa De Mezclilla Manga Larga','Caballero','imagenes/camisas/C0601.png','2025-10-08 18:01:36'),
(3,'C0604','Camisa Oxford Manga Corta','Caballero','imagenes/camisas/C0604.png','2025-10-08 18:01:36'),
(4,'C0606','Camisa De Gabardina Manga Corta','Caballero','imagenes/camisas/C0606.png','2025-10-08 18:01:36'),
(5,'C0607','Camisa De Gabardina Manga Larga','Caballero','imagenes/camisas/C0607.png','2025-10-08 18:01:36'),
(6,'D0600','Camisa De Mezclilla Manga Corta con Silueta','Dama','imagenes/camisas/D0600.png','2025-10-08 18:01:36'),
(7,'D0601','Camisa De Mezclilla Manga Larga con Silueta','Dama','imagenes/camisas/D0601.png','2025-10-08 18:01:36'),
(8,'D0604','Camisa Oxford Manga Corta con Silueta','Dama','imagenes/camisas/D0604.png','2025-10-08 18:01:36'),
(9,'D0605','Camisa Oxford Manga Larga con Silueta','Dama','imagenes/camisas/D0605.png','2025-10-08 18:01:36'),
(10,'D0606','Camisa De Gabardina Manga Corta con Silueta','Dama','imagenes/camisas/D0606.png','2025-10-08 18:01:36'),
(11,'D0607','Camisa De Gabardina Manga Larga con Silueta','Dama','imagenes/camisas/D0607.png','2025-10-08 18:01:36');
/*!40000 ALTER TABLE `disenos_camisas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_digital_adhesivos`
--

DROP TABLE IF EXISTS `disenos_digital_adhesivos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_digital_adhesivos` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_digital_adhesivos`
--

LOCK TABLES `disenos_digital_adhesivos` WRITE;
/*!40000 ALTER TABLE `disenos_digital_adhesivos` DISABLE KEYS */;
INSERT INTO `disenos_digital_adhesivos` VALUES
(1,'IMPAPADT','Impresion papel adhesivo tamaño tabloide','imagenes/laser/IMPAPADT.png','2025-11-10 23:31:33'),
(2,'IMPAPADC','Impresion papel adhesivo tamaño carta','imagenes/laser/IMPAPADC.png','2025-11-10 23:31:33');
/*!40000 ALTER TABLE `disenos_digital_adhesivos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_digital_couche`
--

DROP TABLE IF EXISTS `disenos_digital_couche`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_digital_couche` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_digital_couche`
--

LOCK TABLES `disenos_digital_couche` WRITE;
/*!40000 ALTER TABLE `disenos_digital_couche` DISABLE KEYS */;
INSERT INTO `disenos_digital_couche` VALUES
(1,'IMPAPCOT','Impresion papel couche tamaño tabloide','imagenes/laser/IMPAPCOT.png','2025-11-10 23:31:38'),
(2,'IMPAPCOC','Impresion papel couche tamaño carta','imagenes/laser/IMPAPCOC.png','2025-11-10 23:31:38'),
(3,'IMPAPCOC2','Impresion papel couche tamaño 1/2 carta','imagenes/laser/IMPAPCOC2.png','2025-11-10 23:31:38'),
(4,'IMPAPCOC4','Impresion papel couche tamaño 1/4 carta','imagenes/laser/IMPAPCOC4.png','2025-11-10 23:31:38');
/*!40000 ALTER TABLE `disenos_digital_couche` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_digital_invitaciones`
--

DROP TABLE IF EXISTS `disenos_digital_invitaciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_digital_invitaciones` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_digital_invitaciones`
--

LOCK TABLES `disenos_digital_invitaciones` WRITE;
/*!40000 ALTER TABLE `disenos_digital_invitaciones` DISABLE KEYS */;
INSERT INTO `disenos_digital_invitaciones` VALUES
(1,'IMINVITC2','Impresion invitaciones tamaño 1/2 carta','imagenes/laser/IMINVITC2.png','2025-11-11 20:57:03'),
(2,'IMINVITC3','Impresion invitaciones tamaño 1/3 carta','imagenes/laser/IMINVITC3.png','2025-11-11 20:57:03'),
(3,'IMINVITC4','Impresion invitaciones tamaño 1/4 carta','imagenes/laser/IMINVITC4.png','2025-11-11 20:57:03');
/*!40000 ALTER TABLE `disenos_digital_invitaciones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_digital_opalina`
--

DROP TABLE IF EXISTS `disenos_digital_opalina`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_digital_opalina` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_digital_opalina`
--

LOCK TABLES `disenos_digital_opalina` WRITE;
/*!40000 ALTER TABLE `disenos_digital_opalina` DISABLE KEYS */;
INSERT INTO `disenos_digital_opalina` VALUES
(1,'IMPAPOPT','Impresion papel opalina tamaño tabloide','imagenes/laser/IMPAPOPT.png','2025-11-10 23:31:35'),
(2,'IMPAPOPC','Impresion papel opalina tamaño carta','imagenes/laser/IMPAPOPC.png','2025-11-10 23:31:35'),
(3,'IMPAPOPC2','Impresion papel opalina tamaño 1/2 carta','imagenes/laser/IMPAPOPC2.png','2025-11-10 23:31:35'),
(4,'IMPAPOPC4','Impresion papel opalina tamaño 1/4 carta','imagenes/laser/IMPAPOPC4.png','2025-11-10 23:31:35');
/*!40000 ALTER TABLE `disenos_digital_opalina` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_digital_stickers`
--

DROP TABLE IF EXISTS `disenos_digital_stickers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_digital_stickers` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_digital_stickers`
--

LOCK TABLES `disenos_digital_stickers` WRITE;
/*!40000 ALTER TABLE `disenos_digital_stickers` DISABLE KEYS */;
INSERT INTO `disenos_digital_stickers` VALUES
(1,'IMSTIAHC','Impresion stickers papel adhesivo tamaño carta','imagenes/laser/IMSTIAHC.png','2025-11-11 17:44:38'),
(2,'IMSTIAHT','Impresion stickers papel adhesivo tamaño tabloide','imagenes/laser/IMSTIAHT.png','2025-11-11 17:44:38');
/*!40000 ALTER TABLE `disenos_digital_stickers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_digital_tarjetas`
--

DROP TABLE IF EXISTS `disenos_digital_tarjetas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_digital_tarjetas` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_digital_tarjetas`
--

LOCK TABLES `disenos_digital_tarjetas` WRITE;
/*!40000 ALTER TABLE `disenos_digital_tarjetas` DISABLE KEYS */;
INSERT INTO `disenos_digital_tarjetas` VALUES
(1,'IMTARAHT','Impresion tarjetas papel adhesivo tamaño tabloide','imagenes/laser/IMTARAHT.png','2025-11-11 17:44:39'),
(2,'IMTARAHC','Impresion tarjetas papel adhesivo tamaño carta','imagenes/laser/IMTARAHC.png','2025-11-11 17:44:39');
/*!40000 ALTER TABLE `disenos_digital_tarjetas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_gorras`
--

DROP TABLE IF EXISTS `disenos_gorras`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_gorras` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `sexo` enum('Caballero','Joven','Dama','Niño','Bebé','Unisex') DEFAULT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_gorras`
--

LOCK TABLES `disenos_gorras` WRITE;
/*!40000 ALTER TABLE `disenos_gorras` DISABLE KEYS */;
INSERT INTO `disenos_gorras` VALUES
(1,'A-10','Gorra de Malla','Unisex','imagenes/gorras/A-10.png','2025-10-29 21:46:08'),
(2,'ACR00','Gorra de Acrilico','Unisex','imagenes/gorras/ACR00.png','2025-10-29 21:46:08');
/*!40000 ALTER TABLE `disenos_gorras` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_offset`
--

DROP TABLE IF EXISTS `disenos_offset`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_offset` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_offset`
--

LOCK TABLES `disenos_offset` WRITE;
/*!40000 ALTER TABLE `disenos_offset` DISABLE KEYS */;
INSERT INTO `disenos_offset` VALUES
(1,'NOTSOC','Notas solo original tamaño carta','imagenes/offset/NOTSOC.png','2025-11-03 23:04:09'),
(2,'NOTSO2','Notas solo original tamaño 1/2 de carta','imagenes/offset/NOTSO2.png','2025-11-03 23:04:09'),
(3,'NOTSO4','Notas todo original tamaño 1/4 de carta','imagenes/offset/NOTSO4.png','2025-11-03 23:04:09');
/*!40000 ALTER TABLE `disenos_offset` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_offset_mem`
--

DROP TABLE IF EXISTS `disenos_offset_mem`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_offset_mem` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_offset_mem`
--

LOCK TABLES `disenos_offset_mem` WRITE;
/*!40000 ALTER TABLE `disenos_offset_mem` DISABLE KEYS */;
INSERT INTO `disenos_offset_mem` VALUES
(1,'HOJMEC','Hoja membretada tamaño carta','imagenes/offset/HOJMEC.png','2025-11-03 23:25:29'),
(2,'HOJMEO','Hoja membretada tamaño oficio','imagenes/offset/HOJMEO.png','2025-11-03 23:25:29');
/*!40000 ALTER TABLE `disenos_offset_mem` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_offset_not_cop_carta`
--

DROP TABLE IF EXISTS `disenos_offset_not_cop_carta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_offset_not_cop_carta` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_offset_not_cop_carta`
--

LOCK TABLES `disenos_offset_not_cop_carta` WRITE;
/*!40000 ALTER TABLE `disenos_offset_not_cop_carta` DISABLE KEYS */;
INSERT INTO `disenos_offset_not_cop_carta` VALUES
(1,'NOTPAC','Notas papel autocopiante tamaño carta','imagenes/offset/NOTPAC.png','2025-11-04 17:08:28'),
(2,'NOTPAC2','Notas papel autocopiante tamaño 1/2 carta','imagenes/offset/NOTPAC2.png','2025-11-04 17:08:28'),
(3,'NOTPAC4','Notas papel autocopiante tamaño 1/4 carta','imagenes/offset/NOTPAC4.png','2025-11-04 17:08:28');
/*!40000 ALTER TABLE `disenos_offset_not_cop_carta` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_offset_not_cop_carta3`
--

DROP TABLE IF EXISTS `disenos_offset_not_cop_carta3`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_offset_not_cop_carta3` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_offset_not_cop_carta3`
--

LOCK TABLES `disenos_offset_not_cop_carta3` WRITE;
/*!40000 ALTER TABLE `disenos_offset_not_cop_carta3` DISABLE KEYS */;
INSERT INTO `disenos_offset_not_cop_carta3` VALUES
(1,'NOTPAC3','Notas papel autocopiante tamaño 1/3 carta','imagenes/offset/NOTPAC3.png','2025-11-04 19:37:00');
/*!40000 ALTER TABLE `disenos_offset_not_cop_carta3` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_offset_not_cop_carta8`
--

DROP TABLE IF EXISTS `disenos_offset_not_cop_carta8`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_offset_not_cop_carta8` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_offset_not_cop_carta8`
--

LOCK TABLES `disenos_offset_not_cop_carta8` WRITE;
/*!40000 ALTER TABLE `disenos_offset_not_cop_carta8` DISABLE KEYS */;
INSERT INTO `disenos_offset_not_cop_carta8` VALUES
(1,'NOTPAC8','Notas papel autocopiante tamaño 1/8 carta','imagenes/offset/NOTPAC8.png','2025-11-04 19:37:04');
/*!40000 ALTER TABLE `disenos_offset_not_cop_carta8` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_offset_not_cop_oficio`
--

DROP TABLE IF EXISTS `disenos_offset_not_cop_oficio`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_offset_not_cop_oficio` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_offset_not_cop_oficio`
--

LOCK TABLES `disenos_offset_not_cop_oficio` WRITE;
/*!40000 ALTER TABLE `disenos_offset_not_cop_oficio` DISABLE KEYS */;
INSERT INTO `disenos_offset_not_cop_oficio` VALUES
(1,'NOTPAO','Notas papel autocopiante tamaño oficio','imagenes/offset/NOTPAO.png','2025-11-04 17:42:45'),
(2,'NOTPAO2','Notas papel autocopiante tamaño 1/2 oficio','imagenes/offset/NOTPAO2.png','2025-11-04 17:42:45'),
(3,'NOTPAO4','Notas papel autocopiante tamaño 1/4 oficio','imagenes/offset/NOTPAO4.png','2025-11-04 17:42:45');
/*!40000 ALTER TABLE `disenos_offset_not_cop_oficio` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_pantalones`
--

DROP TABLE IF EXISTS `disenos_pantalones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_pantalones` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `sexo` enum('Caballero','Joven','Dama','Niño','Bebé') NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_pantalones`
--

LOCK TABLES `disenos_pantalones` WRITE;
/*!40000 ALTER TABLE `disenos_pantalones` DISABLE KEYS */;
INSERT INTO `disenos_pantalones` VALUES
(1,'C0651','Pantalon de Mezclilla','Caballero','imagenes/pantalones/C0651.png','2025-10-08 19:36:04'),
(2,'C0652','Pantalon de Gabardina','Caballero','imagenes/pantalones/C0652.png','2025-10-08 19:36:04'),
(3,'D0651','Pantalon de Mezclilla','Dama','imagenes/pantalones/D0651.png','2025-10-08 19:36:04'),
(4,'D0652','Pantalon de Gabardina','Dama','imagenes/pantalones/D0652.png','2025-10-08 19:36:04');
/*!40000 ALTER TABLE `disenos_pantalones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_playeras`
--

DROP TABLE IF EXISTS `disenos_playeras`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_playeras` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `sexo` enum('Caballero','Joven','Dama','Niño','Bebé') NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=28 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_playeras`
--

LOCK TABLES `disenos_playeras` WRITE;
/*!40000 ALTER TABLE `disenos_playeras` DISABLE KEYS */;
INSERT INTO `disenos_playeras` VALUES
(1,'C0300','Playera Peso Completo Cuello Redondo Manga Corta','Caballero','imagenes/playeras/C0300.png','2025-10-06 17:50:07'),
(2,'J0300','Playera Peso Completo Cuello Redondo Manga Corta Unissex','Joven','imagenes/playeras/J0300.png','2025-10-06 17:50:07'),
(3,'D0300','Playera Peso Completo Cuello Redondo Manga Corta con Silueta','Dama','imagenes/playeras/D0300.png','2025-10-06 17:50:07'),
(4,'N0300','Playera Peso Completo Cuello Redondo Manga Corta Unissex','Niño','imagenes/playeras/D0300.png','2025-10-06 17:50:07'),
(5,'B0300','Playera Peso Completo Cuello Redondo Manga Corta Unissex','Bebé','imagenes/playeras/B0300.png','2025-10-06 17:50:07'),
(6,'C0550','Playera Tipo Polo Pique Manga Corta','Caballero','imagenes/playeras/C0550.png','2025-10-06 17:50:07'),
(7,'N0501','Playera Tipo Polo Pique Manga Corta','Niño','imagenes/playeras/N0501.png','2025-10-06 17:50:07'),
(8,'D0550','Playera Tipo Polo Pique Manga Corta con Silueta','Dama','imagenes/playeras/D0550.png','2025-10-06 17:50:07'),
(9,'C0501','Playera Tipo Polo Pique Manga Larga','Caballero','imagenes/playeras/C0501.png','2025-10-06 17:50:07'),
(10,'C1502','Playera Tipo Polo Manga Corta','Caballero','imagenes/playeras/C1502.png','2025-10-06 17:50:07'),
(11,'D1502','Playera Tipo Polo Manga Corta con Silueta','Dama','imagenes/playeras/D1502.png','2025-10-06 17:50:07'),
(12,'C1300','Playera Cuello Redondo Manga Corta','Caballero','imagenes/playeras/C1300.png','2025-10-06 17:50:07'),
(13,'D1300','Playera Cuello Redondo Manga Corta con Silueta','Dama','imagenes/playeras/D1300.png','2025-10-06 17:50:07'),
(14,'C1304','Playera Cuello Redondo Manga Larga','Caballero','imagenes/playeras/C1304.png','2025-10-06 17:50:07'),
(15,'D1304','Playera Cuello Redondo Manga Larga con Silueta','Dama','imagenes/playeras/D1304.png','2025-10-06 17:50:07'),
(16,'C1302','Playera Cuello Redondo Manga Corta','Caballero','imagenes/playeras/C1302.png','2025-10-06 17:50:07'),
(17,'D1302','Playera Cuello Redondo Manga Corta con Silueta','Dama','imagenes/playeras/D1302.png','2025-10-06 17:50:07'),
(18,'N1302','Playera Cuello Redondo Manga Corta','Niño','imagenes/playeras/N1302.png','2025-10-06 17:50:07'),
(19,'C0306','Playera Cuello V Manga Corta','Caballero','imagenes/playeras/C0306.png','2025-10-06 17:50:07'),
(20,'C0310','Playera Peso Completo Cuello Redondo sin Mangas','Caballero','imagenes/playeras/C0310.png','2025-10-06 17:50:07'),
(21,'D0306','Playera Cuello V Manga Corta con Silueta','Dama','imagenes/playeras/D0306.png','2025-10-06 17:50:07'),
(22,'C0304','Playera Cuello Redondo Manga Larga','Caballero','imagenes/playeras/C0304.png','2025-10-06 17:50:07'),
(23,'C0356','Playera Cuello V Manga Corta','Caballero','imagenes/playeras/C0356.png','2025-10-06 17:50:07'),
(24,'D0304','Playera Cuello Redondo Manga Larga con Silueta','Dama','imagenes/playeras/D0304.png','2025-10-06 17:50:07'),
(25,'D0356','Playera Cuello V Manga Corta con Silueta','Dama','imagenes/playeras/D0356.png','2025-10-06 17:50:07'),
(26,'C0354','Playera Cuello Redondo Manga Larga','Caballero','imagenes/playeras/C0354.png','2025-10-06 17:50:07'),
(27,'N0304','Playera Peso Completo Cuello Redondo Manga Larga','Niño','imagenes/playeras/N0304.png','2025-10-06 17:50:07');
/*!40000 ALTER TABLE `disenos_playeras` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_sudaderas`
--

DROP TABLE IF EXISTS `disenos_sudaderas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_sudaderas` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `sexo` enum('Caballero','Joven','Dama','Niño','Bebé') NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_sudaderas`
--

LOCK TABLES `disenos_sudaderas` WRITE;
/*!40000 ALTER TABLE `disenos_sudaderas` DISABLE KEYS */;
INSERT INTO `disenos_sudaderas` VALUES
(1,'C0700','Sudadera Cuello Redondo','Caballero','imagenes/sudaderas/C0700.png','2025-10-08 18:05:25'),
(2,'C0701','Sudadera con Capucha y Cangurera','Caballero','imagenes/sudaderas/C0701.png','2025-10-08 18:05:25'),
(3,'C0702','Sudadera con Capucha, Cangurera y Cierre','Caballero','imagenes/sudaderas/C0702.png','2025-10-08 18:05:25'),
(4,'C0703','Sudadera 1/4 de Cierre','Caballero','imagenes/sudaderas/C0703.png','2025-10-08 18:05:25'),
(5,'J0700','Sudadera Cuello Redondo Unisex','Joven','imagenes/sudaderas/J0700.png','2025-10-08 18:05:25'),
(6,'J0701','Sudadera con Capucha y Cangurera Unisex','Joven','imagenes/sudaderas/J0701.png','2025-10-08 18:05:25'),
(7,'J0702','Sudadera con Capucha, Cangurera y Cierre Unisex','Joven','imagenes/sudaderas/J0702.png','2025-10-08 18:05:25'),
(8,'N0700','Sudadera Cuello Redondo','Niño','imagenes/sudaderas/N0700.png','2025-10-08 18:05:25'),
(9,'N0701','Sudadera con Capucha y Cangurera','Niño','imagenes/sudaderas/N0701.png','2025-10-08 18:05:25');
/*!40000 ALTER TABLE `disenos_sudaderas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `disenos_tazas`
--

DROP TABLE IF EXISTS `disenos_tazas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `disenos_tazas` (
  `id_diseno` int(11) NOT NULL AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `ruta_imagen` varchar(255) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_diseno`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `disenos_tazas`
--

LOCK TABLES `disenos_tazas` WRITE;
/*!40000 ALTER TABLE `disenos_tazas` DISABLE KEYS */;
INSERT INTO `disenos_tazas` VALUES
(1,'TAZA00','Taza para sublimacion','imagenes/tazas/TAZA00.png','2025-11-03 16:19:58'),
(2,'TAZAMG','Taza especial para sublimacion','imagenes/tazas/TAZAMG.png','2025-11-03 16:19:58');
/*!40000 ALTER TABLE `disenos_tazas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `inicio_sesion`
--

DROP TABLE IF EXISTS `inicio_sesion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `inicio_sesion` (
  `id_registro` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `id_usuario` int(11) unsigned DEFAULT NULL,
  `id_admin` int(11) unsigned DEFAULT NULL,
  `tipo_cuenta` enum('usuario','admin') NOT NULL,
  `fecha_intento` datetime DEFAULT current_timestamp(),
  `ip_origen` varchar(45) NOT NULL,
  `exitoso` tinyint(1) NOT NULL,
  `motivo_fallo` varchar(255) DEFAULT NULL,
  `user_agent` varchar(512) DEFAULT NULL,
  PRIMARY KEY (`id_registro`),
  KEY `idx_fecha_intento` (`fecha_intento`),
  KEY `idx_ip_origen` (`ip_origen`),
  KEY `idx_exitoso` (`exitoso`),
  KEY `idx_tipo_cuenta` (`tipo_cuenta`),
  KEY `idx_id_usuario` (`id_usuario`),
  KEY `idx_id_admin` (`id_admin`),
  CONSTRAINT `inicio_sesion_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `inicio_sesion`
--

LOCK TABLES `inicio_sesion` WRITE;
/*!40000 ALTER TABLE `inicio_sesion` DISABLE KEYS */;
/*!40000 ALTER TABLE `inicio_sesion` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `ips_bloqueadas`
--

DROP TABLE IF EXISTS `ips_bloqueadas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `ips_bloqueadas` (
  `ip` varchar(45) NOT NULL,
  `intentos` tinyint(3) unsigned NOT NULL DEFAULT 1,
  `bloqueado_hasta` datetime NOT NULL,
  `fecha_ultimo_intento` datetime NOT NULL,
  PRIMARY KEY (`ip`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ips_bloqueadas`
--

LOCK TABLES `ips_bloqueadas` WRITE;
/*!40000 ALTER TABLE `ips_bloqueadas` DISABLE KEYS */;
/*!40000 ALTER TABLE `ips_bloqueadas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `solicitudes`
--

DROP TABLE IF EXISTS `solicitudes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `solicitudes` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `modelo` varchar(50) NOT NULL,
  `cantidad` int(11) NOT NULL,
  `frente` enum('Sí','No') DEFAULT 'No',
  `espalda` enum('Sí','No') DEFAULT 'No',
  `personalizado` enum('Sí','No') DEFAULT 'No',
  `imagen_frente` varchar(255) DEFAULT NULL,
  `imagen_espalda` varchar(255) DEFAULT NULL,
  `imagen_personalizada` varchar(255) DEFAULT NULL,
  `fecha` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `solicitudes`
--

LOCK TABLES `solicitudes` WRITE;
/*!40000 ALTER TABLE `solicitudes` DISABLE KEYS */;
/*!40000 ALTER TABLE `solicitudes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `solicitudes_bordado`
--

DROP TABLE IF EXISTS `solicitudes_bordado`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `solicitudes_bordado` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `apellidos` varchar(200) NOT NULL,
  `celular` varchar(20) DEFAULT NULL,
  `modelo` varchar(100) DEFAULT NULL,
  `color` varchar(50) DEFAULT NULL,
  `total_articulos` int(11) DEFAULT NULL,
  `descripcion_frente` text DEFAULT NULL,
  `descripcion_espalda` text DEFAULT NULL,
  `descripcion_personalizado` text DEFAULT NULL,
  `fecha_creacion` datetime DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `solicitudes_bordado`
--

LOCK TABLES `solicitudes_bordado` WRITE;
/*!40000 ALTER TABLE `solicitudes_bordado` DISABLE KEYS */;
INSERT INTO `solicitudes_bordado` VALUES
(1,'Uriel','Diaz Sanchez','7201652617','C0300','Carbon',6,'cgvhbjnkm','','','2025-10-30 16:33:57'),
(2,'Uriel','Diaz Sanchez','7201652617','C0601','Indigo Claro',5,'v bnmgvhbjk','','','2025-10-30 16:34:25'),
(3,'Uriel','Diaz Sanchez','7201652617','C0701','Royal',5,'hjknlghjk','','','2025-10-30 16:34:55'),
(4,'Uriel','Diaz Sanchez','7201652617','ACR00','',0,'ghbjnkgvhbj','','','2025-10-30 16:35:24'),
(5,'Uriel','Diaz Sanchez','7201652617','A-10','Múltiples colores (3 colores)',3,'aSGHJS','','','2025-10-30 16:45:24'),
(6,'Uriel','Diaz Sanchez','7201652617','B0300','Rojo',3,'hgjbknl','v bnm,','xfcgvhbjnlk','2025-10-30 17:00:42');
/*!40000 ALTER TABLE `solicitudes_bordado` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `solicitudes_offset`
--

DROP TABLE IF EXISTS `solicitudes_offset`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `solicitudes_offset` (
  `id_solicitud` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `apellidos` varchar(100) NOT NULL,
  `celular` varchar(20) DEFAULT NULL,
  `modelo` varchar(50) NOT NULL,
  `cantidad` int(11) NOT NULL,
  `tipo_copia` varchar(20) DEFAULT NULL,
  `numero_copias` int(11) DEFAULT 0,
  `copias_seleccionadas` text DEFAULT NULL,
  `total_hojas` int(11) NOT NULL,
  `tipo_producto` varchar(50) NOT NULL,
  `descripcion_personalizado` text DEFAULT NULL,
  `fecha_creacion` datetime NOT NULL,
  PRIMARY KEY (`id_solicitud`)
) ENGINE=InnoDB AUTO_INCREMENT=37 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `solicitudes_offset`
--

LOCK TABLES `solicitudes_offset` WRITE;
/*!40000 ALTER TABLE `solicitudes_offset` DISABLE KEYS */;
INSERT INTO `solicitudes_offset` VALUES
(1,'Uriel','Diaz Sanchez','No especificado','NOTSO2',100,'',0,'',100,'Notas','wertyuyie','2025-11-07 11:52:38'),
(2,'Uriel','Diaz Sanchez','No especificado','NOTSO2',100,'',0,'',100,'Notas','xdfcghvjbkl','2025-11-07 12:02:47'),
(3,'Uriel','Diaz Sanchez','No especificado','HOJMEO',1000,'',0,'',1000,'Notas','gv hbnm,','2025-11-07 12:09:53'),
(4,'Uriel','Diaz Sanchez','No especificado','HOJMEO',1000,'',0,'',1000,'Notas','xfgchvjbklñ','2025-11-07 12:13:10'),
(5,'Uriel','Diaz Sanchez','No especificado','HOJMEO',1000,'',0,'',1000,'Notas','fcghvjbkn','2025-11-07 12:15:09'),
(6,'Uriel','Diaz Sanchez','No especificado','HOJMEC',1000,'',0,'',1000,'Notas','tyjlkñ','2025-11-07 13:32:14'),
(7,'Uriel','Diaz Sanchez','No especificado','HOJMEC',1000,'',0,'',1000,'Hojas Membretadas','zsdfxgchjb','2025-11-07 13:36:57'),
(8,'Uriel','Diaz Sanchez','No especificado','NOTSO4',500,'',0,'',500,'Notas solo original','nfkablkfak','2025-11-07 13:39:46'),
(9,'Uriel','Diaz Sanchez','No especificado','HOJMEC',1000,'',0,'',1000,'Hojas Membretadas','xfcgvhbjnlkñm,{','2025-11-07 13:40:08'),
(10,'Uriel','Diaz Sanchez','No especificado','HOJMEO',1000,'',0,'',1000,'Hojas Membretadas','xfcgvhbjnlkñm,{','2025-11-07 13:40:19'),
(11,'Uriel','Diaz Sanchez','No especificado','NOTPAC',500,'copia1',1,'',1000,'Notas Autocopiantes','ghjvhjbknlmñ,','2025-11-07 13:40:58'),
(12,'Uriel','Diaz Sanchez','No especificado','NOTSO2',500,'',0,'',500,'Notas solo original tamaño 1/2 de carta','ghcgchgcggh','2025-11-07 13:49:11'),
(13,'Uriel','Diaz Sanchez','No especificado','NOTSOC',100,'',0,'',100,'Notas solo original tamaño carta','ghcgchgcggh','2025-11-07 13:52:24'),
(14,'Uriel','Diaz Sanchez','No especificado','NOTSO2',100,'',0,'',100,'Notas solo original tamaño 1/2 de carta','ghcgchgcggh','2025-11-07 13:52:37'),
(15,'Uriel','Diaz Sanchez','No especificado','HOJMEC',1000,'',0,'',1000,'Notas solo original','fyfsbakjkjsc','2025-11-07 13:53:36'),
(16,'Uriel','Diaz Sanchez','No especificado','HOJMEO',1000,'',0,'',1000,'Notas solo original','fyfsbakjkjsc','2025-11-07 13:53:46'),
(17,'Uriel','Diaz Sanchez','No especificado','NOTSO2',500,'',0,'',500,'Notas solo original tamaño 1/2 de carta','xtfcygvhbjk','2025-11-07 14:15:27'),
(18,'Uriel','Diaz Sanchez','No especificado','NOTSO2',500,'',0,'',500,'Notas solo original tamaño 1/2 de carta','xtfcygvhbjk','2025-11-07 14:15:57'),
(19,'Uriel','Diaz Sanchez','No especificado','NOTSO4',100,'',0,'',100,'Notas todo original tamaño 1/4 de carta','xtfcygvhbjk','2025-11-07 14:16:31'),
(20,'Uriel','Diaz Sanchez','No especificado','NOTSOC',100,'',0,'',100,'Notas solo original tamaño carta','xtfcygvhbjk','2025-11-07 14:16:39'),
(21,'Uriel','Diaz Sanchez','No especificado','NOTPAC2',100,'copia1',1,'',200,'Notas Autocopiantes','v bn,m.','2025-11-07 14:17:28'),
(22,'Uriel','Diaz Sanchez','No especificado','HOJMEC',1000,'',0,'',1000,'Notas solo original','xtfcygvuhbijnkñl','2025-11-07 14:24:34'),
(23,'Uriel','Diaz Sanchez','No especificado','NOTSO2',1000,'',0,'',1000,'Notas solo original tamaño 1/2 de carta','dfvhjfhjs','2025-11-07 14:43:36'),
(24,'Uriel','Diaz Sanchez','No especificado','HOJMEC',1000,'',0,'',1000,'Notas solo original','dfxgchvjb','2025-11-07 14:47:06'),
(25,'Uriel','Diaz Sanchez','No especificado','HOJMEC',1000,'',0,'',1000,'Notas solo original','xfcgvhbj','2025-11-07 14:57:17'),
(26,'Uriel','Diaz Sanchez','No especificado','HOJMEC',1000,'',0,'',1000,'Hoja membretada tamaño carta','fcgvhbjnkml','2025-11-07 15:09:03'),
(27,'Uriel','Diaz Sanchez','No especificado','HOJMEO',1000,'',0,'',1000,'Hoja membretada tamaño oficio','fcgvhbjnkml','2025-11-07 15:09:38'),
(28,'Uriel','Diaz Sanchez','No especificado','NOTPAC2',1000,'copia1',1,'',2000,'Notas papel autocopiante tamaño 1/2 carta','cgvhbjnk','2025-11-07 15:10:16'),
(29,'Uriel','Diaz Sanchez','No especificado','NOTPAC2',1000,'copia2',2,'',3000,'Notas papel autocopiante tamaño 1/2 carta','cgvhbjnk','2025-11-07 15:10:48'),
(30,'Uriel','Diaz Sanchez','No especificado','NOTPAO',1000,'copia2',2,'',3000,'Notas papel autocopiante tamaño oficio','srtyiuol','2025-11-07 15:14:57'),
(31,'Uriel','Diaz Sanchez','No especificado','NOTPAC3',500,'copia1',1,'',1000,'Notas papel autocopiante tamaño 1/3 carta','nm, bnm','2025-11-07 15:16:43'),
(32,'Uriel','Diaz Sanchez','No especificado','NOTPAC8',2000,'copia1',1,'',4000,'Notas papel autocopiante tamaño 1/8 carta','v bnm','2025-11-07 15:18:45'),
(33,'Uriel','Diaz Sanchez','No especificado','NOTSO4',100,'',0,'',100,'Notas todo original tamaño 1/4 de carta','kl','2025-11-14 13:49:28'),
(34,'Uriel','Diaz Sanchez','No especificado','No especificado',0,'',0,'',0,'Notas solo original','xfcgvhbjnk','2025-11-14 14:42:22'),
(35,'Uriel','Diaz Sanchez','No especificado','HOJMEO',1000,'',0,'',1000,'Hoja membretada tamaño oficio','bm,','2025-11-14 15:03:02'),
(36,'Uriel','Diaz Sanchez','No especificado','No especificado',0,'',0,'',0,'Notas solo original','qwfgh','2025-11-14 15:08:33');
/*!40000 ALTER TABLE `solicitudes_offset` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `solicitudes_serigrafia`
--

DROP TABLE IF EXISTS `solicitudes_serigrafia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `solicitudes_serigrafia` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `apellidos` varchar(200) NOT NULL,
  `celular` varchar(20) NOT NULL,
  `modelo` varchar(100) DEFAULT NULL,
  `color` varchar(50) DEFAULT NULL,
  `total_playerass` int(11) DEFAULT NULL,
  `descripcion_frente` text DEFAULT NULL,
  `descripcion_espalda` text DEFAULT NULL,
  `descripcion_personalizado` text DEFAULT NULL,
  `fecha_creacion` datetime DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=68 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `solicitudes_serigrafia`
--

LOCK TABLES `solicitudes_serigrafia` WRITE;
/*!40000 ALTER TABLE `solicitudes_serigrafia` DISABLE KEYS */;
INSERT INTO `solicitudes_serigrafia` VALUES
(1,'','','','','',1,'prueba','','','2025-10-09 17:40:46'),
(2,'','','','','',1,'prueba','','','2025-10-09 17:42:56'),
(3,'','','','','',1,'bhjcavhjcvajha','','','2025-10-09 17:52:12'),
(4,'','','','','',1,'prueba ','','','2025-10-09 18:20:45'),
(5,'','','','','',1,'khfihfuqhwfoq','','','2025-10-10 10:13:02'),
(6,'Uriel','Diaz Sanchez','7223482704','C0300','Plata',1,'hjvhqvfhjqvfqvwfjhwfvqwhjfhjqfvhj','','','2025-10-10 14:37:45'),
(7,'Uriel','Diaz Sanchez','7223482704','C0300','Naranja',1,'bhjqvxjh','','','2025-10-10 14:42:30'),
(8,'Uriel','Diaz Sanchez','7223482704','C0300','Gris Jaspe',1,'m an a ca ca a h a','','','2025-10-10 14:44:34'),
(9,'Uriel','Diaz Sanchez','7223482704','C0300','Delfin',1,'rdttrdtrdtr','','','2025-10-10 14:53:27'),
(10,'','','','C0300','Chocolate',1,'rdttrdtrdtr','','','2025-10-10 14:57:45'),
(11,'','','','','',1,'cvbn','','','2025-10-10 15:18:43'),
(12,'','','','','',1,'cvbn','rosa','dtf','2025-10-10 15:19:56'),
(13,'','','','','',1,'ffffff','','','2025-10-10 15:30:56'),
(14,'','','','','',1,' vshvh','','','2025-10-10 15:43:26'),
(15,'',' ','','C0300','Blanco',1,'prueba','','','2025-10-10 15:48:52'),
(16,'Uriel','D S','7221013499','C0300','Blanco',5,'prueba','','','2025-10-10 16:06:53'),
(17,'Uriel','D S','7221013499','C0300','Naranja',3,'ffffff','','','2025-10-10 16:15:02'),
(18,'Uriel','D S','7221013499','C0300','Naranja',0,'AAAAAA','','','2025-10-10 16:28:36'),
(19,'Uriel','D S','7221013499','C0300','Naranja',0,'ffffffff','','','2025-10-10 16:40:22'),
(20,'Uriel','D S','7221013499','C0300','Delfin',0,'ffffffff','','','2025-10-10 16:41:34'),
(21,'Uriel','D S','7221013499','C0300','Delfin',6,'ffffffff','','','2025-10-10 16:51:50'),
(22,'Uriel','D S','7221013499','C0300','Olivo',6,'ffffffff','','','2025-10-10 16:52:28'),
(23,'Uriel','D S','7221013499','B0300','Rojo',0,'ffffffff','','','2025-10-10 16:53:01'),
(24,'Uriel','D S','7221013499','B0300','Lima',3,'fghj','','','2025-10-10 16:54:40'),
(25,'Uriel','D S','7221013499','D0356','Royal Jaspe',4,'b nb','nb','gg  g','2025-10-10 16:59:52'),
(26,'Uriel','D S','7221013499','C0300','Marron',6,'fhhhhhhhghg','hchg','ddyydytd','2025-10-10 17:09:27'),
(27,'Uriel','D S','7221013499','C0300','Mango',6,'descripcion 1','descripcion espalda','descripcion personalizado','2025-10-10 17:24:03'),
(28,'Uriel','D S','7221013499','C0300','Mango',6,'descripcion 1','descripcion espalda','descripcion personalizado','2025-10-10 17:28:32'),
(29,'Uriel','D S','7221013499','C0300','Olivo',1,'1','2','3','2025-10-10 17:29:16'),
(30,'Uriel','D S','7221013499','C0300','Ocre',6,'1','2','1','2025-10-10 17:38:46'),
(31,'Uriel','D S','7221013499','C0310','Royal',5,'1','2','3','2025-10-10 17:52:44'),
(32,'Uriel','D S','','C0300','Royal',6,'eseses','gsgsgsg','rererererre','2025-10-20 09:45:49'),
(33,'Uriel','D S','','C0310','Negro',5,'23r','ewreh','qwe','2025-10-20 09:48:46'),
(34,'Uriel','D S','','C0310','Royal',5,'qwqwerty','qweuqwerty','123456789','2025-10-20 10:39:07'),
(35,'Uriel','Diaz Sanchez','','C0300','Blanco',4,'asdfg','qweqwe','qwfqweqwe','2025-10-20 10:41:37'),
(36,'Uriel','Diaz Sanchez','','C0300','Blanco',4,'asdfg','qweqwe','qwfqweqwe','2025-10-20 10:43:16'),
(37,'Uriel','Diaz Sanchez','','C0310','Negro',2,'1','2','3','2025-10-20 10:48:33'),
(38,'Uriel','Diaz Sanchez','7201652617','C0300','Verde Bosque',1,'prueba','','','2025-10-20 10:54:14'),
(39,'Uriel','Diaz Sanchez','7201652617','C0300','Verde Bosque',1,'prueba','prueba','','2025-10-20 10:55:40'),
(40,'Uriel','Diaz Sanchez','7201652617','C0300','Verde Bosque',1,'prueba','prueba','prueba','2025-10-20 10:56:34'),
(41,'Uriel','Diaz Sanchez','7201652617','C0300','Verde Bosque',1,'','','prueba','2025-10-20 10:57:17'),
(42,'Uriel','Diaz Sanchez','7201652617','C0604','Azul Cielo',5,'1','2','3','2025-10-20 11:20:48'),
(43,'Uriel','Diaz Sanchez','7201652617','C0604','Azul Cielo',5,'1','2','3','2025-10-20 11:28:28'),
(44,'Uriel','Diaz Sanchez','7201652617','C0604','Azul Cielo',5,'1','2','3','2025-10-20 11:45:57'),
(45,'Uriel','Diaz Sanchez','7201652617','C0601','Indigo Claro',1,'xfcgvhbjn','','','2025-10-20 11:56:52'),
(46,'Uriel','Diaz Sanchez','7201652617','C0601','Indigo Claro',1,'2','','','2025-10-20 11:58:44'),
(47,'Uriel','Diaz Sanchez','7201652617','C0601','Indigo Claro',1,'2','','','2025-10-20 11:59:36'),
(48,'Uriel','Diaz Sanchez','7201652617','C0601','Indigo Claro',1,'1','','','2025-10-20 11:59:57'),
(49,'Uriel','D S','','C0601','Indigo Claro',5,'qwwefwd','','','2025-10-20 13:53:14'),
(50,'Uriel','Diaz Sanchez','7201652617','C0300','Naranja',1,'12345u','','','2025-10-20 13:58:51'),
(51,'Uriel','Diaz Sanchez','7201652617','C0607','Marino',5,'qwertyjhj','','','2025-10-20 13:59:14'),
(52,'Uriel','Diaz Sanchez','7201652617','C0700','Marino',1,'23456','','','2025-10-20 14:30:52'),
(53,'Uriel','Diaz Sanchez','7201652617','C0652','Kaki',0,'rosa','','','2025-10-20 15:07:00'),
(54,'Uriel','Diaz Sanchez','7201652617','C0652','Kaki',0,'en el pie izquierdo pantorrilla','','','2025-10-20 15:09:58'),
(55,'Uriel','Diaz Sanchez','7201652617','C0652','Marino',0,'en la pantorrilla izquierda','','','2025-10-20 15:11:16'),
(56,'Uriel','Diaz Sanchez','7201652617','C0652','Kaki',8,'1','','','2025-10-20 15:19:28'),
(57,'Uriel','Diaz Sanchez','7201652617','D0652','Negro',7,'2','','','2025-10-20 15:22:25'),
(58,'Uriel','D S','','C0604','Azul Cielo',1,'En la espalda','','','2025-10-20 16:12:49'),
(59,'Uriel','Diaz Sanchez','','BCP00','Amarillo',0,'1','','','2025-10-22 17:10:05'),
(60,'Uriel','Diaz Sanchez','','C0300','Verde Bosque',1,'qwd','','','2025-10-23 10:13:59'),
(61,'Uriel','Diaz Sanchez','','C0601','Indigo Claro',1,'jgvhbj','','','2025-10-28 14:08:53'),
(62,'Uriel','Diaz Sanchez','','C0601','Indigo Claro',1,'cvbnm','','','2025-10-28 14:26:43'),
(63,'Uriel','Diaz Sanchez','','C0300','Naranja',10,'','bnm,.','','2025-10-28 14:29:00'),
(64,'Uriel','Diaz Sanchez','','B0300','Turquesa',3,'de unos 10x10','','','2025-10-28 16:21:54'),
(65,'Uriel','Diaz Sanchez','','B0300','Marino',2,'fcgvh','','','2025-10-28 16:30:18'),
(66,'Uriel','Diaz Sanchez','','B0300','Blanco',3,'nm,gvhbjkfgh','','','2025-10-28 16:35:42'),
(67,'Uriel','Diaz Sanchez','7201652617','C0601','Indigo Claro',1,'tyuio','','','2025-10-29 10:17:10');
/*!40000 ALTER TABLE `solicitudes_serigrafia` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `solicitudes_sublimacion`
--

DROP TABLE IF EXISTS `solicitudes_sublimacion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `solicitudes_sublimacion` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `apellidos` varchar(200) NOT NULL,
  `celular` varchar(20) DEFAULT NULL,
  `modelo` varchar(100) DEFAULT NULL,
  `color` varchar(50) DEFAULT NULL,
  `total_articulos` int(11) DEFAULT NULL,
  `descripcion_frente` text DEFAULT NULL,
  `descripcion_espalda` text DEFAULT NULL,
  `descripcion_personalizado` text DEFAULT NULL,
  `fecha_creacion` datetime DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `solicitudes_sublimacion`
--

LOCK TABLES `solicitudes_sublimacion` WRITE;
/*!40000 ALTER TABLE `solicitudes_sublimacion` DISABLE KEYS */;
INSERT INTO `solicitudes_sublimacion` VALUES
(1,'Uriel','Diaz Sanchez','7201652617','C0300','Naranja',6,'cgvhbjnkmcgvhb','','','2025-10-30 16:15:44');
/*!40000 ALTER TABLE `solicitudes_sublimacion` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tallas`
--

DROP TABLE IF EXISTS `tallas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tallas` (
  `id_talla` int(11) NOT NULL AUTO_INCREMENT,
  `talla` varchar(20) NOT NULL,
  PRIMARY KEY (`id_talla`),
  UNIQUE KEY `talla` (`talla`)
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tallas`
--

LOCK TABLES `tallas` WRITE;
/*!40000 ALTER TABLE `tallas` DISABLE KEYS */;
INSERT INTO `tallas` VALUES
(8,'1'),
(22,'11'),
(23,'13'),
(24,'15'),
(25,'17'),
(9,'2'),
(11,'28'),
(12,'29'),
(10,'3'),
(13,'30'),
(14,'32'),
(15,'34'),
(16,'36'),
(17,'38'),
(18,'40'),
(19,'5'),
(20,'7'),
(21,'9'),
(2,'CH'),
(1,'ECH'),
(7,'EEEG'),
(6,'EEG'),
(5,'EG'),
(4,'G'),
(3,'M');
/*!40000 ALTER TABLE `tallas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuario`
--

DROP TABLE IF EXISTS `usuario`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `usuario` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `cel` varchar(15) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `login_attempts` tinyint(3) unsigned DEFAULT 0,
  `lock_until` datetime DEFAULT NULL,
  `token` varchar(64) DEFAULT NULL,
  `token_expiration` datetime DEFAULT NULL,
  `token_attempts` tinyint(3) unsigned DEFAULT 0,
  `token_lock_until` datetime DEFAULT NULL,
  `name` varchar(100) DEFAULT NULL,
  `apellido_paterno` varchar(100) DEFAULT NULL,
  `apellido_materno` varchar(100) DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_usuario_username` (`username`),
  UNIQUE KEY `uk_usuario_email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuario`
--

LOCK TABLES `usuario` WRITE;
/*!40000 ALTER TABLE `usuario` DISABLE KEYS */;
INSERT INTO `usuario` VALUES
(1,'uriel','malborito155@gmail.com','7201652617','$2y$10$9guBLvMz5fz.l8WazxSfj.zsW.2Py5NwW.PLJg7/t59F3Gqn9J21i',0,NULL,NULL,NULL,0,NULL,'Uriel','Diaz','Sanchez','2025-09-30 15:04:40','2025-11-18 16:04:08'),
(2,'uds','astablack1544@gmail.com','7221013499','$2y$10$oO5FcydekOMfGxyKtlS1beIFNkahfl.q3F3q/3wEsN7E5Nx9OAeFC',0,NULL,NULL,NULL,0,NULL,'Uriel','D','S','2025-10-10 15:29:43','2025-10-20 16:11:37');
/*!40000 ALTER TABLE `usuario` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_bolsas`
--

DROP TABLE IF EXISTS `variantes_bolsas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_bolsas` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_color` int(11) NOT NULL,
  `ruta_imagen_variante` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_variante`),
  UNIQUE KEY `id_diseno` (`id_diseno`,`id_color`),
  KEY `id_color` (`id_color`),
  CONSTRAINT `variantes_bolsas_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_bolsas` (`id_diseno`),
  CONSTRAINT `variantes_bolsas_ibfk_2` FOREIGN KEY (`id_color`) REFERENCES `colores` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=108 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_bolsas`
--

LOCK TABLES `variantes_bolsas` WRITE;
/*!40000 ALTER TABLE `variantes_bolsas` DISABLE KEYS */;
INSERT INTO `variantes_bolsas` VALUES
(7,1,12,'imagenes/bolsas/colores/BCP01.png'),
(8,1,53,'imagenes/bolsas/colores/BCP02.png'),
(9,1,50,'imagenes/bolsas/colores/BCP03.png'),
(10,1,14,'imagenes/bolsas/colores/BCP04.png'),
(11,1,51,'imagenes/bolsas/colores/BCP05.png'),
(12,2,12,'imagenes/bolsas/colores/BCT01.png'),
(13,2,53,'imagenes/bolsas/colores/BCT02.png'),
(14,2,50,'imagenes/bolsas/colores/BCT03.png'),
(15,2,11,'imagenes/bolsas/colores/BCT04.png'),
(16,2,52,'imagenes/bolsas/colores/BCT05.png'),
(17,5,60,'imagenes/bolsas/colores/BCT01.png'),
(18,5,61,'imagenes/bolsas/colores/BCT02.png'),
(19,5,62,'imagenes/bolsas/colores/BCT03.png'),
(20,5,63,'imagenes/bolsas/colores/BCT04.png'),
(21,6,51,'imagenes/bolsas/colores/BCT01.png'),
(22,6,12,'imagenes/bolsas/colores/BCT02.png'),
(23,6,17,'imagenes/bolsas/colores/BCT03.png'),
(24,6,53,'imagenes/bolsas/colores/BCT04.png'),
(25,6,50,'imagenes/bolsas/colores/BCT04.png'),
(26,6,11,'imagenes/bolsas/colores/BCT04.png'),
(27,6,30,'imagenes/bolsas/colores/BCT04.png'),
(28,6,14,'imagenes/bolsas/colores/BCT04.png'),
(29,6,2,'imagenes/bolsas/colores/BCT05.png'),
(30,7,12,'imagenes/bolsas/colores/BCT01.png'),
(31,7,53,'imagenes/bolsas/colores/BCT02.png'),
(32,7,50,'imagenes/bolsas/colores/BCT03.png'),
(33,7,11,'imagenes/bolsas/colores/BCT04.png'),
(34,7,30,'imagenes/bolsas/colores/BCT04.png'),
(35,7,44,'imagenes/bolsas/colores/BCT05.png'),
(36,8,12,'imagenes/bolsas/colores/BCT01.png'),
(37,8,53,'imagenes/bolsas/colores/BCT02.png'),
(38,8,50,'imagenes/bolsas/colores/BCT03.png'),
(39,8,11,'imagenes/bolsas/colores/BCT04.png'),
(40,8,30,'imagenes/bolsas/colores/BCT05.png'),
(41,9,12,'imagenes/bolsas/colores/BCT01.png'),
(42,9,11,'imagenes/bolsas/colores/BCT02.png'),
(43,9,53,'imagenes/bolsas/colores/BCT03.png'),
(44,9,30,'imagenes/bolsas/colores/BCT04.png'),
(45,9,14,'imagenes/bolsas/colores/BCT04.png'),
(46,9,59,'imagenes/bolsas/colores/BCT05.png'),
(47,4,69,'imagenes/bolsas/diseños/BI01.png'),
(48,4,71,'imagenes/bolsas/diseños/BI02.png'),
(49,4,72,'imagenes/bolsas/diseños/BI03.png'),
(50,4,73,'imagenes/bolsas/diseños/BI04.png'),
(51,4,74,'imagenes/bolsas/diseños/BI05.png'),
(52,4,75,'imagenes/bolsas/diseños/BI06.png'),
(53,4,76,'imagenes/bolsas/diseños/BI07.png'),
(54,4,77,'imagenes/bolsas/diseños/BI08.png'),
(55,4,78,'imagenes/bolsas/diseños/BI09.png'),
(56,4,79,'imagenes/bolsas/diseños/BI10.png'),
(57,4,80,'imagenes/bolsas/diseños/BI11.png'),
(58,3,81,'imagenes/bolsas/diseños/BMP01.png'),
(59,3,82,'imagenes/bolsas/diseños/BMP02.png'),
(60,3,83,'imagenes/bolsas/diseños/BMP03.png'),
(61,3,84,'imagenes/bolsas/diseños/BMP04.png'),
(62,3,85,'imagenes/bolsas/diseños/BMP05.png'),
(63,3,86,'imagenes/bolsas/diseños/BMP06.png'),
(64,3,87,'imagenes/bolsas/diseños/BMP07.png'),
(65,3,88,'imagenes/bolsas/diseños/BMP08.png'),
(66,3,89,'imagenes/bolsas/diseños/BMP09.png'),
(67,3,90,'imagenes/bolsas/diseños/BMP11.png'),
(68,3,91,'imagenes/bolsas/diseños/BMP12.png'),
(69,3,92,'imagenes/bolsas/diseños/BMP13.png'),
(70,3,93,'imagenes/bolsas/diseños/BMP14.png'),
(71,3,94,'imagenes/bolsas/diseños/BMP15.png'),
(72,3,95,'imagenes/bolsas/diseños/BMP16.png'),
(73,3,96,'imagenes/bolsas/diseños/BMP17.png'),
(74,3,97,'imagenes/bolsas/diseños/BMP18.png'),
(75,3,98,'imagenes/bolsas/diseños/BMP19.png'),
(76,3,99,'imagenes/bolsas/diseños/BMP20.png');
/*!40000 ALTER TABLE `variantes_bolsas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_camisas`
--

DROP TABLE IF EXISTS `variantes_camisas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_camisas` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_talla` int(11) NOT NULL,
  `id_color` int(11) NOT NULL,
  PRIMARY KEY (`id_variante`),
  UNIQUE KEY `id_diseno` (`id_diseno`,`id_talla`,`id_color`),
  KEY `id_talla` (`id_talla`),
  KEY `id_color` (`id_color`),
  CONSTRAINT `variantes_camisas_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_camisas` (`id_diseno`),
  CONSTRAINT `variantes_camisas_ibfk_2` FOREIGN KEY (`id_talla`) REFERENCES `tallas` (`id_talla`),
  CONSTRAINT `variantes_camisas_ibfk_3` FOREIGN KEY (`id_color`) REFERENCES `colores` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=206 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_camisas`
--

LOCK TABLES `variantes_camisas` WRITE;
/*!40000 ALTER TABLE `variantes_camisas` DISABLE KEYS */;
INSERT INTO `variantes_camisas` VALUES
(1,1,2,41),
(2,1,3,41),
(3,1,4,41),
(4,1,5,41),
(5,1,6,41),
(6,2,2,41),
(7,2,3,41),
(8,2,4,41),
(9,2,5,41),
(10,2,6,41),
(16,3,2,30),
(11,3,2,42),
(17,3,3,30),
(12,3,3,42),
(18,3,4,30),
(13,3,4,42),
(19,3,5,30),
(14,3,5,42),
(20,3,6,30),
(15,3,6,42),
(41,4,2,1),
(21,4,2,2),
(26,4,2,11),
(31,4,2,12),
(46,4,2,30),
(36,4,2,43),
(42,4,3,1),
(22,4,3,2),
(27,4,3,11),
(32,4,3,12),
(47,4,3,30),
(37,4,3,43),
(43,4,4,1),
(23,4,4,2),
(28,4,4,11),
(33,4,4,12),
(48,4,4,30),
(38,4,4,43),
(44,4,5,1),
(24,4,5,2),
(29,4,5,11),
(34,4,5,12),
(49,4,5,30),
(39,4,5,43),
(45,4,6,1),
(25,4,6,2),
(30,4,6,11),
(35,4,6,12),
(50,4,6,30),
(40,4,6,43),
(81,5,2,1),
(51,5,2,2),
(66,5,2,11),
(71,5,2,12),
(86,5,2,30),
(56,5,2,31),
(76,5,2,43),
(61,5,2,44),
(82,5,3,1),
(52,5,3,2),
(67,5,3,11),
(72,5,3,12),
(87,5,3,30),
(57,5,3,31),
(77,5,3,43),
(62,5,3,44),
(83,5,4,1),
(53,5,4,2),
(68,5,4,11),
(73,5,4,12),
(88,5,4,30),
(58,5,4,31),
(78,5,4,43),
(63,5,4,44),
(84,5,5,1),
(54,5,5,2),
(69,5,5,11),
(74,5,5,12),
(89,5,5,30),
(59,5,5,31),
(79,5,5,43),
(64,5,5,44),
(85,5,6,1),
(55,5,6,2),
(70,5,6,11),
(75,5,6,12),
(90,5,6,30),
(60,5,6,31),
(80,5,6,43),
(65,5,6,44),
(91,6,2,41),
(92,6,3,41),
(93,6,4,41),
(94,6,5,41),
(95,6,6,41),
(96,7,2,41),
(97,7,3,41),
(98,7,4,41),
(99,7,5,41),
(100,7,6,41),
(106,8,2,30),
(101,8,2,42),
(107,8,3,30),
(102,8,3,42),
(108,8,4,30),
(103,8,4,42),
(109,8,5,30),
(104,8,5,42),
(110,8,6,30),
(105,8,6,42),
(131,9,2,30),
(111,9,2,31),
(126,9,2,42),
(116,9,2,45),
(121,9,2,46),
(132,9,3,30),
(112,9,3,31),
(127,9,3,42),
(117,9,3,45),
(122,9,3,46),
(133,9,4,30),
(113,9,4,31),
(128,9,4,42),
(118,9,4,45),
(123,9,4,46),
(134,9,5,30),
(114,9,5,31),
(129,9,5,42),
(119,9,5,45),
(124,9,5,46),
(135,9,6,30),
(115,9,6,31),
(130,9,6,42),
(120,9,6,45),
(125,9,6,46),
(156,10,2,1),
(136,10,2,2),
(141,10,2,11),
(146,10,2,12),
(161,10,2,30),
(151,10,2,43),
(157,10,3,1),
(137,10,3,2),
(142,10,3,11),
(147,10,3,12),
(162,10,3,30),
(152,10,3,43),
(158,10,4,1),
(138,10,4,2),
(143,10,4,11),
(148,10,4,12),
(163,10,4,30),
(153,10,4,43),
(159,10,5,1),
(139,10,5,2),
(144,10,5,11),
(149,10,5,12),
(164,10,5,30),
(154,10,5,43),
(160,10,6,1),
(140,10,6,2),
(145,10,6,11),
(150,10,6,12),
(165,10,6,30),
(155,10,6,43),
(196,11,2,1),
(166,11,2,2),
(181,11,2,11),
(186,11,2,12),
(201,11,2,30),
(171,11,2,31),
(191,11,2,43),
(176,11,2,44),
(197,11,3,1),
(167,11,3,2),
(182,11,3,11),
(187,11,3,12),
(202,11,3,30),
(172,11,3,31),
(192,11,3,43),
(177,11,3,44),
(198,11,4,1),
(168,11,4,2),
(183,11,4,11),
(188,11,4,12),
(203,11,4,30),
(173,11,4,31),
(193,11,4,43),
(178,11,4,44),
(199,11,5,1),
(169,11,5,2),
(184,11,5,11),
(189,11,5,12),
(204,11,5,30),
(174,11,5,31),
(194,11,5,43),
(179,11,5,44),
(200,11,6,1),
(170,11,6,2),
(185,11,6,11),
(190,11,6,12),
(205,11,6,30),
(175,11,6,31),
(195,11,6,43),
(180,11,6,44);
/*!40000 ALTER TABLE `variantes_camisas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_digital_adhesivos`
--

DROP TABLE IF EXISTS `variantes_digital_adhesivos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_digital_adhesivos` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_cantidad` int(11) NOT NULL,
  `id_corte` int(11) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_variante`),
  KEY `id_diseno` (`id_diseno`),
  KEY `id_cantidad` (`id_cantidad`),
  KEY `id_corte` (`id_corte`),
  CONSTRAINT `variantes_digital_adhesivos_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_digital_adhesivos` (`id_diseno`) ON DELETE CASCADE,
  CONSTRAINT `variantes_digital_adhesivos_ibfk_2` FOREIGN KEY (`id_cantidad`) REFERENCES `cantidades_adhesivos` (`id_cantidad`),
  CONSTRAINT `variantes_digital_adhesivos_ibfk_3` FOREIGN KEY (`id_corte`) REFERENCES `corte` (`id_corte`)
) ENGINE=InnoDB AUTO_INCREMENT=91 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_digital_adhesivos`
--

LOCK TABLES `variantes_digital_adhesivos` WRITE;
/*!40000 ALTER TABLE `variantes_digital_adhesivos` DISABLE KEYS */;
INSERT INTO `variantes_digital_adhesivos` VALUES
(1,1,1,1,'2025-11-12 20:47:43'),
(2,1,2,1,'2025-11-12 20:47:43'),
(3,1,3,1,'2025-11-12 20:47:43'),
(4,1,4,1,'2025-11-12 20:47:43'),
(5,1,5,1,'2025-11-12 20:47:43'),
(6,1,6,1,'2025-11-12 20:47:43'),
(7,1,7,1,'2025-11-12 20:47:43'),
(8,1,8,1,'2025-11-12 20:47:43'),
(9,1,9,1,'2025-11-12 20:47:43'),
(10,1,10,1,'2025-11-12 20:47:43'),
(11,1,1,2,'2025-11-12 20:47:43'),
(12,1,2,2,'2025-11-12 20:47:43'),
(13,1,3,2,'2025-11-12 20:47:43'),
(14,1,4,2,'2025-11-12 20:47:43'),
(15,1,5,2,'2025-11-12 20:47:43'),
(16,1,6,2,'2025-11-12 20:47:43'),
(17,1,7,2,'2025-11-12 20:47:43'),
(18,1,8,2,'2025-11-12 20:47:43'),
(19,1,9,2,'2025-11-12 20:47:43'),
(20,1,10,2,'2025-11-12 20:47:43'),
(21,1,1,3,'2025-11-12 20:47:43'),
(22,1,2,3,'2025-11-12 20:47:43'),
(23,1,3,3,'2025-11-12 20:47:43'),
(24,1,4,3,'2025-11-12 20:47:43'),
(25,1,5,3,'2025-11-12 20:47:43'),
(26,1,6,3,'2025-11-12 20:47:43'),
(27,1,7,3,'2025-11-12 20:47:43'),
(28,1,8,3,'2025-11-12 20:47:43'),
(29,1,9,3,'2025-11-12 20:47:43'),
(30,1,10,3,'2025-11-12 20:47:43'),
(61,2,11,1,'2025-11-13 20:33:04'),
(62,2,12,1,'2025-11-13 20:33:04'),
(63,2,13,1,'2025-11-13 20:33:04'),
(64,2,14,1,'2025-11-13 20:33:04'),
(65,2,15,1,'2025-11-13 20:33:04'),
(66,2,16,1,'2025-11-13 20:33:04'),
(67,2,17,1,'2025-11-13 20:33:04'),
(68,2,18,1,'2025-11-13 20:33:04'),
(69,2,19,1,'2025-11-13 20:33:04'),
(70,2,20,1,'2025-11-13 20:33:04'),
(71,2,11,2,'2025-11-13 20:33:04'),
(72,2,12,2,'2025-11-13 20:33:04'),
(73,2,13,2,'2025-11-13 20:33:04'),
(74,2,14,2,'2025-11-13 20:33:04'),
(75,2,15,2,'2025-11-13 20:33:04'),
(76,2,16,2,'2025-11-13 20:33:04'),
(77,2,17,2,'2025-11-13 20:33:04'),
(78,2,18,2,'2025-11-13 20:33:04'),
(79,2,19,2,'2025-11-13 20:33:04'),
(80,2,20,2,'2025-11-13 20:33:04'),
(81,2,11,3,'2025-11-13 20:33:04'),
(82,2,12,3,'2025-11-13 20:33:04'),
(83,2,13,3,'2025-11-13 20:33:04'),
(84,2,14,3,'2025-11-13 20:33:04'),
(85,2,15,3,'2025-11-13 20:33:04'),
(86,2,16,3,'2025-11-13 20:33:04'),
(87,2,17,3,'2025-11-13 20:33:04'),
(88,2,18,3,'2025-11-13 20:33:04'),
(89,2,19,3,'2025-11-13 20:33:04'),
(90,2,20,3,'2025-11-13 20:33:04');
/*!40000 ALTER TABLE `variantes_digital_adhesivos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_digital_couche`
--

DROP TABLE IF EXISTS `variantes_digital_couche`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_digital_couche` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `impresion` varchar(100) NOT NULL,
  `papel` varchar(100) NOT NULL,
  `medida` varchar(50) NOT NULL,
  `area_de_impresion` varchar(50) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_variante`),
  KEY `id_diseno` (`id_diseno`),
  CONSTRAINT `variantes_digital_couche_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_digital_couche` (`id_diseno`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_digital_couche`
--

LOCK TABLES `variantes_digital_couche` WRITE;
/*!40000 ALTER TABLE `variantes_digital_couche` DISABLE KEYS */;
INSERT INTO `variantes_digital_couche` VALUES
(1,1,'Impresión Digital a color','Papel Couche Tamaño Tabloide.','28x43 cms','24x40 cms','2025-11-13 20:41:24'),
(2,2,'Impresión Digital a color','Papel Couche Tamaño Carta.','28x43 cms','20x26 cms','2025-11-13 20:41:24'),
(3,3,'Impresión Digital a color','Papel Couche Tamaño 1/2 Carta.','28x43 cms','19x12 cms','2025-11-13 20:41:24'),
(4,4,'Impresión Digital a color','Papel Couche Tamaño 1/4 Carta.','28x43 cms','9x12 cms','2025-11-13 20:41:24');
/*!40000 ALTER TABLE `variantes_digital_couche` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_digital_invitaciones`
--

DROP TABLE IF EXISTS `variantes_digital_invitaciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_digital_invitaciones` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_cantidad` int(11) NOT NULL,
  `id_corte` int(11) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_variante`),
  KEY `id_diseno` (`id_diseno`),
  KEY `id_cantidad` (`id_cantidad`),
  KEY `id_corte` (`id_corte`),
  CONSTRAINT `variantes_digital_invitaciones_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_digital_invitaciones` (`id_diseno`) ON DELETE CASCADE,
  CONSTRAINT `variantes_digital_invitaciones_ibfk_2` FOREIGN KEY (`id_cantidad`) REFERENCES `cantidades_invitaciones` (`id_cantidad`),
  CONSTRAINT `variantes_digital_invitaciones_ibfk_3` FOREIGN KEY (`id_corte`) REFERENCES `corte` (`id_corte`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_digital_invitaciones`
--

LOCK TABLES `variantes_digital_invitaciones` WRITE;
/*!40000 ALTER TABLE `variantes_digital_invitaciones` DISABLE KEYS */;
INSERT INTO `variantes_digital_invitaciones` VALUES
(1,1,1,1,'2025-11-14 22:31:56'),
(5,2,2,1,'2025-11-14 22:31:56'),
(9,3,3,1,'2025-11-14 22:31:56'),
(10,1,1,2,'2025-11-14 22:31:56'),
(14,2,2,2,'2025-11-14 22:31:56'),
(18,3,3,2,'2025-11-14 22:31:56');
/*!40000 ALTER TABLE `variantes_digital_invitaciones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_digital_opalina`
--

DROP TABLE IF EXISTS `variantes_digital_opalina`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_digital_opalina` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `impresion` varchar(100) NOT NULL,
  `papel` varchar(100) NOT NULL,
  `medida` varchar(50) NOT NULL,
  `area_de_impresion` varchar(50) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_variante`),
  KEY `id_diseno` (`id_diseno`),
  CONSTRAINT `variantes_digital_opalina_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_digital_opalina` (`id_diseno`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_digital_opalina`
--

LOCK TABLES `variantes_digital_opalina` WRITE;
/*!40000 ALTER TABLE `variantes_digital_opalina` DISABLE KEYS */;
INSERT INTO `variantes_digital_opalina` VALUES
(1,1,'Impresión Digital a color','Papel Opalina Tamaño Tabloide.','28x43 cms','24x40 cms','2025-11-13 20:41:16'),
(2,2,'Impresión Digital a color','Papel Opalina Tamaño Carta.','21.7x28 cms','20x26 cms','2025-11-13 20:41:16'),
(3,3,'Impresión Digital a color','Papel Opalina Tamaño 1/2 Carta.','21.5x14 cms','19x12 cms','2025-11-13 20:41:16'),
(4,4,'Impresión Digital a color','Papel Opalina Tamaño 1/4 Carta.','10.75x14 cms','9x12 cms','2025-11-13 20:41:16');
/*!40000 ALTER TABLE `variantes_digital_opalina` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_digital_stickers`
--

DROP TABLE IF EXISTS `variantes_digital_stickers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_digital_stickers` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_cantidad` int(11) NOT NULL,
  `id_corte` int(11) NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id_variante`),
  KEY `id_diseno` (`id_diseno`),
  KEY `id_cantidad` (`id_cantidad`),
  KEY `id_corte` (`id_corte`),
  CONSTRAINT `variantes_digital_stickers_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_digital_adhesivos` (`id_diseno`) ON DELETE CASCADE,
  CONSTRAINT `variantes_digital_stickers_ibfk_2` FOREIGN KEY (`id_cantidad`) REFERENCES `cantidades_adhesivos` (`id_cantidad`),
  CONSTRAINT `variantes_digital_stickers_ibfk_3` FOREIGN KEY (`id_corte`) REFERENCES `corte` (`id_corte`)
) ENGINE=InnoDB AUTO_INCREMENT=61 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_digital_stickers`
--

LOCK TABLES `variantes_digital_stickers` WRITE;
/*!40000 ALTER TABLE `variantes_digital_stickers` DISABLE KEYS */;
INSERT INTO `variantes_digital_stickers` VALUES
(1,2,1,2,'2025-11-13 21:05:13'),
(2,2,2,2,'2025-11-13 21:05:13'),
(3,2,3,2,'2025-11-13 21:05:13'),
(4,2,4,2,'2025-11-13 21:05:13'),
(5,2,5,2,'2025-11-13 21:05:13'),
(6,2,6,2,'2025-11-13 21:05:13'),
(7,2,7,2,'2025-11-13 21:05:13'),
(8,2,8,2,'2025-11-13 21:05:13'),
(9,2,9,2,'2025-11-13 21:05:13'),
(10,2,10,2,'2025-11-13 21:05:13'),
(11,2,1,3,'2025-11-13 21:05:13'),
(12,2,2,3,'2025-11-13 21:05:13'),
(13,2,3,3,'2025-11-13 21:05:13'),
(14,2,4,3,'2025-11-13 21:05:13'),
(15,2,5,3,'2025-11-13 21:05:13'),
(16,2,6,3,'2025-11-13 21:05:13'),
(17,2,7,3,'2025-11-13 21:05:13'),
(18,2,8,3,'2025-11-13 21:05:13'),
(19,2,9,3,'2025-11-13 21:05:13'),
(20,2,10,3,'2025-11-13 21:05:13'),
(21,2,1,1,'2025-11-13 21:30:19'),
(22,2,2,1,'2025-11-13 21:30:19'),
(23,2,3,1,'2025-11-13 21:30:19'),
(24,2,4,1,'2025-11-13 21:30:19'),
(25,2,5,1,'2025-11-13 21:30:19'),
(26,2,6,1,'2025-11-13 21:30:19'),
(27,2,7,1,'2025-11-13 21:30:19'),
(28,2,8,1,'2025-11-13 21:30:19'),
(29,2,9,1,'2025-11-13 21:30:19'),
(30,2,10,1,'2025-11-13 21:30:19'),
(31,1,11,1,'2025-11-13 21:31:22'),
(32,1,12,1,'2025-11-13 21:31:22'),
(33,1,13,1,'2025-11-13 21:31:22'),
(34,1,14,1,'2025-11-13 21:31:22'),
(35,1,15,1,'2025-11-13 21:31:22'),
(36,1,16,1,'2025-11-13 21:31:22'),
(37,1,17,1,'2025-11-13 21:31:22'),
(38,1,18,1,'2025-11-13 21:31:22'),
(39,1,19,1,'2025-11-13 21:31:22'),
(40,1,20,1,'2025-11-13 21:31:22'),
(41,1,11,2,'2025-11-13 21:31:22'),
(42,1,12,2,'2025-11-13 21:31:22'),
(43,1,13,2,'2025-11-13 21:31:22'),
(44,1,14,2,'2025-11-13 21:31:22'),
(45,1,15,2,'2025-11-13 21:31:22'),
(46,1,16,2,'2025-11-13 21:31:22'),
(47,1,17,2,'2025-11-13 21:31:22'),
(48,1,18,2,'2025-11-13 21:31:22'),
(49,1,19,2,'2025-11-13 21:31:22'),
(50,1,20,2,'2025-11-13 21:31:22'),
(51,1,11,3,'2025-11-13 21:31:22'),
(52,1,12,3,'2025-11-13 21:31:22'),
(53,1,13,3,'2025-11-13 21:31:22'),
(54,1,14,3,'2025-11-13 21:31:22'),
(55,1,15,3,'2025-11-13 21:31:22'),
(56,1,16,3,'2025-11-13 21:31:22'),
(57,1,17,3,'2025-11-13 21:31:22'),
(58,1,18,3,'2025-11-13 21:31:22'),
(59,1,19,3,'2025-11-13 21:31:22'),
(60,1,20,3,'2025-11-13 21:31:22');
/*!40000 ALTER TABLE `variantes_digital_stickers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_gorras`
--

DROP TABLE IF EXISTS `variantes_gorras`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_gorras` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_color` int(11) NOT NULL,
  PRIMARY KEY (`id_variante`),
  UNIQUE KEY `id_diseno` (`id_diseno`,`id_color`),
  KEY `id_color` (`id_color`),
  CONSTRAINT `variantes_gorras_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_gorras` (`id_diseno`),
  CONSTRAINT `variantes_gorras_ibfk_2` FOREIGN KEY (`id_color`) REFERENCES `colores` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=44 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_gorras`
--

LOCK TABLES `variantes_gorras` WRITE;
/*!40000 ALTER TABLE `variantes_gorras` DISABLE KEYS */;
INSERT INTO `variantes_gorras` VALUES
(22,1,122),
(23,1,123),
(24,1,124),
(25,1,125),
(26,1,126),
(27,1,127),
(28,1,128),
(29,1,129),
(30,1,130),
(31,1,131),
(32,1,132),
(33,1,133),
(34,1,134),
(35,1,135),
(36,1,136),
(37,1,137),
(38,1,138),
(39,1,139),
(40,1,140),
(41,1,141),
(42,1,142),
(43,1,143),
(1,2,100),
(2,2,101),
(3,2,102),
(4,2,103),
(5,2,104),
(6,2,105),
(7,2,106),
(8,2,107),
(9,2,108),
(10,2,109),
(11,2,110),
(12,2,111),
(13,2,112),
(14,2,113),
(15,2,114),
(16,2,115),
(17,2,116),
(18,2,117),
(19,2,118),
(20,2,119),
(21,2,120);
/*!40000 ALTER TABLE `variantes_gorras` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_offset`
--

DROP TABLE IF EXISTS `variantes_offset`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_offset` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_cantidad` int(11) NOT NULL,
  PRIMARY KEY (`id_variante`),
  UNIQUE KEY `id_diseno` (`id_diseno`,`id_cantidad`),
  KEY `id_cantidad` (`id_cantidad`),
  CONSTRAINT `variantes_offset_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_offset` (`id_diseno`),
  CONSTRAINT `variantes_offset_ibfk_2` FOREIGN KEY (`id_cantidad`) REFERENCES `cantidades_notas` (`id_cantidad`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_offset`
--

LOCK TABLES `variantes_offset` WRITE;
/*!40000 ALTER TABLE `variantes_offset` DISABLE KEYS */;
INSERT INTO `variantes_offset` VALUES
(1,1,2),
(2,1,3),
(3,1,4),
(4,2,1),
(5,2,2),
(6,2,3),
(7,2,4),
(8,3,2),
(9,3,3),
(10,3,4);
/*!40000 ALTER TABLE `variantes_offset` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_offset_mem`
--

DROP TABLE IF EXISTS `variantes_offset_mem`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_offset_mem` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_cantidad` int(11) NOT NULL,
  PRIMARY KEY (`id_variante`),
  UNIQUE KEY `id_diseno` (`id_diseno`,`id_cantidad`),
  KEY `id_cantidad` (`id_cantidad`),
  CONSTRAINT `variantes_offset_mem_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_offset` (`id_diseno`),
  CONSTRAINT `variantes_offset_mem_ibfk_2` FOREIGN KEY (`id_cantidad`) REFERENCES `cantidades_notas` (`id_cantidad`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_offset_mem`
--

LOCK TABLES `variantes_offset_mem` WRITE;
/*!40000 ALTER TABLE `variantes_offset_mem` DISABLE KEYS */;
INSERT INTO `variantes_offset_mem` VALUES
(1,1,2),
(2,2,2);
/*!40000 ALTER TABLE `variantes_offset_mem` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_offset_not_cop_carta`
--

DROP TABLE IF EXISTS `variantes_offset_not_cop_carta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_offset_not_cop_carta` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_cantidad` int(11) NOT NULL,
  `copias` int(11) NOT NULL,
  PRIMARY KEY (`id_variante`),
  KEY `id_diseno` (`id_diseno`),
  KEY `id_cantidad` (`id_cantidad`),
  CONSTRAINT `variantes_offset_not_cop_carta_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_offset_not_cop_carta` (`id_diseno`),
  CONSTRAINT `variantes_offset_not_cop_carta_ibfk_2` FOREIGN KEY (`id_cantidad`) REFERENCES `cantidades_notas` (`id_cantidad`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_offset_not_cop_carta`
--

LOCK TABLES `variantes_offset_not_cop_carta` WRITE;
/*!40000 ALTER TABLE `variantes_offset_not_cop_carta` DISABLE KEYS */;
INSERT INTO `variantes_offset_not_cop_carta` VALUES
(1,1,2,1),
(2,1,2,2),
(3,1,3,1),
(4,1,3,2),
(5,1,4,1),
(6,1,4,2),
(7,2,2,1),
(8,2,2,2),
(9,2,3,1),
(10,2,3,2),
(11,2,4,1),
(12,2,4,2),
(13,3,2,1),
(14,3,2,2),
(15,3,3,1),
(16,3,3,2),
(17,3,4,1),
(18,3,4,2);
/*!40000 ALTER TABLE `variantes_offset_not_cop_carta` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_offset_not_cop_carta3`
--

DROP TABLE IF EXISTS `variantes_offset_not_cop_carta3`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_offset_not_cop_carta3` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_cantidad` int(11) NOT NULL,
  `copias` int(11) NOT NULL,
  PRIMARY KEY (`id_variante`),
  KEY `id_diseno` (`id_diseno`),
  KEY `id_cantidad` (`id_cantidad`),
  CONSTRAINT `variantes_offset_not_cop_carta3_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_offset_not_cop_carta3` (`id_diseno`),
  CONSTRAINT `variantes_offset_not_cop_carta3_ibfk_2` FOREIGN KEY (`id_cantidad`) REFERENCES `cantidades_notas` (`id_cantidad`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_offset_not_cop_carta3`
--

LOCK TABLES `variantes_offset_not_cop_carta3` WRITE;
/*!40000 ALTER TABLE `variantes_offset_not_cop_carta3` DISABLE KEYS */;
INSERT INTO `variantes_offset_not_cop_carta3` VALUES
(1,1,2,1),
(2,1,2,2),
(3,1,3,1),
(4,1,3,2);
/*!40000 ALTER TABLE `variantes_offset_not_cop_carta3` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_offset_not_cop_carta8`
--

DROP TABLE IF EXISTS `variantes_offset_not_cop_carta8`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_offset_not_cop_carta8` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_cantidad` int(11) NOT NULL,
  `copias` int(11) NOT NULL,
  PRIMARY KEY (`id_variante`),
  KEY `id_diseno` (`id_diseno`),
  KEY `id_cantidad` (`id_cantidad`),
  CONSTRAINT `variantes_offset_not_cop_carta8_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_offset_not_cop_carta8` (`id_diseno`),
  CONSTRAINT `variantes_offset_not_cop_carta8_ibfk_2` FOREIGN KEY (`id_cantidad`) REFERENCES `cantidades_notas` (`id_cantidad`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_offset_not_cop_carta8`
--

LOCK TABLES `variantes_offset_not_cop_carta8` WRITE;
/*!40000 ALTER TABLE `variantes_offset_not_cop_carta8` DISABLE KEYS */;
INSERT INTO `variantes_offset_not_cop_carta8` VALUES
(1,1,1,1);
/*!40000 ALTER TABLE `variantes_offset_not_cop_carta8` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_offset_not_cop_oficio`
--

DROP TABLE IF EXISTS `variantes_offset_not_cop_oficio`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_offset_not_cop_oficio` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_cantidad` int(11) NOT NULL,
  `copias` int(11) NOT NULL,
  PRIMARY KEY (`id_variante`),
  KEY `id_diseno` (`id_diseno`),
  KEY `id_cantidad` (`id_cantidad`),
  CONSTRAINT `variantes_offset_not_cop_oficio_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_offset_not_cop_oficio` (`id_diseno`),
  CONSTRAINT `variantes_offset_not_cop_oficio_ibfk_2` FOREIGN KEY (`id_cantidad`) REFERENCES `cantidades_notas` (`id_cantidad`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_offset_not_cop_oficio`
--

LOCK TABLES `variantes_offset_not_cop_oficio` WRITE;
/*!40000 ALTER TABLE `variantes_offset_not_cop_oficio` DISABLE KEYS */;
INSERT INTO `variantes_offset_not_cop_oficio` VALUES
(1,1,2,1),
(2,1,2,2),
(3,1,3,1),
(4,1,3,2),
(5,1,4,1),
(6,1,4,2),
(7,2,2,1),
(8,2,2,2),
(9,2,3,1),
(10,2,3,2),
(11,2,4,1),
(12,2,4,2),
(13,3,2,1),
(14,3,2,2),
(15,3,3,1),
(16,3,3,2),
(17,3,4,1),
(18,3,4,2);
/*!40000 ALTER TABLE `variantes_offset_not_cop_oficio` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_pantalones`
--

DROP TABLE IF EXISTS `variantes_pantalones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_pantalones` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_talla` int(11) NOT NULL,
  `id_color` int(11) NOT NULL,
  PRIMARY KEY (`id_variante`),
  UNIQUE KEY `id_diseno` (`id_diseno`,`id_talla`,`id_color`),
  KEY `id_talla` (`id_talla`),
  KEY `id_color` (`id_color`),
  CONSTRAINT `variantes_pantalones_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_pantalones` (`id_diseno`),
  CONSTRAINT `variantes_pantalones_ibfk_2` FOREIGN KEY (`id_talla`) REFERENCES `tallas` (`id_talla`),
  CONSTRAINT `variantes_pantalones_ibfk_3` FOREIGN KEY (`id_color`) REFERENCES `colores` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=241 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_pantalones`
--

LOCK TABLES `variantes_pantalones` WRITE;
/*!40000 ALTER TABLE `variantes_pantalones` DISABLE KEYS */;
INSERT INTO `variantes_pantalones` VALUES
(181,1,11,48),
(182,1,12,48),
(183,1,13,48),
(184,1,14,48),
(185,1,15,48),
(186,1,16,48),
(187,1,17,48),
(188,1,18,48),
(189,2,11,2),
(205,2,11,11),
(197,2,11,49),
(190,2,12,2),
(206,2,12,11),
(198,2,12,49),
(191,2,13,2),
(207,2,13,11),
(199,2,13,49),
(192,2,14,2),
(208,2,14,11),
(200,2,14,49),
(193,2,15,2),
(209,2,15,11),
(201,2,15,49),
(194,2,16,2),
(210,2,16,11),
(202,2,16,49),
(195,2,17,2),
(211,2,17,11),
(203,2,17,49),
(196,2,18,2),
(212,2,18,11),
(204,2,18,49),
(213,3,19,48),
(214,3,20,48),
(215,3,21,48),
(216,3,22,48),
(217,3,23,48),
(218,3,24,48),
(219,3,25,48),
(220,4,19,2),
(234,4,19,11),
(227,4,19,49),
(221,4,20,2),
(235,4,20,11),
(228,4,20,49),
(222,4,21,2),
(236,4,21,11),
(229,4,21,49),
(223,4,22,2),
(237,4,22,11),
(230,4,22,49),
(224,4,23,2),
(238,4,23,11),
(231,4,23,49),
(225,4,24,2),
(239,4,24,11),
(232,4,24,49),
(226,4,25,2),
(240,4,25,11),
(233,4,25,49);
/*!40000 ALTER TABLE `variantes_pantalones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_playeras`
--

DROP TABLE IF EXISTS `variantes_playeras`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_playeras` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_talla` int(11) NOT NULL,
  `id_color` int(11) NOT NULL,
  PRIMARY KEY (`id_variante`),
  UNIQUE KEY `id_diseno` (`id_diseno`,`id_talla`,`id_color`),
  KEY `id_talla` (`id_talla`),
  KEY `id_color` (`id_color`),
  CONSTRAINT `variantes_playeras_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_playeras` (`id_diseno`),
  CONSTRAINT `variantes_playeras_ibfk_2` FOREIGN KEY (`id_talla`) REFERENCES `tallas` (`id_talla`),
  CONSTRAINT `variantes_playeras_ibfk_3` FOREIGN KEY (`id_color`) REFERENCES `colores` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=1093 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_playeras`
--

LOCK TABLES `variantes_playeras` WRITE;
/*!40000 ALTER TABLE `variantes_playeras` DISABLE KEYS */;
INSERT INTO `variantes_playeras` VALUES
(1,1,2,1),
(2,1,2,2),
(3,1,2,3),
(4,1,2,4),
(5,1,2,5),
(6,1,2,6),
(7,1,2,7),
(8,1,2,8),
(9,1,2,9),
(10,1,2,10),
(11,1,2,11),
(12,1,2,12),
(13,1,2,13),
(14,1,2,14),
(15,1,2,15),
(16,1,2,16),
(17,1,2,17),
(18,1,2,18),
(19,1,2,19),
(20,1,2,20),
(21,1,2,21),
(22,1,2,22),
(23,1,2,23),
(24,1,2,24),
(25,1,2,25),
(26,1,2,26),
(27,1,2,27),
(28,1,2,28),
(29,1,2,29),
(30,1,2,30),
(31,1,3,1),
(32,1,3,2),
(33,1,3,3),
(34,1,3,4),
(35,1,3,5),
(36,1,3,6),
(37,1,3,7),
(38,1,3,8),
(39,1,3,9),
(40,1,3,10),
(41,1,3,11),
(42,1,3,12),
(43,1,3,13),
(44,1,3,14),
(45,1,3,15),
(46,1,3,16),
(47,1,3,17),
(48,1,3,18),
(49,1,3,19),
(50,1,3,20),
(51,1,3,21),
(52,1,3,22),
(53,1,3,23),
(54,1,3,24),
(55,1,3,25),
(56,1,3,26),
(57,1,3,27),
(58,1,3,28),
(59,1,3,29),
(60,1,3,30),
(61,1,4,1),
(62,1,4,2),
(63,1,4,3),
(64,1,4,4),
(65,1,4,5),
(66,1,4,6),
(67,1,4,7),
(68,1,4,8),
(69,1,4,9),
(70,1,4,10),
(71,1,4,11),
(72,1,4,12),
(73,1,4,13),
(74,1,4,14),
(75,1,4,15),
(76,1,4,16),
(77,1,4,17),
(78,1,4,18),
(79,1,4,19),
(80,1,4,20),
(81,1,4,21),
(82,1,4,22),
(83,1,4,23),
(84,1,4,24),
(85,1,4,25),
(86,1,4,26),
(87,1,4,27),
(88,1,4,28),
(89,1,4,29),
(90,1,4,30),
(91,1,5,1),
(92,1,5,2),
(93,1,5,3),
(94,1,5,4),
(95,1,5,5),
(96,1,5,6),
(97,1,5,7),
(98,1,5,8),
(99,1,5,9),
(100,1,5,10),
(101,1,5,11),
(102,1,5,12),
(103,1,5,13),
(104,1,5,14),
(105,1,5,15),
(106,1,5,16),
(107,1,5,17),
(108,1,5,18),
(109,1,5,19),
(110,1,5,20),
(111,1,5,21),
(112,1,5,22),
(113,1,5,23),
(114,1,5,24),
(115,1,5,25),
(116,1,5,26),
(117,1,5,27),
(118,1,5,28),
(119,1,5,29),
(120,1,5,30),
(121,1,6,1),
(122,1,6,2),
(123,1,6,3),
(124,1,6,4),
(125,1,6,5),
(126,1,6,6),
(127,1,6,7),
(128,1,6,8),
(129,1,6,9),
(130,1,6,10),
(131,1,6,11),
(132,1,6,12),
(133,1,6,13),
(134,1,6,14),
(135,1,6,15),
(136,1,6,16),
(137,1,6,17),
(138,1,6,18),
(139,1,6,19),
(140,1,6,20),
(141,1,6,21),
(142,1,6,22),
(143,1,6,23),
(144,1,6,24),
(145,1,6,25),
(146,1,6,26),
(147,1,6,27),
(148,1,6,28),
(149,1,6,29),
(150,1,6,30),
(151,1,7,1),
(152,1,7,2),
(153,1,7,3),
(154,1,7,4),
(155,1,7,5),
(156,1,7,6),
(157,1,7,7),
(158,1,7,8),
(159,1,7,9),
(160,1,7,10),
(161,1,7,11),
(162,1,7,12),
(163,1,7,13),
(164,1,7,14),
(165,1,7,15),
(166,1,7,16),
(167,1,7,17),
(168,1,7,18),
(169,1,7,19),
(170,1,7,20),
(171,1,7,21),
(172,1,7,22),
(173,1,7,23),
(174,1,7,24),
(175,1,7,25),
(176,1,7,26),
(177,1,7,27),
(178,1,7,28),
(179,1,7,29),
(180,1,7,30),
(186,2,1,2),
(182,2,1,5),
(183,2,1,7),
(184,2,1,8),
(185,2,1,11),
(187,2,1,12),
(188,2,1,13),
(189,2,1,14),
(190,2,1,15),
(191,2,1,17),
(192,2,1,18),
(193,2,1,19),
(194,2,1,21),
(195,2,1,25),
(196,2,1,28),
(197,2,1,29),
(181,2,1,30),
(203,2,2,2),
(199,2,2,5),
(200,2,2,7),
(201,2,2,8),
(202,2,2,11),
(204,2,2,12),
(205,2,2,13),
(206,2,2,14),
(207,2,2,15),
(208,2,2,17),
(209,2,2,18),
(210,2,2,19),
(211,2,2,21),
(212,2,2,25),
(213,2,2,28),
(214,2,2,29),
(198,2,2,30),
(220,2,3,2),
(216,2,3,5),
(217,2,3,7),
(218,2,3,8),
(219,2,3,11),
(221,2,3,12),
(222,2,3,13),
(223,2,3,14),
(224,2,3,15),
(225,2,3,17),
(226,2,3,18),
(227,2,3,19),
(228,2,3,21),
(229,2,3,25),
(230,2,3,28),
(231,2,3,29),
(215,2,3,30),
(237,2,4,2),
(233,2,4,5),
(234,2,4,7),
(235,2,4,8),
(236,2,4,11),
(238,2,4,12),
(239,2,4,13),
(240,2,4,14),
(241,2,4,15),
(242,2,4,17),
(243,2,4,18),
(244,2,4,19),
(245,2,4,21),
(246,2,4,25),
(247,2,4,28),
(248,2,4,29),
(232,2,4,30),
(254,2,5,2),
(250,2,5,5),
(251,2,5,7),
(252,2,5,8),
(253,2,5,11),
(255,2,5,12),
(256,2,5,13),
(257,2,5,14),
(258,2,5,15),
(259,2,5,17),
(260,2,5,18),
(261,2,5,19),
(262,2,5,21),
(263,2,5,25),
(264,2,5,28),
(265,2,5,29),
(249,2,5,30),
(271,3,1,2),
(268,3,1,5),
(267,3,1,7),
(269,3,1,8),
(270,3,1,11),
(272,3,1,12),
(273,3,1,13),
(274,3,1,14),
(275,3,1,15),
(276,3,1,17),
(277,3,1,18),
(278,3,1,19),
(279,3,1,22),
(280,3,1,23),
(281,3,1,25),
(282,3,1,26),
(283,3,1,29),
(266,3,1,30),
(289,3,2,2),
(286,3,2,5),
(285,3,2,7),
(287,3,2,8),
(288,3,2,11),
(290,3,2,12),
(291,3,2,13),
(292,3,2,14),
(293,3,2,15),
(294,3,2,17),
(295,3,2,18),
(296,3,2,19),
(297,3,2,22),
(298,3,2,23),
(299,3,2,25),
(300,3,2,26),
(301,3,2,29),
(284,3,2,30),
(307,3,3,2),
(304,3,3,5),
(303,3,3,7),
(305,3,3,8),
(306,3,3,11),
(308,3,3,12),
(309,3,3,13),
(310,3,3,14),
(311,3,3,15),
(312,3,3,17),
(313,3,3,18),
(314,3,3,19),
(315,3,3,22),
(316,3,3,23),
(317,3,3,25),
(318,3,3,26),
(319,3,3,29),
(302,3,3,30),
(325,3,4,2),
(322,3,4,5),
(321,3,4,7),
(323,3,4,8),
(324,3,4,11),
(326,3,4,12),
(327,3,4,13),
(328,3,4,14),
(329,3,4,15),
(330,3,4,17),
(331,3,4,18),
(332,3,4,19),
(333,3,4,22),
(334,3,4,23),
(335,3,4,25),
(336,3,4,26),
(337,3,4,29),
(320,3,4,30),
(343,3,5,2),
(340,3,5,5),
(339,3,5,7),
(341,3,5,8),
(342,3,5,11),
(344,3,5,12),
(345,3,5,13),
(346,3,5,14),
(347,3,5,15),
(348,3,5,17),
(349,3,5,18),
(350,3,5,19),
(351,3,5,22),
(352,3,5,23),
(353,3,5,25),
(354,3,5,26),
(355,3,5,29),
(338,3,5,30),
(356,4,2,2),
(357,4,2,5),
(358,4,2,7),
(359,4,2,8),
(360,4,2,11),
(361,4,2,12),
(362,4,2,13),
(363,4,2,14),
(364,4,2,15),
(365,4,2,17),
(366,4,2,18),
(367,4,2,19),
(368,4,2,21),
(369,4,2,25),
(370,4,2,28),
(371,4,2,29),
(372,4,2,30),
(373,4,3,2),
(374,4,3,5),
(375,4,3,7),
(376,4,3,8),
(377,4,3,11),
(378,4,3,12),
(379,4,3,13),
(380,4,3,14),
(381,4,3,15),
(382,4,3,17),
(383,4,3,18),
(384,4,3,19),
(385,4,3,21),
(386,4,3,25),
(387,4,3,28),
(388,4,3,29),
(389,4,3,30),
(390,4,4,2),
(391,4,4,5),
(392,4,4,7),
(393,4,4,8),
(394,4,4,11),
(395,4,4,12),
(396,4,4,13),
(397,4,4,14),
(398,4,4,15),
(399,4,4,17),
(400,4,4,18),
(401,4,4,19),
(402,4,4,21),
(403,4,4,25),
(404,4,4,28),
(405,4,4,29),
(406,4,4,30),
(407,4,5,2),
(408,4,5,5),
(409,4,5,7),
(410,4,5,8),
(411,4,5,11),
(412,4,5,12),
(413,4,5,13),
(414,4,5,14),
(415,4,5,15),
(416,4,5,17),
(417,4,5,18),
(418,4,5,19),
(419,4,5,21),
(420,4,5,25),
(421,4,5,28),
(422,4,5,29),
(423,4,5,30),
(424,5,8,2),
(425,5,8,7),
(426,5,8,11),
(427,5,8,12),
(428,5,8,13),
(429,5,8,14),
(430,5,8,15),
(431,5,8,18),
(432,5,8,19),
(433,5,8,25),
(434,5,8,28),
(457,5,8,30),
(435,5,9,2),
(436,5,9,7),
(437,5,9,11),
(438,5,9,12),
(439,5,9,13),
(440,5,9,14),
(441,5,9,15),
(442,5,9,18),
(443,5,9,19),
(444,5,9,25),
(445,5,9,28),
(458,5,9,30),
(446,5,10,2),
(447,5,10,7),
(448,5,10,11),
(449,5,10,12),
(450,5,10,13),
(451,5,10,14),
(452,5,10,15),
(453,5,10,18),
(454,5,10,19),
(455,5,10,25),
(456,5,10,28),
(459,5,10,30),
(460,6,2,2),
(462,6,2,4),
(467,6,2,7),
(464,6,2,8),
(471,6,2,11),
(469,6,2,12),
(466,6,2,13),
(468,6,2,14),
(465,6,2,15),
(463,6,2,18),
(461,6,2,29),
(470,6,2,30),
(472,6,3,2),
(474,6,3,4),
(479,6,3,7),
(476,6,3,8),
(483,6,3,11),
(481,6,3,12),
(478,6,3,13),
(480,6,3,14),
(477,6,3,15),
(475,6,3,18),
(473,6,3,29),
(482,6,3,30),
(484,6,4,2),
(486,6,4,4),
(491,6,4,7),
(488,6,4,8),
(495,6,4,11),
(493,6,4,12),
(490,6,4,13),
(492,6,4,14),
(489,6,4,15),
(487,6,4,18),
(485,6,4,29),
(494,6,4,30),
(496,6,5,2),
(498,6,5,4),
(503,6,5,7),
(500,6,5,8),
(507,6,5,11),
(505,6,5,12),
(502,6,5,13),
(504,6,5,14),
(501,6,5,15),
(499,6,5,18),
(497,6,5,29),
(506,6,5,30),
(508,6,6,2),
(510,6,6,4),
(515,6,6,7),
(512,6,6,8),
(519,6,6,11),
(517,6,6,12),
(514,6,6,13),
(516,6,6,14),
(513,6,6,15),
(511,6,6,18),
(509,6,6,29),
(518,6,6,30),
(1081,7,2,2),
(1082,7,2,12),
(1083,7,2,30),
(1084,7,3,2),
(1085,7,3,12),
(1086,7,3,30),
(1087,7,4,2),
(1088,7,4,12),
(1089,7,4,30),
(1090,7,5,2),
(1091,7,5,12),
(1092,7,5,30),
(520,8,2,2),
(526,8,2,7),
(524,8,2,8),
(529,8,2,11),
(528,8,2,12),
(522,8,2,13),
(527,8,2,14),
(525,8,2,15),
(523,8,2,18),
(521,8,2,29),
(530,8,2,30),
(531,8,3,2),
(537,8,3,7),
(535,8,3,8),
(540,8,3,11),
(539,8,3,12),
(533,8,3,13),
(538,8,3,14),
(536,8,3,15),
(534,8,3,18),
(532,8,3,29),
(541,8,3,30),
(542,8,4,2),
(548,8,4,7),
(546,8,4,8),
(551,8,4,11),
(550,8,4,12),
(544,8,4,13),
(549,8,4,14),
(547,8,4,15),
(545,8,4,18),
(543,8,4,29),
(552,8,4,30),
(553,8,5,2),
(559,8,5,7),
(557,8,5,8),
(562,8,5,11),
(561,8,5,12),
(555,8,5,13),
(560,8,5,14),
(558,8,5,15),
(556,8,5,18),
(554,8,5,29),
(563,8,5,30),
(564,9,2,2),
(565,9,2,7),
(569,9,2,11),
(566,9,2,12),
(567,9,2,29),
(568,9,2,30),
(570,9,3,2),
(571,9,3,7),
(575,9,3,11),
(572,9,3,12),
(573,9,3,29),
(574,9,3,30),
(576,9,4,2),
(577,9,4,7),
(581,9,4,11),
(578,9,4,12),
(579,9,4,29),
(580,9,4,30),
(582,9,5,2),
(583,9,5,7),
(587,9,5,11),
(584,9,5,12),
(585,9,5,29),
(586,9,5,30),
(588,9,6,2),
(589,9,6,7),
(593,9,6,11),
(590,9,6,12),
(591,9,6,29),
(592,9,6,30),
(594,10,2,2),
(597,10,2,7),
(598,10,2,11),
(599,10,2,12),
(596,10,2,30),
(595,10,2,31),
(600,10,3,2),
(603,10,3,7),
(604,10,3,11),
(605,10,3,12),
(602,10,3,30),
(601,10,3,31),
(606,10,4,2),
(609,10,4,7),
(610,10,4,11),
(611,10,4,12),
(608,10,4,30),
(607,10,4,31),
(612,10,5,2),
(615,10,5,7),
(616,10,5,11),
(617,10,5,12),
(614,10,5,30),
(613,10,5,31),
(618,10,6,2),
(621,10,6,7),
(622,10,6,11),
(623,10,6,12),
(620,10,6,30),
(619,10,6,31),
(624,11,2,2),
(627,11,2,7),
(628,11,2,11),
(629,11,2,12),
(626,11,2,30),
(625,11,2,31),
(630,11,3,2),
(633,11,3,7),
(634,11,3,11),
(635,11,3,12),
(632,11,3,30),
(631,11,3,31),
(636,11,4,2),
(639,11,4,7),
(640,11,4,11),
(641,11,4,12),
(638,11,4,30),
(637,11,4,31),
(642,11,5,2),
(645,11,5,7),
(646,11,5,11),
(647,11,5,12),
(644,11,5,30),
(643,11,5,31),
(672,12,2,30),
(673,12,3,30),
(674,12,4,30),
(675,12,5,30),
(676,12,6,30),
(677,13,2,30),
(678,13,3,30),
(679,13,4,30),
(680,13,5,30),
(681,14,2,2),
(682,14,2,7),
(683,14,2,11),
(684,14,2,12),
(685,14,2,30),
(686,14,2,31),
(687,14,3,2),
(688,14,3,7),
(689,14,3,11),
(690,14,3,12),
(691,14,3,30),
(692,14,3,31),
(693,14,4,2),
(694,14,4,7),
(695,14,4,11),
(696,14,4,12),
(697,14,4,30),
(698,14,4,31),
(699,14,5,2),
(700,14,5,7),
(701,14,5,11),
(702,14,5,12),
(703,14,5,30),
(704,14,5,31),
(705,14,6,2),
(706,14,6,7),
(707,14,6,11),
(708,14,6,12),
(709,14,6,30),
(710,14,6,31),
(711,15,2,2),
(712,15,2,7),
(713,15,2,11),
(714,15,2,12),
(715,15,2,30),
(716,15,2,31),
(717,15,3,2),
(718,15,3,7),
(719,15,3,11),
(720,15,3,12),
(721,15,3,30),
(722,15,3,31),
(723,15,4,2),
(724,15,4,7),
(725,15,4,11),
(726,15,4,12),
(727,15,4,30),
(728,15,4,31),
(729,15,5,2),
(730,15,5,7),
(731,15,5,11),
(732,15,5,12),
(733,15,5,30),
(734,15,5,31),
(735,16,2,2),
(736,16,2,7),
(737,16,2,11),
(738,16,2,12),
(739,16,2,30),
(740,16,2,31),
(741,16,3,2),
(742,16,3,7),
(743,16,3,11),
(744,16,3,12),
(745,16,3,30),
(746,16,3,31),
(747,16,4,2),
(748,16,4,7),
(749,16,4,11),
(750,16,4,12),
(751,16,4,30),
(752,16,4,31),
(753,16,5,2),
(754,16,5,7),
(755,16,5,11),
(756,16,5,12),
(757,16,5,30),
(758,16,5,31),
(759,16,6,2),
(760,16,6,7),
(761,16,6,11),
(762,16,6,12),
(763,16,6,30),
(764,16,6,31),
(765,17,2,2),
(766,17,2,7),
(767,17,2,11),
(768,17,2,12),
(769,17,2,30),
(770,17,2,31),
(771,17,3,2),
(772,17,3,7),
(773,17,3,11),
(774,17,3,12),
(775,17,3,30),
(776,17,3,31),
(777,17,4,2),
(778,17,4,7),
(779,17,4,11),
(780,17,4,12),
(781,17,4,30),
(782,17,4,31),
(783,17,5,2),
(784,17,5,7),
(785,17,5,11),
(786,17,5,12),
(787,17,5,30),
(788,17,5,31),
(789,18,2,2),
(790,18,2,7),
(791,18,2,11),
(792,18,2,12),
(793,18,3,2),
(794,18,3,7),
(795,18,3,11),
(796,18,3,12),
(797,18,4,2),
(798,18,4,7),
(799,18,4,11),
(800,18,4,12),
(801,18,5,2),
(802,18,5,7),
(803,18,5,11),
(804,18,5,12),
(805,19,1,2),
(806,19,1,11),
(807,19,1,30),
(808,19,2,2),
(809,19,2,11),
(810,19,2,30),
(811,19,3,2),
(812,19,3,11),
(813,19,3,30),
(814,19,4,2),
(815,19,4,11),
(816,19,4,30),
(817,19,5,2),
(818,19,5,11),
(819,19,5,30),
(820,19,6,2),
(821,19,6,11),
(822,19,6,30),
(823,20,2,2),
(824,20,2,7),
(825,20,2,11),
(826,20,2,12),
(827,20,2,29),
(828,20,2,30),
(829,20,3,2),
(830,20,3,7),
(831,20,3,11),
(832,20,3,12),
(833,20,3,29),
(834,20,3,30),
(835,20,4,2),
(836,20,4,7),
(837,20,4,11),
(838,20,4,12),
(839,20,4,29),
(840,20,4,30),
(841,20,5,2),
(842,20,5,7),
(843,20,5,11),
(844,20,5,12),
(845,20,5,29),
(846,20,5,30),
(847,20,6,2),
(848,20,6,7),
(849,20,6,11),
(850,20,6,12),
(851,20,6,29),
(852,20,6,30),
(854,21,1,11),
(853,21,1,22),
(855,21,1,30),
(857,21,2,11),
(856,21,2,22),
(858,21,2,30),
(860,21,3,11),
(859,21,3,22),
(861,21,3,30),
(863,21,4,11),
(862,21,4,22),
(864,21,4,30),
(866,21,5,11),
(865,21,5,22),
(867,21,5,30),
(883,22,2,2),
(884,22,2,4),
(885,22,2,5),
(886,22,2,7),
(887,22,2,8),
(888,22,2,11),
(889,22,2,12),
(890,22,2,14),
(891,22,2,21),
(892,22,2,24),
(893,22,2,29),
(894,22,2,30),
(895,22,3,2),
(896,22,3,4),
(897,22,3,5),
(898,22,3,7),
(899,22,3,8),
(900,22,3,11),
(901,22,3,12),
(902,22,3,14),
(903,22,3,21),
(904,22,3,24),
(905,22,3,29),
(906,22,3,30),
(907,22,4,2),
(908,22,4,4),
(909,22,4,5),
(910,22,4,7),
(911,22,4,8),
(912,22,4,11),
(913,22,4,12),
(914,22,4,14),
(915,22,4,21),
(916,22,4,24),
(917,22,4,29),
(918,22,4,30),
(919,22,5,2),
(920,22,5,4),
(921,22,5,5),
(922,22,5,7),
(923,22,5,8),
(924,22,5,11),
(925,22,5,12),
(926,22,5,14),
(927,22,5,21),
(928,22,5,24),
(929,22,5,29),
(930,22,5,30),
(931,22,6,2),
(932,22,6,4),
(933,22,6,5),
(934,22,6,7),
(935,22,6,8),
(936,22,6,11),
(937,22,6,12),
(938,22,6,14),
(939,22,6,21),
(940,22,6,24),
(941,22,6,29),
(942,22,6,30),
(945,23,2,32),
(946,23,2,33),
(947,23,2,34),
(948,23,2,35),
(943,23,2,36),
(944,23,2,37),
(951,23,3,32),
(952,23,3,33),
(953,23,3,34),
(954,23,3,35),
(949,23,3,36),
(950,23,3,37),
(957,23,4,32),
(958,23,4,33),
(959,23,4,34),
(960,23,4,35),
(955,23,4,36),
(956,23,4,37),
(963,23,5,32),
(964,23,5,33),
(965,23,5,34),
(966,23,5,35),
(961,23,5,36),
(962,23,5,37),
(969,23,6,32),
(970,23,6,33),
(971,23,6,34),
(972,23,6,35),
(967,23,6,36),
(968,23,6,37),
(973,24,1,2),
(974,24,1,11),
(975,24,1,13),
(976,24,1,15),
(977,24,1,29),
(978,24,1,30),
(979,24,2,2),
(980,24,2,11),
(981,24,2,13),
(982,24,2,15),
(983,24,2,29),
(984,24,2,30),
(985,24,3,2),
(986,24,3,11),
(987,24,3,13),
(988,24,3,15),
(989,24,3,29),
(990,24,3,30),
(991,24,4,2),
(992,24,4,11),
(993,24,4,13),
(994,24,4,15),
(995,24,4,29),
(996,24,4,30),
(997,24,5,2),
(998,24,5,11),
(999,24,5,13),
(1000,24,5,15),
(1001,24,5,29),
(1002,24,5,30),
(1004,25,2,32),
(1006,25,2,34),
(1003,25,2,36),
(1005,25,2,37),
(1007,25,2,39),
(1008,25,2,40),
(1010,25,3,32),
(1012,25,3,34),
(1009,25,3,36),
(1011,25,3,37),
(1013,25,3,39),
(1014,25,3,40),
(1016,25,4,32),
(1018,25,4,34),
(1015,25,4,36),
(1017,25,4,37),
(1019,25,4,39),
(1020,25,4,40),
(1022,25,5,32),
(1024,25,5,34),
(1021,25,5,36),
(1023,25,5,37),
(1025,25,5,39),
(1026,25,5,40),
(1029,26,2,32),
(1030,26,2,33),
(1031,26,2,34),
(1032,26,2,35),
(1027,26,2,36),
(1028,26,2,37),
(1035,26,3,32),
(1036,26,3,33),
(1037,26,3,34),
(1038,26,3,35),
(1033,26,3,36),
(1034,26,3,37),
(1041,26,4,32),
(1042,26,4,33),
(1043,26,4,34),
(1044,26,4,35),
(1039,26,4,36),
(1040,26,4,37),
(1047,26,5,32),
(1048,26,5,33),
(1049,26,5,34),
(1050,26,5,35),
(1045,26,5,36),
(1046,26,5,37),
(1053,26,6,32),
(1054,26,6,33),
(1055,26,6,34),
(1056,26,6,35),
(1051,26,6,36),
(1052,26,6,37),
(1057,27,2,2),
(1060,27,2,11),
(1059,27,2,12),
(1061,27,2,17),
(1058,27,2,29),
(1062,27,2,30),
(1063,27,3,2),
(1066,27,3,11),
(1065,27,3,12),
(1067,27,3,17),
(1064,27,3,29),
(1068,27,3,30),
(1069,27,4,2),
(1072,27,4,11),
(1071,27,4,12),
(1073,27,4,17),
(1070,27,4,29),
(1074,27,4,30),
(1075,27,5,2),
(1078,27,5,11),
(1077,27,5,12),
(1079,27,5,17),
(1076,27,5,29),
(1080,27,5,30);
/*!40000 ALTER TABLE `variantes_playeras` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_sudaderas`
--

DROP TABLE IF EXISTS `variantes_sudaderas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_sudaderas` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_talla` int(11) NOT NULL,
  `id_color` int(11) NOT NULL,
  PRIMARY KEY (`id_variante`),
  UNIQUE KEY `id_diseno` (`id_diseno`,`id_talla`,`id_color`),
  KEY `id_talla` (`id_talla`),
  KEY `id_color` (`id_color`),
  CONSTRAINT `variantes_sudaderas_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_sudaderas` (`id_diseno`),
  CONSTRAINT `variantes_sudaderas_ibfk_2` FOREIGN KEY (`id_talla`) REFERENCES `tallas` (`id_talla`),
  CONSTRAINT `variantes_sudaderas_ibfk_3` FOREIGN KEY (`id_color`) REFERENCES `colores` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=293 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_sudaderas`
--

LOCK TABLES `variantes_sudaderas` WRITE;
/*!40000 ALTER TABLE `variantes_sudaderas` DISABLE KEYS */;
INSERT INTO `variantes_sudaderas` VALUES
(1,1,2,2),
(11,1,2,7),
(16,1,2,11),
(21,1,2,12),
(26,1,2,29),
(31,1,2,30),
(6,1,2,34),
(2,1,3,2),
(12,1,3,7),
(17,1,3,11),
(22,1,3,12),
(27,1,3,29),
(32,1,3,30),
(7,1,3,34),
(3,1,4,2),
(13,1,4,7),
(18,1,4,11),
(23,1,4,12),
(28,1,4,29),
(33,1,4,30),
(8,1,4,34),
(4,1,5,2),
(14,1,5,7),
(19,1,5,11),
(24,1,5,12),
(29,1,5,29),
(34,1,5,30),
(9,1,5,34),
(5,1,6,2),
(15,1,6,7),
(20,1,6,11),
(25,1,6,12),
(30,1,6,29),
(35,1,6,30),
(10,1,6,34),
(36,2,2,2),
(61,2,2,3),
(66,2,2,4),
(71,2,2,7),
(76,2,2,11),
(81,2,2,12),
(41,2,2,24),
(51,2,2,25),
(86,2,2,29),
(91,2,2,30),
(56,2,2,34),
(46,2,2,47),
(37,2,3,2),
(62,2,3,3),
(67,2,3,4),
(72,2,3,7),
(77,2,3,11),
(82,2,3,12),
(42,2,3,24),
(52,2,3,25),
(87,2,3,29),
(92,2,3,30),
(57,2,3,34),
(47,2,3,47),
(38,2,4,2),
(63,2,4,3),
(68,2,4,4),
(73,2,4,7),
(78,2,4,11),
(83,2,4,12),
(43,2,4,24),
(53,2,4,25),
(88,2,4,29),
(93,2,4,30),
(58,2,4,34),
(48,2,4,47),
(39,2,5,2),
(64,2,5,3),
(69,2,5,4),
(74,2,5,7),
(79,2,5,11),
(84,2,5,12),
(44,2,5,24),
(54,2,5,25),
(89,2,5,29),
(94,2,5,30),
(59,2,5,34),
(49,2,5,47),
(40,2,6,2),
(65,2,6,3),
(70,2,6,4),
(75,2,6,7),
(80,2,6,11),
(85,2,6,12),
(45,2,6,24),
(55,2,6,25),
(90,2,6,29),
(95,2,6,30),
(60,2,6,34),
(50,2,6,47),
(96,3,2,2),
(106,3,2,7),
(111,3,2,11),
(116,3,2,12),
(121,3,2,29),
(126,3,2,30),
(101,3,2,34),
(97,3,3,2),
(107,3,3,7),
(112,3,3,11),
(117,3,3,12),
(122,3,3,29),
(127,3,3,30),
(102,3,3,34),
(98,3,4,2),
(108,3,4,7),
(113,3,4,11),
(118,3,4,12),
(123,3,4,29),
(128,3,4,30),
(103,3,4,34),
(99,3,5,2),
(109,3,5,7),
(114,3,5,11),
(119,3,5,12),
(124,3,5,29),
(129,3,5,30),
(104,3,5,34),
(100,3,6,2),
(110,3,6,7),
(115,3,6,11),
(120,3,6,12),
(125,3,6,29),
(130,3,6,30),
(105,3,6,34),
(131,4,2,2),
(141,4,2,11),
(136,4,2,34),
(132,4,3,2),
(142,4,3,11),
(137,4,3,34),
(133,4,4,2),
(143,4,4,11),
(138,4,4,34),
(134,4,5,2),
(144,4,5,11),
(139,4,5,34),
(135,4,6,2),
(145,4,6,11),
(140,4,6,34),
(146,5,1,2),
(151,5,1,7),
(156,5,1,11),
(161,5,1,12),
(166,5,1,29),
(171,5,1,30),
(147,5,2,2),
(152,5,2,7),
(157,5,2,11),
(162,5,2,12),
(167,5,2,29),
(172,5,2,30),
(148,5,3,2),
(153,5,3,7),
(158,5,3,11),
(163,5,3,12),
(168,5,3,29),
(173,5,3,30),
(149,5,4,2),
(154,5,4,7),
(159,5,4,11),
(164,5,4,12),
(169,5,4,29),
(174,5,4,30),
(150,5,5,2),
(155,5,5,7),
(160,5,5,11),
(165,5,5,12),
(170,5,5,29),
(175,5,5,30),
(176,6,1,2),
(181,6,1,7),
(196,6,1,11),
(201,6,1,12),
(186,6,1,29),
(206,6,1,30),
(191,6,1,34),
(177,6,2,2),
(182,6,2,7),
(197,6,2,11),
(202,6,2,12),
(187,6,2,29),
(207,6,2,30),
(192,6,2,34),
(178,6,3,2),
(183,6,3,7),
(198,6,3,11),
(203,6,3,12),
(188,6,3,29),
(208,6,3,30),
(193,6,3,34),
(179,6,4,2),
(184,6,4,7),
(199,6,4,11),
(204,6,4,12),
(189,6,4,29),
(209,6,4,30),
(194,6,4,34),
(180,6,5,2),
(185,6,5,7),
(200,6,5,11),
(205,6,5,12),
(190,6,5,29),
(210,6,5,30),
(195,6,5,34),
(211,7,1,2),
(216,7,1,7),
(221,7,1,11),
(226,7,1,12),
(231,7,1,29),
(236,7,1,30),
(212,7,2,2),
(217,7,2,7),
(222,7,2,11),
(227,7,2,12),
(232,7,2,29),
(237,7,2,30),
(213,7,3,2),
(218,7,3,7),
(223,7,3,11),
(228,7,3,12),
(233,7,3,29),
(238,7,3,30),
(214,7,4,2),
(219,7,4,7),
(224,7,4,11),
(229,7,4,12),
(234,7,4,29),
(239,7,4,30),
(215,7,5,2),
(220,7,5,7),
(225,7,5,11),
(230,7,5,12),
(235,7,5,29),
(240,7,5,30),
(241,8,2,2),
(245,8,2,7),
(249,8,2,11),
(253,8,2,12),
(257,8,2,29),
(261,8,2,30),
(242,8,3,2),
(246,8,3,7),
(250,8,3,11),
(254,8,3,12),
(258,8,3,29),
(262,8,3,30),
(243,8,4,2),
(247,8,4,7),
(251,8,4,11),
(255,8,4,12),
(259,8,4,29),
(263,8,4,30),
(244,8,5,2),
(248,8,5,7),
(252,8,5,11),
(256,8,5,12),
(260,8,5,29),
(264,8,5,30),
(265,9,2,2),
(273,9,2,7),
(277,9,2,11),
(281,9,2,12),
(285,9,2,29),
(289,9,2,30),
(269,9,2,34),
(266,9,3,2),
(274,9,3,7),
(278,9,3,11),
(282,9,3,12),
(286,9,3,29),
(290,9,3,30),
(270,9,3,34),
(267,9,4,2),
(275,9,4,7),
(279,9,4,11),
(283,9,4,12),
(287,9,4,29),
(291,9,4,30),
(271,9,4,34),
(268,9,5,2),
(276,9,5,7),
(280,9,5,11),
(284,9,5,12),
(288,9,5,29),
(292,9,5,30),
(272,9,5,34);
/*!40000 ALTER TABLE `variantes_sudaderas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `variantes_tazas`
--

DROP TABLE IF EXISTS `variantes_tazas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `variantes_tazas` (
  `id_variante` int(11) NOT NULL AUTO_INCREMENT,
  `id_diseno` int(11) NOT NULL,
  `id_color` int(11) NOT NULL,
  PRIMARY KEY (`id_variante`),
  UNIQUE KEY `id_diseno` (`id_diseno`,`id_color`),
  KEY `id_color` (`id_color`),
  CONSTRAINT `variantes_tazas_ibfk_1` FOREIGN KEY (`id_diseno`) REFERENCES `disenos_gorras` (`id_diseno`),
  CONSTRAINT `variantes_tazas_ibfk_2` FOREIGN KEY (`id_color`) REFERENCES `colores` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `variantes_tazas`
--

LOCK TABLES `variantes_tazas` WRITE;
/*!40000 ALTER TABLE `variantes_tazas` DISABLE KEYS */;
INSERT INTO `variantes_tazas` VALUES
(1,1,145),
(2,1,146),
(3,1,147),
(4,1,148),
(5,1,149),
(6,1,150),
(7,1,151),
(8,1,152),
(9,1,153),
(10,2,154);
/*!40000 ALTER TABLE `variantes_tazas` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-11-18 18:43:32
