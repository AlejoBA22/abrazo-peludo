-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: tienda
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `adopciones`
--

DROP TABLE IF EXISTS `adopciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `adopciones` (
  `id` int NOT NULL AUTO_INCREMENT,
  `mascota_id` int NOT NULL,
  `mascota_nombre` varchar(255) DEFAULT NULL,
  `nombre_completo` varchar(255) DEFAULT NULL,
  `cedula` varchar(255) DEFAULT NULL,
  `telefono` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `direccion` varchar(255) DEFAULT NULL,
  `tipo_vivienda` varchar(255) DEFAULT NULL,
  `otras_mascotas` varchar(5) DEFAULT NULL,
  `fecha` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `otros_mascotas` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `adopciones`
--

LOCK TABLES `adopciones` WRITE;
/*!40000 ALTER TABLE `adopciones` DISABLE KEYS */;
INSERT INTO `adopciones` VALUES (1,2,'Lunar','Alejandro Berdella Almanza','1064991008','3207683296','alejoberdella@gmail.com','Medellín','Apartamento',NULL,'2026-06-02 01:11:20','No'),(2,7,'Tiana','Danna Ordoñez','1088156822','3104336863','valentinaalarcon@gmail.com','Medellín','Apartamento',NULL,'2026-06-02 01:28:41','No'),(3,11,'Samy','Daniela Reinstag Ozuna','1234567890','321456789','oooozuuunaaa@gmail.com','Cereté','Casa',NULL,'2026-06-02 01:34:25','Si'),(4,5,'Medusa','Fernanda Berdella Almanza','1234567890','1234567890','pancha@email.com','Cereté','Casa',NULL,'2026-06-02 01:57:07','Si'),(5,5,'Medusa','Alejandro Berdella Almanza','1234567890','3207683296','alejoberdella@gmail.com','Medellín','Casa',NULL,'2026-06-02 02:37:36','Si'),(6,11,'Samy','Anny Almanza','123466','2543245','anny@email.com','Leticia','Casa',NULL,'2026-06-05 02:06:59','Si'),(7,2,'Lunar','Alejo','23234','34324324','alejo@email.com','Mi casa','Apartamento',NULL,'2026-06-05 19:34:20','Si');
/*!40000 ALTER TABLE `adopciones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `citas`
--

DROP TABLE IF EXISTS `citas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `citas` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre_dueno` varchar(255) DEFAULT NULL,
  `telefono` varchar(255) DEFAULT NULL,
  `nombre_mascota` varchar(255) DEFAULT NULL,
  `servicio` varchar(255) DEFAULT NULL,
  `fecha` varchar(255) DEFAULT NULL,
  `hora` varchar(255) DEFAULT NULL,
  `fecha_registro` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `citas`
--

LOCK TABLES `citas` WRITE;
/*!40000 ALTER TABLE `citas` DISABLE KEYS */;
INSERT INTO `citas` VALUES (1,'Alejandro Berdella','3207683296','Lunar','Guardería','2026-06-04','15:45','2026-06-04 00:49:10'),(2,'Fernanda','123456','Lunar','Aseo','2026-06-05','14:00','2026-06-05 01:59:41'),(3,'Anny','1345234','Lunar','Guardería','2026-06-05','17:00','2026-06-05 02:07:40'),(4,'Danna ','2345345','Tiana','Guardería','2026-07-05','14:33','2026-06-05 02:42:38'),(5,'Alejo','2342','Lunar','Aseo','22323-01-01','16:04','2026-06-05 19:35:32');
/*!40000 ALTER TABLE `citas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `compras`
--

DROP TABLE IF EXISTS `compras`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `compras` (
  `id` int NOT NULL AUTO_INCREMENT,
  `producto_id` int NOT NULL,
  `producto_nombre` varchar(255) DEFAULT NULL,
  `cantidad` int NOT NULL,
  `total` decimal(38,2) DEFAULT NULL,
  `nombre` varchar(255) DEFAULT NULL,
  `telefono` varchar(255) DEFAULT NULL,
  `direccion` varchar(255) DEFAULT NULL,
  `metodo_pago` varchar(255) DEFAULT NULL,
  `fecha` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `compras`
--

LOCK TABLES `compras` WRITE;
/*!40000 ALTER TABLE `compras` DISABLE KEYS */;
INSERT INTO `compras` VALUES (1,1,'Croquetas Premium',2,70000.00,'Alejandro Berdella','3207683296','Medellín, a mi casa','Nequi','2026-06-04 20:35:05'),(2,2,'Juguete de cuerda',29,435000.00,'Michel','1234556789','Bello','Efectivo contra entrega','2026-06-04 20:40:24'),(3,5,'Churros para gatos',2,24000.00,'Andrés Díaz','1234567890','El cañito','Efectivo contra entrega','2026-06-04 21:13:00'),(4,4,'Antipulgas',2,50000.00,'Alejandro','23467','Mi casa','Efectivo contra entrega','2026-06-05 02:00:25'),(5,4,'Antipulgas',2,50000.00,'Anny Almanza','1234512','Leticia','Efectivo contra entrega','2026-06-05 02:08:24'),(6,4,'Antipulgas',2,50000.00,'Danna','2342343','Nariño','Efectivo contra entrega','2026-06-05 02:43:38'),(7,4,'Antipulgas',14,350000.00,'Alejandro','324324324','Medellín','Nequi','2026-06-05 18:11:47'),(8,1,'Croquetas Premium',2,70000.00,'Alejo','32434','Mi casa','Nequi','2026-06-05 19:37:01');
/*!40000 ALTER TABLE `compras` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `mascotas`
--

DROP TABLE IF EXISTS `mascotas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `mascotas` (
  `id` int NOT NULL AUTO_INCREMENT,
  `edad` int NOT NULL,
  `especie` varchar(255) DEFAULT NULL,
  `nombre` varchar(255) DEFAULT NULL,
  `raza` varchar(255) DEFAULT NULL,
  `sexo` varchar(255) DEFAULT NULL,
  `condiciones` varchar(255) DEFAULT NULL,
  `personalidad` varchar(255) DEFAULT NULL,
  `foto` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `mascotas`
--

LOCK TABLES `mascotas` WRITE;
/*!40000 ALTER TABLE `mascotas` DISABLE KEYS */;
INSERT INTO `mascotas` VALUES (2,5,'Gato','Lunar','Persa','Macho','Vacunado, Castrado','Solitario, amargado e independiente','assets/img/Lunar.jpeg'),(5,3,'Serpiente','Medusa','N/A','Hembra','Sana','Quieta, dormilona y elegante','assets/img/medusa.jpeg'),(7,2,'Gato','Tiana','Siamés','Hembra','Vacunada, esterilizada','Cariñosa, juguetona y misteriosa','assets/img/tiana.jpeg'),(9,4,'Perro','Yoongi','Bulldog francés','Macho','Vacunado','Amistoso, dormilón e hiperactivo','assets/img/yoongi.jpeg'),(11,4,'Perro','Samy','Jack Russell terrier','Macho','Vacunado, castrado','Amoroso, inquieto y juguetón','assets/img/Sammy.jpeg'),(12,2,'Cacatúa ninfa','Paco','N/A','Macho','Saludable','Amoroso, ruidoso y salvaje','assets/img/paco.jpg'),(13,3,'Perro','Toby','Labrador','Macho','Vacunado','Ruidoso','assets/img/taboy.jpg');
/*!40000 ALTER TABLE `mascotas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `productos`
--

DROP TABLE IF EXISTS `productos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `productos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(255) DEFAULT NULL,
  `categoria` varchar(255) DEFAULT NULL,
  `descripcion` varchar(255) DEFAULT NULL,
  `precio` decimal(38,2) DEFAULT NULL,
  `stock` int NOT NULL,
  `foto` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `productos`
--

LOCK TABLES `productos` WRITE;
/*!40000 ALTER TABLE `productos` DISABLE KEYS */;
INSERT INTO `productos` VALUES (1,'Croquetas Premium','Comida','Alimento balanceado para perros adultos',35000.00,46,'assets/img/croquetas.png'),(2,'Juguete de cuerda','Juguetes','Juguete resistente para perros',15000.00,1,'assets/img/juguete.jpeg'),(3,'Collar ajustable','Accesorios','Collar cómodo y resistente',20000.00,40,'assets/img/collar.jpg'),(4,'Antipulgas','Medicamentos','Tratamiento antipulgas para perros y gatos',25000.00,0,'assets/img/antipulgas.jpg'),(5,'Churros para gatos','Comida','Snacks cremosos para gatos',12000.00,48,'assets/img/churros.jpg'),(6,'Juguete de raton','Juguetes','Juguete pequeño para gatos',20000.00,30,'assets/img/ratones.jpg'),(8,'Antiparasitarios internos','Medicamentos','Tratamiento para parasitos gatunos',30000.00,20,'assets/img/antiparasitario.jpg');
/*!40000 ALTER TABLE `productos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id` int NOT NULL AUTO_INCREMENT,
  `contrasena` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `usuario` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (1,'P4t4g0t1t4n_22','alejo@email.com','Alejo'),(2,'Tuki1234','jennifer@email.com','Jennifer'),(3,'4ndr3_','andres@email.com','Andrés'),(4,'Dannita1234','dannita@email.com','Dannita'),(5,'Asimlovv22','asimlovv@email.com','Asimlovv'),(6,'Michelada','michel@email.com','Michel'),(7,'Anny1234','anny@email.com','Anny');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-06-06 11:43:23
