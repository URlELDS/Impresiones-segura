use impsegura;

CREATE TABLE disenos_playeras (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    sexo ENUM('Caballero', 'Joven', 'Dama', 'Niño', 'Bebé') NOT NULL,
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sentencia para insertar los 27 diseños de playeras identificados en el modal HTML.
INSERT INTO disenos_playeras (codigo, nombre, sexo, ruta_imagen) VALUES
-- 1. Modelos Peso Completo Cuello Redondo Manga Corta (C0300, J0300, D0300, N0300, B0300)
('C0300', 'Playera Peso Completo Cuello Redondo Manga Corta', 'Caballero', 'imagenes/playeras/C0300.png'),
('J0300', 'Playera Peso Completo Cuello Redondo Manga Corta Unissex', 'Joven', 'imagenes/playeras/J0300.png'),
('D0300', 'Playera Peso Completo Cuello Redondo Manga Corta con Silueta', 'Dama', 'imagenes/playeras/D0300.png'),
('N0300', 'Playera Peso Completo Cuello Redondo Manga Corta Unissex', 'Niño', 'imagenes/playeras/D0300.png'),
('B0300', 'Playera Peso Completo Cuello Redondo Manga Corta Unissex', 'Bebé', 'imagenes/playeras/B0300.png'),

-- 2. Modelos Tipo Polo (C0550, N0501, D0550, C0501, C1502, D1502)
('C0550', 'Playera Tipo Polo Piqué Manga Corta', 'Caballero', 'imagenes/playeras/C0550.png'),
('N0501', 'Playera Tipo Polo Piqué Manga Corta', 'Niño', 'imagenes/playeras/N0501.png'),
('D0550', 'Playera Tipo Polo Piqué Manga Corta con Silueta', 'Dama', 'imagenes/playeras/D0550.png'),
('C0501', 'Playera Tipo Polo Piqué Manga Larga', 'Caballero', 'imagenes/playeras/C0501.png'),
('C1502', 'Playera Tipo Polo Manga Corta', 'Caballero', 'imagenes/playeras/C1502.png'),
('D1502', 'Playera Tipo Polo Manga Corta con Silueta', 'Dama', 'imagenes/playeras/D1502.png'),

-- 3. Modelos Cuello Redondo Manga Corta/Larga (C1300, D1300, C1304, D1304, C1302, D1302)
('C1300', 'Playera Cuello Redondo Manga Corta', 'Caballero', 'imagenes/playeras/C1300.png'),
('D1300', 'Playera Cuello Redondo Manga Corta con Silueta', 'Dama', 'imagenes/playeras/D1300.png'),
('C1304', 'Playera Cuello Redondo Manga Larga', 'Caballero', 'imagenes/playeras/C1304.png'),
('D1304', 'Playera Cuello Redondo Manga Larga con Silueta', 'Dama', 'imagenes/playeras/D1304.png'),
('C1302', 'Playera Cuello Redondo Manga Corta', 'Caballero', 'imagenes/playeras/C1302.png'),
('D1302', 'Playera Cuello Redondo Manga Corta con Silueta', 'Dama', 'imagenes/playeras/D1302.png'),

-- 4. Modelos Varios (N1302, C0306, C0310, D0306)
('N1302', 'Playera Cuello Redondo Manga Corta', 'Niño', 'imagenes/playeras/N1302.png'),
('C0306', 'Playera Cuello V Manga Corta', 'Caballero', 'imagenes/playeras/C0306.png'),
('C0310', 'Playera Peso Completo Cuello Redondo sin Mangas', 'Caballero', 'imagenes/playeras/C0310.png'),
('D0306', 'Playera Cuello V Manga Corta con Silueta', 'Dama', 'imagenes/playeras/D0306.png'),

-- 5. Modelos Adicionales de Manga Larga y Cuello V (C0304, C0356, D0304, D0356, C0354, N0304)
('C0304', 'Playera Cuello Redondo Manga Larga', 'Caballero', 'imagenes/playeras/C0304.png'),
('C0356', 'Playera Cuello V Manga Corta', 'Caballero', 'imagenes/playeras/C0356.png'),
('D0304', 'Playera Cuello Redondo Manga Larga con Silueta', 'Dama', 'imagenes/playeras/D0304.png'),
('D0356', 'Playera Cuello V Manga Corta con Silueta', 'Dama', 'imagenes/playeras/D0356.png'),
('C0354', 'Playera Cuello Redondo Manga Larga', 'Caballero', 'imagenes/playeras/C0354.png'),
('N0304', 'Playera Peso Completo Cuello Redondo Manga Larga', 'Niño', 'imagenes/playeras/N0304.png'); 

CREATE TABLE tallas (
    id_talla INT AUTO_INCREMENT PRIMARY KEY,
    talla VARCHAR(20) NOT NULL UNIQUE
);

INSERT INTO tallas (talla) VALUES
('CH-EG'),
('EEG'),
('EEEG'),
('ECH-EG'),
('CH(4A)-EG(14A)'),
('1'),
('2'),
('3');


CREATE TABLE colores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    hex VARCHAR(7) NOT NULL
);

INSERT INTO colores (nombre, hex) VALUES
('Beige', '#D6D0B4'),
('Marino', '#1E2B5C'),
('Verde Bosque', '#2E3E1E'),
('Marron', '#73001B'),
('Carbon', '#555555'),
('Chocolate', '#5B3A1B'),
('Royal', '#0A2472'),
('Jade', '#058240'),
('Ladrillo', '#7A0A0A'),
('Olivo', '#5A4B1C'),
('Negro', '#000000'),
('Rojo', '#E01B24'),
('Turquesa', '#00A6D6'),
('Naranja', '#FF7B00'),
('Fucsia', '#C2185B'),
('Ocre', '#B24C00'),
('Morado', '#4C2E91'),
('Lima', '#94C11F'),
('Canario', '#FFF59D'),
('Delfin', '#C2C2C2'),
('Mango', '#FFD700'),
('Coral', '#F4A582'),
('Aqua', '#9DD3A8'),
('Arena', '#FFF8DC'),
('Rosa Pastel', '#FFD3D3'),
('Azul Claro', '#B3E5FC'),
('Plata', '#D0D0D0'),
('Celeste', '#3A6EA5'),
('Gris Jaspe', '#96B99B'),
('Blanco', '#FFFFFF');

CREATE TABLE variantes_playeras (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_talla INT NOT NULL,
    id_color INT NOT NULL,
    FOREIGN KEY (id_diseno) REFERENCES disenos_playeras(id_diseno),
    FOREIGN KEY (id_talla) REFERENCES tallas(id_talla),
    FOREIGN KEY (id_color) REFERENCES colores(id_color),
    UNIQUE (id_diseno, id_talla, id_color)
);

INSERT INTO variantes_playeras (id_diseno, id_talla, id_color, stock, precio)
VALUES
(1, 1, 1),   -- C0300, talla CH, color Beige
(1, 2, 10),   -- C0300, talla M, color Rojo
(1, 3, 20);   -- C0300, talla G, color Naranja


select * from disenos_playeras;

--PLAYERAS 
INSERT INTO variantes_playeras (id_diseno, id_talla, id_color) VALUES
diseño 9, tallas 2 al 6, color 2,7,12,29,30,11
diseño 10, tallas 2 al 6, color 2,31,30,7,11,12
diseño 11, tallas 2 al 5, color 2,31,30,7,11,12
diseño 12, tallas 2 al 6, color 30
diseño 13, tallas 2 al 5, color 30
diseño 14, tallas 2 al 6, color 2,7,11,12,30,31
diseño 15, tallas 2 al 5, color 2,7,11,12,30,31
diseño 16, tallas 2 al 6, color 2,7,11,12,30,31
diseño 17, tallas 2 al 5, color 2,7,11,12,30,31
diseño 18, tallas 2 al 5, color 2,7,11,12
diseño 19, tallas 1 al 6, color 2,11,30
diseño 20, tallas 2 al 6, color 2,7,11,12,29,30
diseño 21, tallas 1 al 5, color 22,11,30
diseño 22, tallas 2 al 6, color 2,4,5,7,8,11,12,14,21,24,29,30
diseño 23, tallas 2 al 6, color 36,37,32,33,34,35
diseño 24, tallas 1 al 5, color 2,11,13,15,29,30
diseño 25, tallas 2 al 5, color 36,32,37,34,39,40
diseño 26, tallas 2 al 6, color 36,37,32,33,34,35
diseño 27, tallas 2 al 5, color 2,29,12,11,17,30


--CAMISAS
INSERT INTO variantes_camisas (id_diseno, id_talla, id_color) VALUES
diseño 1, tallas 2 al 6, color 41
diseño 2, tallas 2 al 6, color 41
diseño 3, tallas 2 al 6, color 42,30
diseño 4, tallas 2 al 6, color 2,11,12,43,1,30
diseño 5, tallas 2 al 6, color 2,31,44,11,12,43,1,30
diseño 6, tallas 2 al 6, color 41
diseño 7, tallas 2 al 6, color 41
diseño 8, tallas 2 al 6, color 42,30
diseño 9, tallas 2 al 6, color 31,45,46,42,30
diseño 10, tallas 2 al 6, color 2,11,12,43,1,30
diseño 11, tallas 2 al 6, color 2,31,44,11,12,43,1,30


--SUDADERAS 
INSERT INTO variantes_sudaderas (id_diseno, id_talla, id_color) VALUES
diseño 1, tallas 2 al 6, color 2,34,7,11,12,29,30
diseño 2, tallas 2 al 6, color 2,24,47,25,34,3,4,7,11,12,29,30
diseño 3, tallas 2 al 6, color 2,34,7,11,12,29,30
diseño 4, tallas 2 al 6, color 2,34,11
diseño 5, tallas 1 al 5, color 2,7,11,12,29,30
diseño 6, tallas 1 al 5, color 2,7,29,34,11,12,30
diseño 7, tallas 1 al 5, color 2,7,11,12,29,30
diseño 8, tallas 2 al 5, color 2,7,11,12,29,30
diseño 9, tallas 2 al 5, color 2,34,7,11,12,29,30

--PANTALONES 
INSERT INTO variantes_pantalones(id_diseno, id_talla, id_color) VALUES
diseño 1, tallas 11 al 18, color 48
diseño 2, tallas 11 al 18, color 2,49,11
diseño 3, tallas 19 al 25, color 48
diseño 4, tallas 19 al 25, color 2,49,11


INSERT INTO colores (nombre, hex, tipo, ruta_textura) VALUES
-- Colores sólidos (Indigo y variantes de Azul, Rosa y Vino)
('Indigo Claro', '#4169E1', 'Jaspe', 'imagenes/colores/indigo claro.png'),
('Azul Cielo', '#87CEEB', 'Sólido', ''),
('Azul Francia', '#318CE7', 'Sólido', ''),
('Vino', '#722F37', 'Sólido', ''),
('Rosa', '#FFC0CB', 'Sólido', ''),
('Cobalto', '#0047AB', 'Sólido', ''),
('Lavanda', '#E6E6FA', 'Sólido', ''),
('Indigo Oscuro', '#3F00FF', 'Jaspe', 'imagenes/colores/indigo oscuro.png');


--bolsas 
INSERT INTO variantes_bolsas(id_diseno, id_color) VALUES
diseño 1, color 12,53,50,14,51
diseño 2, color 12,53,50,11,52

diseño 3, color 48
diseño 4, color 2,49,11

diseño 5, color 60,61,62,63
diseño 6, color 51,12,17,53,50,11,30,14,2
diseño 7, color 12,53,50,11,30,44
diseño 8, color 12,53,50,11,30
diseño 9, color 12,11,53,30,14,59






29	Gris Jaspe	#41464bff	../../imagenes/colores/marino jaspe.png	Jaspe

quiero que me ayudes a ponerle cantidad a los colores 


INSERT INTO colores (nombre, hex, ruta_textura, tipo)
VALUES ('La Leyenda de los Volcanes', '#c4c8ffff','imagenes/bolsas/diseño/BI01', 'Diseño');



INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('La Leyenda de los Volcanes', '#FFFFFF', 'imagenes/bolsas/diseños/BI01.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Entre las Flores', '#FFFFFF', 'imagenes/bolsas/diseños/BI02.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Morenita del Tepeyac', '#FFFFFF', 'imagenes/bolsas/diseños/BI03.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Frutas Frescas', '#FFFFFF', 'imagenes/bolsas/diseños/BI04.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Dulce Despertar', '#FFFFFF', 'imagenes/bolsas/diseños/BI05.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Linda Marchantita', '#FFFFFF', 'imagenes/bolsas/diseños/BI06.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Al Son del Mariachi', '#FFFFFF', 'imagenes/bolsas/diseños/BI07.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Noche en Paris', '#FFFFFF', 'imagenes/bolsas/diseños/BI08.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Sazon Mexicano', '#FFFFFF', 'imagenes/bolsas/diseños/BI09.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('el Sabor del Maiz', '#FFFFFF', 'imagenes/bolsas/diseños/BI10.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('De Flor en Flor', '#FFFFFF', 'imagenes/bolsas/diseños/BI11.png', 'Diseño_Bolsa');

INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Rincon Pintoresco', '#FFFFFF', 'imagenes/bolsas/diseños/BMP01.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Abundancia Para Mi Mesa', '#FFFFFF', 'imagenes/bolsas/diseños/BMP02.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Paraiso Bajo el Sol', '#FFFFFF', 'imagenes/bolsas/diseños/BMP03.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Estampa Otoñal', '#FFFFFF', 'imagenes/bolsas/diseños/BMP04.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Cantos Primaverales', '#FFFFFF', 'imagenes/bolsas/diseños/BMP05.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Nuevos Amigos en el Rancho', '#FFFFFF', 'imagenes/bolsas/diseños/BMP06.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Fiesta de Mi Pueblo', '#FFFFFF', 'imagenes/bolsas/diseños/BMP07.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Nobleza Mexicana', '#FFFFFF', 'imagenes/bolsas/diseños/BMP08.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Acuarela Floral', '#FFFFFF', 'imagenes/bolsas/diseños/BMP09.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Encanto de Sabores', '#FFFFFF', 'imagenes/bolsas/diseños/BMP11.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Pan, Chocolate y Cafe', '#FFFFFF', 'imagenes/bolsas/diseños/BMP12.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Armonia de Color', '#FFFFFF', 'imagenes/bolsas/diseños/BMP13.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Bendicion Guadalupana', '#FFFFFF', 'imagenes/bolsas/diseños/BMP14.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Emblemas de Mi Patria', '#FFFFFF', 'imagenes/bolsas/diseños/BMP15.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Paris Luminoso', '#FFFFFF', 'imagenes/bolsas/diseños/BMP16.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Alegria Artesanal', '#FFFFFF', 'imagenes/bolsas/diseños/BMP17.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Frescura del Dia', '#FFFFFF', 'imagenes/bolsas/diseños/BMP18.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Regalo Especial', '#FFFFFF', 'imagenes/bolsas/diseños/BMP19.png', 'Diseño_Bolsa');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Virgen Guadalupana', '#FFFFFF', 'imagenes/bolsas/diseños/BMP20.png', 'Diseño_Bolsa');

INSERT INTO variantes_bolsas (id_diseño, id_color, ruta_imagen_variante) VALUES 
(4, 69, 'imagenes/bolsas/diseños/BI01.png'),
(4, 71, 'imagenes/bolsas/diseños/BI02.png'),
(4, 72, 'imagenes/bolsas/diseños/BI03.png'),
(4, 73, 'imagenes/bolsas/diseños/BI04.png'),
(4, 74, 'imagenes/bolsas/diseños/BI05.png'),
(4, 75, 'imagenes/bolsas/diseños/BI06.png'),
(4, 76, 'imagenes/bolsas/diseños/BI07.png'),
(4, 77, 'imagenes/bolsas/diseños/BI08.png'),
(4, 78, 'imagenes/bolsas/diseños/BI09.png'),
(4, 79, 'imagenes/bolsas/diseños/BI10.png'),
(4, 80, 'imagenes/bolsas/diseños/BI11.png');

INSERT INTO variantes_bolsas (id_diseño, id_color, ruta_imagen_variante) VALUES 
(3, 81, 'imagenes/bolsas/diseños/BMP01.png'),
(3, 82, 'imagenes/bolsas/diseños/BMP02.png'),
(3, 83, 'imagenes/bolsas/diseños/BMP03.png'),
(3, 84, 'imagenes/bolsas/diseños/BMP04.png'),
(3, 85, 'imagenes/bolsas/diseños/BMP05.png'),
(3, 86, 'imagenes/bolsas/diseños/BMP06.png'),
(3, 87, 'imagenes/bolsas/diseños/BMP07.png'),
(3, 88, 'imagenes/bolsas/diseños/BMP08.png'),
(3, 89, 'imagenes/bolsas/diseños/BMP09.png'),
(3, 90, 'imagenes/bolsas/diseños/BMP11.png'),
(3, 91, 'imagenes/bolsas/diseños/BMP12.png'),
(3, 92, 'imagenes/bolsas/diseños/BMP13.png'),
(3, 93, 'imagenes/bolsas/diseños/BMP14.png'),
(3, 94, 'imagenes/bolsas/diseños/BMP15.png'),
(3, 95, 'imagenes/bolsas/diseños/BMP16.png'),
(3, 96, 'imagenes/bolsas/diseños/BMP17.png'),
(3, 97, 'imagenes/bolsas/diseños/BMP18.png'),
(3, 98, 'imagenes/bolsas/diseños/BMP19.png'),
(3, 99, 'imagenes/bolsas/diseños/BMP20.png');
 
INSERT INTO disenos_gorras (codigo, nombre, sexo, ruta_imagen, fecha_creacion  ) VALUES 
('A-10', 'Gorra de Malla', 'unissex', 'imagenes/gorras/A-10.png'),
('ACR00', 'Gorra de Acrilico', 'unissex', 'imagenes/gorras/ACR00.png');

INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Gris Oxford', '#FFFFFF', 'imagenes/gorras/Acrilico/Gris Oxford.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Roja', '#FFFFFF', 'imagenes/gorras/Acrilico/Rojo.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Fiusha', '#FFFFFF', 'imagenes/gorras/Acrilico/Fiusha.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Verde Militar', '#FFFFFF', 'imagenes/gorras/Acrilico/Verde Militar.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Naranja', '#FFFFFF', 'imagenes/gorras/Acrilico/Naranja.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Verde Limon', '#FFFFFF', 'imagenes/gorras/Acrilico/Verde Limon.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Verde Bandera', '#FFFFFF', 'imagenes/gorras/Acrilico/Verde Bandera.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Azul Rey', '#FFFFFF', 'imagenes/gorras/Acrilico/Azul Rey.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Azul Cielo', '#FFFFFF', 'imagenes/gorras/Acrilico/Azul Cielo.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Azul Turquesa', '#FFFFFF', 'imagenes/gorras/Acrilico/Azul Turquesa.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Amarillo Mango', '#FFFFFF', 'imagenes/gorras/Acrilico/Amarillo Mango.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Vino', '#FFFFFF', 'imagenes/gorras/Acrilico/Vino.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Caqui', '#FFFFFF', 'imagenes/gorras/Acrilico/Caqui.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Morada', '#FFFFFF', 'imagenes/gorras/Acrilico/Morado.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Verde Botella', '#FFFFFF', 'imagenes/gorras/Acrilico/Verde botella.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Negra', '#FFFFFF', 'imagenes/gorras/Acrilico/Negro.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Gris Perla', '#FFFFFF', 'imagenes/gorras/Acrilico/Gris perla.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Marino', '#FFFFFF', 'imagenes/gorras/Acrilico/Marino.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Rosa Pastel', '#FFFFFF', 'imagenes/gorras/Acrilico/Rosa pastel.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Cafe', '#FFFFFF', 'imagenes/gorras/Acrilico/Caf.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Amarillo Canario', '#FFFFFF', 'imagenes/gorras/Acrilico/Amarillo Canario.png', 'Jaspe');

INSERT INTO variantes_bolsas (id_diseño, id_color) VALUES 
(2, 100),
(2, 101),
(2, 102),
(2, 103),
(2, 104),
(2, 105),
(2, 106),
(2, 107),
(2, 108),
(2, 109),
(2, 110),
(2, 111),
(2, 112),
(2, 113),
(2, 114),
(2, 115),
(2, 116),
(2, 117),
(2, 118),
(2, 119),
(2, 120);
INSERT INTO variantes_bolsas (id_diseno, id_color) VALUES 
(1, 122),
(1, 123),
(1, 124),
(1, 125),
(1, 126),
(1, 127),
(1, 128),
(1, 129),
(1, 130),
(1, 131),
(1, 132),
(1, 133),
(1, 134),
(1, 135),
(1, 136),
(1, 137),
(1, 138),
(1, 139),
(1, 140),
(1, 141),
(1, 142),
(1, 143);

INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Gris Perla', '#FFFFFF', 'imagenes/gorras/Malla/Gris Perla.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Amarillo Mango', '#FFFFFF', 'imagenes/gorras/Malla/Amarillo Mango.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Cafe', '#FFFFFF', 'imagenes/gorras/Malla/Cafe.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Azul Rey', '#FFFFFF', 'imagenes/gorras/Malla/Azul Rey.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Gris Oxford', '#FFFFFF', 'imagenes/gorras/Malla/Gris Oxford.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Lila', '#FFFFFF', 'imagenes/gorras/Malla/Lila.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Menta', '#FFFFFF', 'imagenes/gorras/Malla/Menta.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Vino', '#FFFFFF', 'imagenes/gorras/Malla/Vino.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Verde Militar', '#FFFFFF', 'imagenes/gorras/Malla/Verde Militar.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Verde Botella', '#FFFFFF', 'imagenes/gorras/Malla/Verde Botella.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Morada', '#FFFFFF', 'imagenes/gorras/Malla/Morada.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Amarillo Canario', '#FFFFFF', 'imagenes/gorras/Malla/Amarillo Canario.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Amarillo Fosfo', '#FFFFFF', 'imagenes/gorras/Malla/Amarillo Fosfo.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Naranja Fosfo', '#FFFFFF', 'imagenes/gorras/Malla/Naranja Fosfo.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Rosa Fosfo', '#FFFFFF', 'imagenes/gorras/Malla/Rosa Fosfo.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Rosa Pastel', '#FFFFFF', 'imagenes/gorras/Malla/Rosa Pastel.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Verde Fosfo', '#FFFFFF', 'imagenes/gorras/Malla/Verde Fosfo.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Azul Pastel', '#FFFFFF', 'imagenes/gorras/Malla/Azul Pastel.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Blanco', '#FFFFFF', 'imagenes/gorras/Malla/Blanco.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Caqui', '#FFFFFF', 'imagenes/gorras/Malla/Caqui.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Fiusha', '#FFFFFF', 'imagenes/gorras/Malla/Fiusha.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Gorra Mamey', '#FFFFFF', 'imagenes/gorras/Malla/Mamey.png', 'Jaspe');

CREATE TABLE disenos_tazas (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE variantes_tazas (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_color INT NOT NULL,
    FOREIGN KEY (id_diseno) REFERENCES disenos_gorras(id_diseno),
    FOREIGN KEY (id_color) REFERENCES colores(id),
    UNIQUE (id_diseno, id_color)
);

INSERT INTO disenos_tazas (codigo, nombre, ruta_imagen)VALUES 
('TAZA00', 'Taza para sublimacion', 'imagenes/tazas/TAZA00.png'),
('TAZAES', 'Taza especial para sublimacion', 'imagenes/tazas/TAZAES.png');

INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Taza Blanca', '#FFFFFF', 'imagenes/tazas/colores/TAZABL.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Taza Amarilla', '#FFFFFF', 'imagenes/tazas/colores/TAZAAM.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Taza Azul Cielo', '#FFFFFF', 'imagenes/tazas/colores/TAZAAC.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Taza Azul Marino', '#FFFFFF', 'imagenes/tazas/colores/TAZAAZ.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Taza Naranja', '#FFFFFF', 'imagenes/tazas/colores/TAZANA.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Taza Negra', '#FFFFFF', 'imagenes/tazas/colores/TAZANE.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Taza Roja', '#FFFFFF', 'imagenes/tazas/colores/TAZARJ.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Taza Rosa', '#FFFFFF', 'imagenes/tazas/colores/TAZARS.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Taza Verde Limon', '#FFFFFF', 'imagenes/tazas/colores/TAZAVL.png', 'Jaspe');
INSERT INTO colores (nombre, hex, ruta_textura, tipo) VALUES ('Taza Magica Negra', '#FFFFFF', 'imagenes/tazas/colores/TAZAMG.png', 'Jaspe');



INSERT INTO variantes_bolsas (id_diseno, id_color) VALUES 
(1, 145),
(1, 146),
(1, 147),
(1, 148),
(1, 149),
(1, 150),
(1, 151),
(1, 152),
(1, 153);

CREATE TABLE disenos_offset (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO disenos_offset (codigo, nombre, ruta_imagen)VALUES 
('NOTSOC', 'Notas solo original tamaño carta', 'imagenes/offset/NOTSOC.png'),
('NOTSO2', 'Notas solo original tamaño 1/2 de carta', 'imagenes/offset/NOTSO2.png'),
('NOTSO4', 'Notas todo original tamaño 1/4 de carta', 'imagenes/offset/NOTSO4.png');

INSERT INTO disenos_offset_mem (codigo, nombre, ruta_imagen)VALUES 
('HOJMEC', 'Hoja membretada tamaño carta', 'imagenes/offset/HOJMEC.png'),
('HOJMEO', 'Hoja membretada tamaño oficio', 'imagenes/offset/HOJMEO.png');


----------------------------------------------------------------------------
----------------------------------------------------------------------------
----------------------------------------------------------------------------             

CREATE TABLE disenos_offset_not_cop_carta (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO disenos_offset_not_cop_carta (codigo, nombre, ruta_imagen)VALUES 
('NOTPAC', 'Notas papel autocopiante tamaño carta', 'imagenes/offset/NOTPAC.png'),
('NOTPAC2', 'Notas papel autocopiante tamaño 1/2 carta', 'imagenes/offset/NOTPAC2.png'),
('NOTPAC4', 'Notas papel autocopiante tamaño 1/4 carta', 'imagenes/offset/NOTPAC4.png');

----------------------------------------------------------------------------
CREATE TABLE disenos_offset_not_cop_oficio (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);



INSERT INTO disenos_offset_not_cop_oficio (codigo, nombre, ruta_imagen)VALUES 
('NOTPAO', 'Notas papel autocopiante tamaño oficio', 'imagenes/offset/NOTPAO.png'),
('NOTPAO2', 'Notas papel autocopiante tamaño oficio', 'imagenes/offset/NOTPAO2.png'),
('NOTPAO4', 'Notas papel autocopiante tamaño oficio', 'imagenes/offset/NOTPAO4.png');

----------------------------------------------------------------------------
CREATE TABLE disenos_offset_not_cop_carta3 (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
);

INSERT INTO disenos_offset_not_cop_carta3 (codigo, nombre, ruta_imagen)VALUES 
('NOTPAC3', 'Notas papel autocopiante tamaño 1/3 carta', 'imagenes/offset/NOTPAC3.png');


----------------------------------------------------------------------------
CREATE TABLE disenos_offset_not_cop_carta8 (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


INSERT INTO disenos_offset_not_cop_carta8 (codigo, nombre, ruta_imagen)VALUES 
('NOTPAC8', 'Notas papel autocopiante tamaño 1/8 carta', 'imagenes/offset/NOTPAC8.png');

----------------------------------------------------------------------------
CREATE TABLE variantes_offset (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    copias INT NOT NULL,
    FOREIGN KEY (id_diseno) REFERENCES disenos_offset(id_diseno),
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_notas(id_cantidad),
    UNIQUE (id_diseno, id_cantidad)
);

CREATE TABLE variantes_offset_mem (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    copias INT NOT NULL,
    FOREIGN KEY (id_diseno) REFERENCES disenos_offset(id_diseno),
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_notas(id_cantidad),
    UNIQUE (id_diseno, id_cantidad)
);

CREATE TABLE variantes_offset_not_cop_carta (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    copias INT NOT NULL,
    FOREIGN KEY (id_diseno) REFERENCES disenos_offset_not_cop_carta(id_diseno),
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_notas(id_cantidad),
    UNIQUE (id_diseno, id_cantidad)
);

CREATE TABLE variantes_offset_not_cop_oficio (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    copias INT NOT NULL,
    FOREIGN KEY (id_diseno) REFERENCES disenos_offset_not_cop_oficio(id_diseno),
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_notas(id_cantidad),
    UNIQUE (id_diseno, id_cantidad)
);

CREATE TABLE variantes_offset_not_cop_carta3 (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    copias INT NOT NULL,
    FOREIGN KEY (id_diseno) REFERENCES disenos_offset_not_cop_carta3(id_diseno),
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_notas(id_cantidad),
    UNIQUE (id_diseno, id_cantidad)
);

CREATE TABLE variantes_offset_not_cop_carta8 (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    copias INT NOT NULL,
    FOREIGN KEY (id_diseno) REFERENCES disenos_offset_not_cop_carta8(id_diseno),
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_notas(id_cantidad),
    UNIQUE (id_diseno, id_cantidad)
);
----------------------------------------------------------------------------

CREATE TABLE cantidades_notas (
    id_cantidad INT AUTO_INCREMENT PRIMARY KEY,
    cantidad INT NOT NULL DEFAULT 0,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
);

INSERT INTO variantes_offset (id_diseno, id_cantidad) VALUES 
(1, 2),
(1, 3),
(1, 4),
(2, 1),
(2, 2),
(2, 3),
(2, 4),
(3, 2),
(3, 3),
(3, 4);

INSERT INTO variantes_offset_mem (id_diseno, id_cantidad) VALUES 
(1, 2),
(2, 2);

INSERT INTO variantes_offset_not_cop_carta (id_diseno, id_cantidad) VALUES 
(1, 2, 1),
(1, 2, 2),
(1, 3, 1),
(1, 3, 2),
(1, 4, 1),
(1, 4, 2),
(2, 2, 1),
(2, 2, 2),
(2, 3, 1),
(2, 3, 2),
(2, 4, 1),
(2, 4, 2),
(3, 2, 1),
(3, 2, 2),
(3, 3, 1),
(3, 3, 2),
(3, 4, 1),
(3, 4, 2);

INSERT INTO variantes_offset_not_cop_oficio (id_diseno, id_cantidad) VALUES 
(1, 2, 1),
(1, 2, 2),
(1, 3, 1),
(1, 3, 2),
(1, 4, 1),
(1, 4, 2),
(2, 2, 1),
(2, 2, 2),
(2, 3, 1),
(2, 3, 2),
(2, 4, 1),
(2, 4, 2),
(3, 2, 1),
(3, 2, 2),
(3, 3, 1),
(3, 3, 2),
(3, 4, 1),
(3, 4, 2);

INSERT INTO variantes_offset_not_cop_carta3 (id_diseno, id_cantidad) VALUES 
(1, 2, 1),
(1, 2, 2),
(1, 3, 1),
(1, 3, 2);

INSERT INTO variantes_offset_not_cop_carta3 (id_diseno, id_cantidad) VALUES 
(1, 1, 1);

------------------------------------------------------------------------------
select * from disenos_offset;
1	NOTSOC	Notas solo original tamaño carta	imagenes/offset/NOTSOC.png	2025-11-03 17:04:09
2	NOTSO2	Notas solo original tamaño 1/2 de carta	imagenes/offset/NOTSO2.png	2025-11-03 17:04:09
3	NOTSO4	Notas todo original tamaño 1/4 de carta	imagenes/offset/NOTSO4.png	2025-11-03 17:04:09


select * from cantidades_notas;
1	2000	2025-11-04 14:03:58
2	1000	2025-11-04 14:03:58
3	500	2025-11-04 14:03:58
4	100	2025-11-04 14:03:58

select * from variantes_offset;
1	1	2
2	1	3
3	1	4
4	2	1
5	2	2
6	2	3
7	2	4
8	3	2
9	3	3
10	3	4








------------------------------------------------------------------------------
CREATE TABLE disenos_digital_adhesivos (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE disenos_digital_opalina (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE disenos_digital_couche (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE disenos_digital_stickers  (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE disenos_digital_tarjetas (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE disenos_digital_invitaciones (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

----------------------------------------------------------------------------
INSERT INTO disenos_digital_adhesivos (codigo, nombre, ruta_imagen)VALUES 
('IMPAPADT', 'Impresion papel adhesivo tamaño tabloide', 'imagenes/laser/IMPAPADT.png'),
('IMPAPADC', 'Impresion papel adhesivo tamaño carta', 'imagenes/laser/IMPAPADC.png');

INSERT INTO disenos_digital_opalina (codigo, nombre, ruta_imagen)VALUES 
('IMPAPOPT', 'Impresion papel opalina tamaño tabloide', 'imagenes/laser/IMPAPOPT.png'),
('IMPAPOPC', 'Impresion papel opalina tamaño carta', 'imagenes/laser/IMPAPOPC.png'),
('IMPAPOPC2', 'Impresion papel opalina tamaño 1/2 carta', 'imagenes/laser/IMPAPOPC2.png'),
('IMPAPOPC4', 'Impresion papel opalina tamaño 1/4 carta', 'imagenes/laser/IMPAPOPC4.png');

INSERT INTO disenos_digital_couche (codigo, nombre, ruta_imagen)VALUES 
('IMPAPCOT', 'Impresion papel couche tamaño tabloide', 'imagenes/laser/IMPAPCOT.png'),
('IMPAPCOC', 'Impresion papel couche tamaño carta', 'imagenes/laser/IMPAPCOC.png'),
('IMPAPCOC2', 'Impresion papel couche tamaño 1/2 carta', 'imagenes/laser/IMPAPCOC2.png'),
('IMPAPCOC4', 'Impresion papel couche tamaño 1/4 carta', 'imagenes/laser/IMPAPCOC4.png');

INSERT INTO disenos_digital_stickers (codigo, nombre, ruta_imagen)VALUES 
('IMSTIAHSC', 'Impresion stickers papel adhesivo tamaño tabloide sin corte', 'imagenes/laser/IMSTIAHSC.png'),
('IMSTIAHCC', 'Impresion stickers papel adhesivo tamaño tabloide con corte', 'imagenes/laser/IMSTIAHCC.png');

INSERT INTO disenos_digital_tarjetas (codigo, nombre, ruta_imagen)VALUES 
('IMTARAHSC', 'Impresion tarjetas papel adhesivo tamaño tabloide sin corte', 'imagenes/laser/IMTARAHSC.png'),
('IMTARAHCC', 'Impresion tarjetas papel adhesivo tamaño tabloide con corte', 'imagenes/laser/IMTARAHCC.png');

INSERT INTO disenos_digital_invitaciones (codigo, nombre, ruta_imagen)VALUES 
('IMINVITC2', 'Impresion invitaciones tamaño 1/2 carta', 'imagenes/laser/IMINVITC2.png'),
('IMINVITC3', 'Impresion invitaciones tamaño 1/3 carta', 'imagenes/laser/IMINVITC3.png'),
('IMINVITC4', 'Impresion invitaciones tamaño 1/4 carta', 'imagenes/laser/IMINVITC4.png');

----------------------------------------------------------------------------
CREATE TABLE cantidades_adhesivos (
    id_cantidad INT AUTO_INCREMENT PRIMARY KEY,
    cantidad INT NOT NULL DEFAULT 0,
    tamano DOUBLE NOT NULL DEFAULT 0,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cantidades_tarjetas (
    id_cantidad INT AUTO_INCREMENT PRIMARY KEY,
    cantidad INT NOT NULL DEFAULT 0,
    tamano_ancho DOUBLE NOT NULL DEFAULT 0,
    tamano_largo DOUBLE NOT NULL DEFAULT 0,
    nombre VARCHAR(100) NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE corte (
    id_corte INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE, -- Ej: "Sin corte", "Con corte", "Corte especial"
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cantidades_invitaciones (
    id_cantidad INT AUTO_INCREMENT PRIMARY KEY,
    cantidad INT NOT NULL DEFAULT 0,
    tamano VARCHAR(100) NOT NULL DEFAULT 0,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO cantidades_invitaciones (cantidad, tamano) VALUES
(2, "1/2 carta"),
(3, "1/3 carta"),
(4, "1/4 carta");


----------------------------------------------------------------------------
INSERT INTO cantidades_adhesivos (cantidad, tamano) VALUES --carta
(108, 2),
(48, 3),
(35, 3.5),
(24, 4),
(20, 4.5),
(15, 5),
(12, 5.5),
(12, 6),
(6, 6.5),
(6, 7);
INSERT INTO cantidades_adhesivos (cantidad, tamano)  --tabloide
VALUES
(294, 2),
(140, 3),
(96, 3.5),
(77, 4),
(60, 4.5),
(54, 5),
(40, 5.5),
(24, 6),
(18, 6.5),
(12, 7);

INSERT INTO cantidades_tarjetas (cantidad, tamano_ancho, tamano_largo, nombre)
VALUES
(12, 5.5, 5.5, "Tarjeta Cuadrada Pequeña"),
(16, 9, 5, "Tarjeta Rectangular Grande"),
(18, 8.5, 5.5, "Tarjeta Rectangular Mediana"),
(28, 5.5, 5.5, "Tarjeta Cuadrada Pequeña");

-- Datos    
INSERT INTO corte (nombre) VALUES
('Sin corte'),
('Con corte'),
('Corte especial');

----------------------------------------------------------------------------
CREATE TABLE variantes_digital_adhesivos (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    id_corte INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,    
    FOREIGN KEY (id_diseno) REFERENCES disenos_digital_adhesivos(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_adhesivos(id_cantidad) ON DELETE RESTRICT,
    FOREIGN KEY (id_corte) REFERENCES corte(id_corte) ON DELETE RESTRICT
);

CREATE TABLE variantes_digital_opalina (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    impresion VARCHAR(100) NOT NULL,
    papel VARCHAR(100) NOT NULL,
    medida VARCHAR(50) NOT NULL,
    area_de_impresion VARCHAR(50) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,    
    FOREIGN KEY (id_diseno) REFERENCES disenos_digital_opalina(id_diseno) ON DELETE CASCADE
);

CREATE TABLE variantes_digital_couche (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    impresion VARCHAR(100) NOT NULL,
    papel VARCHAR(100) NOT NULL,
    medida VARCHAR(50) NOT NULL,
    area_de_impresion VARCHAR(50) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,    
    FOREIGN KEY (id_diseno) REFERENCES disenos_digital_couche   (id_diseno) ON DELETE CASCADE
);



CREATE TABLE variantes_digital_stickers  (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    id_corte INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,    
    FOREIGN KEY (id_diseno) REFERENCES disenos_digital_adhesivos(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_adhesivos(id_cantidad) ON DELETE RESTRICT,
    FOREIGN KEY (id_corte) REFERENCES corte(id_corte) ON DELETE RESTRICT
);

CREATE TABLE variantes_digital_tarjetas (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    id_corte INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,    
    FOREIGN KEY (id_diseno) REFERENCES disenos_digital_adhesivos(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_adhesivos(id_cantidad) ON DELETE RESTRICT,
    FOREIGN KEY (id_corte) REFERENCES corte(id_corte) ON DELETE RESTRICT
);

CREATE TABLE variantes_digital_invitaciones (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    id_corte INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_diseno) REFERENCES disenos_digital_invitaciones(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_invitaciones(id_cantidad) ON DELETE RESTRICT,
    FOREIGN KEY (id_corte) REFERENCES corte(id_corte) ON DELETE RESTRICT
);

CREATE TABLE variantes_digital_tarjetas{
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    id_corte INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,    
    FOREIGN KEY (id_diseno) REFERENCES disenos_digital_tarjetas(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_tarjetas(id_cantidad) ON DELETE RESTRICT,
    FOREIGN KEY (id_corte) REFERENCES corte(id_corte) ON DELETE RESTRICT
};


----------------------------------------------------------------------------
INSERT INTO variantes_digital_adhesivos (id_diseno, id_cantidad, id_corte) VALUES
(1, 1, 1),
(1, 2, 1),
(1, 3, 1),  
(1, 4, 1),
(1, 5, 1),
(1, 6, 1),
(1, 7, 1),
(1, 8, 1),
(1, 9, 1),
(1, 10, 1),
(1, 1, 2),
(1, 2, 2),
(1, 3, 2),
(1, 4, 2),
(1, 5, 2),
(1, 6, 2),
(1, 7, 2),
(1, 8, 2),
(1, 9, 2),
(1, 10, 2),
(1, 1, 3),
(1, 2, 3),
(1, 3, 3),
(1, 4, 3),
(1, 5, 3),
(1, 6, 3),
(1, 7, 3),
(1, 8, 3),
(1, 9, 3),
(1, 10, 3);

INSERT INTO variantes_digital_adhesivos (id_diseno, id_cantidad, id_corte) VALUES
(2, 11, 1),
(2, 12, 1),
(2, 13, 1),
(2, 14, 1),
(2, 15, 1),
(2, 16, 1),
(2, 17, 1),
(2, 18, 1),
(2, 19, 1),
(2, 20, 1),
(2, 11, 2),
(2, 12, 2),
(2, 13, 2),
(2, 14, 2),
(2, 15, 2),
(2, 16, 2),
(2, 17, 2),
(2, 18, 2),
(2, 19, 2),
(2, 20, 2),
(2, 11, 3),
(2, 12, 3),
(2, 13, 3),
(2, 14, 3),
(2, 15, 3),
(2, 16, 3),
(2, 17, 3),
(2, 18, 3),
(2, 19, 3),
(2, 20, 3); 

INSERT INTO variantes_digital_opalina (id_diseno, impresion, papel, medida, area_de_impresion) VALUES 
(1, 'Impresión Digital a color', 'Papel Opalina.', '28x43 cms', '24x40 cms'),
(2, 'Impresión Digital a color', 'Papel Opalina.', '28x43 cms', '20x26 cms'),
(3, 'Impresión Digital a color', 'Papel Opalina.', '28x43 cms', '19x12 cms'),
(4, 'Impresión Digital a color', 'Papel Opalina.', '28x43 cms', '9x12 cms');
INSERT INTO variantes_digital_couche (id_diseno, impresion, papel, medida, area_de_impresion) VALUES 
(1, 'Impresión Digital a color', 'Papel Couche.', '28x43 cms', '24x40 cms'),
(2, 'Impresión Digital a color', 'Papel Couche.', '28x43 cms', '20x26 cms'),
(3, 'Impresión Digital a color', 'Papel Couche.', '28x43 cms', '19x12 cms'),
(4, 'Impresión Digital a color', 'Papel Couche.', '28x43 cms', '9x12 cms');

INSERT INTO variantes_digital_stickers (id_diseno, id_cantidad, id_corte) VALUES
(2, 1, 1),
(2, 2, 1),
(2, 3, 1),  
(2, 4, 1),
(2, 5, 1),
(2, 6, 1),
(2, 7, 1),
(2, 8, 1),
(2, 9, 1),
(2, 10, 1),
(2, 1, 2),
(2, 2, 2),
(2, 3, 2),  
(2, 4, 2),
(2, 5, 2),
(2, 6, 2),
(2, 7, 2),
(2, 8, 2),
(2, 9, 2),
(2, 10, 2),
(2, 1, 3),
(2, 2, 3),
(2, 3, 3),
(2, 4, 3),
(2, 5, 3),
(2, 6, 3),
(2, 7, 3),
(2, 8, 3),
(2, 9, 3),
(2, 10, 3);
INSERT INTO variantes_digital_stickers (id_diseno, id_cantidad, id_corte) VALUES
(1, 11, 1),
(1, 12, 1),
(1, 13, 1),
(1, 14, 1),
(1, 15, 1),
(1, 16, 1),
(1, 17, 1),
(1, 18, 1),
(1, 19, 1),
(1, 20, 1),
(1, 11, 2),
(1, 12, 2),
(1, 13, 2),
(1, 14, 2),
(1, 15, 2),
(1, 16, 2),
(1, 17, 2),
(1, 18, 2),
(1, 19, 2),
(1, 20, 2),
(1, 11, 3),
(1, 12, 3),
(1, 13, 3),
(1, 14, 3),
(1, 15, 3),
(1, 16, 3),
(1, 17, 3),
(1, 18, 3),
(1, 19, 3),
(1, 20, 3);


INSERT INTO variantes_digital_invitaciones (id_diseno, id_cantidad, id_corte) VALUES
(1, 1, 1),
(1, 2, 1),
(1, 3, 1),  
(2, 1, 1),
(2, 2, 1),
(2, 3, 1),  
(3, 1, 1),
(3, 2, 1),
(3, 3, 1),
(1, 1, 2),
(1, 2, 2),
(1, 3, 2),  
(2, 1, 2),
(2, 2, 2),
(2, 3, 2),  
(3, 1, 2),
(3, 2, 2),
(3, 3, 2);


INSERT INTO variantes_digital_tarjetas(id_diseno, id_cantidad, id_corte) VALUES
(2, 1, 1),
(2, 1, 2),
(2, 1, 3),

(1, 2, 1),
(1, 2, 2),
(1, 2, 3),
(1, 3, 1),
(1, 3, 2),
(1, 3, 3),
(1, 4, 1),
(1, 4, 2),
(1, 4, 3);

----------------------------------------------------------------------------
CREATE TABLE disenos_plotter_lonas (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE disenos_plotter_adhesivo (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE disenos_plotter_microperforado (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE disenos_plotter_estireno (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE disenos_plotter_coroplast (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
----------------------------------------------------------------------------
INSERT INTO disenos_plotter_lonas (codigo, nombre, ruta_imagen)VALUES 
('IMLONPLOT', 'Impresion Lona Publicitaria Con Diseño', 'imagenes/plotter/IMLONPLOT.png'),
('IMLONPLOTS', 'Impresion Lona Publicitaria Sin Diseño', 'imagenes/plotter/IMLONPLOTS.png');

INSERT INTO disenos_plotter_adhesivo (codigo, nombre, ruta_imagen)VALUES 
('IMADHPLOT', 'Impresion Adhesivo Con Diseño', 'imagenes/plotter/IMADHPLOT.png'),
('IMADHPLOTS', 'Impresion Adhesivo Sin Diseño', 'imagenes/plotter/IMADHPLOTS.png');

INSERT INTO disenos_plotter_microperforado (codigo, nombre, ruta_imagen)VALUES 
('IMMICPLOT', 'Impresion Microperforado Con Diseño', 'imagenes/plotter/IMMICPLOT.png'),
('IMMICPLOTS', 'Impresion Microperforado Sin Diseño', 'imagenes/plotter/IMMICPLOTS.png');

INSERT INTO disenos_plotter_estireno (codigo, nombre, ruta_imagen)VALUES 
('IMESTPLOT', 'Impresion Estireno Con Diseño', 'imagenes/plotter/IMESTPLOT.png'),
('IMESTPLOTS', 'Impresion Estireno Sin Diseño', 'imagenes/plotter/IMESTPLOTS.png');

INSERT INTO disenos_plotter_coroplast (codigo, nombre, ruta_imagen)VALUES 
('IMCORPLOT', 'Impresion Coroplast Con Diseño', 'imagenes/plotter/IMCORPLOT.png'),
('IMCORPLOTS', 'Impresion Coroplast Sin Diseño', 'imagenes/plotter/IMCORPLOTS.png');
----------------------------------------------------------------------------
CREATE TABLE ojillos_lonas (
    id_ojillo INT AUTO_INCREMENT PRIMARY KEY,
    cantidad INT NOT NULL COMMENT 'Cantidad de ojillos o frecuencia',
    descripcion TEXT COMMENT 'Descripción del ojillo',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO ojillos_lonas (cantidad, descripcion) VALUES
(0, 'Sin ojillos'),
(4, 'Ojillos en las esquinas - Cantidad estándar'),
(6, 'Ojillos en las esquinas extras a lo largo - Cantidad media'),
(6, 'Ojillos en las esquinas extras a lo ancho - Cantidad media'),
(12, 'Ojillos en las esquinas extras a lo ancho y largo');

CREATE TABLE tamanos_maximos_plotter (
    id_tamano_maximo INT AUTO_INCREMENT PRIMARY KEY,
    tamano_maximo_ancho DECIMAL(8,2) NOT NULL COMMENT 'Ancho máximo en metros',
    tamano_maximo_largo DECIMAL(8,2) NOT NULL COMMENT 'Largo máximo en metros',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
);

INSERT INTO tamanos_maximos_plotter (tamano_maximo_ancho, tamano_maximo_largo) VALUES
(5.5, 50.00),   -- Lona máxima
(1.37, 50.00),   -- Adhesivo máximo
(1.37, 50.00),   -- Microperforado máximo
(1.22, 2.44),    -- Estireno máximo
(1.22, 2.44);    -- Coroplast máximo
----------------------------------------------------------------------------
CREATE TABLE variantes_plotter_lonas (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_ojillo INT NOT NULL DEFAULT 1 COMMENT 'Referencia a ojillos_lonas, default: Sin ojillos',
    id_tamano_maximo INT NOT NULL COMMENT 'Referencia a tamanos_maximos_plotter',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_diseno) REFERENCES disenos_plotter_lonas(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_ojillo) REFERENCES ojillos_lonas(id_ojillo) ON DELETE RESTRICT,
    FOREIGN KEY (id_tamano_maximo) REFERENCES tamanos_maximos_plotter(id_tamano_maximo) ON DELETE RESTRICT
);

CREATE TABLE variantes_plotter_adhesivo (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_tamano_maximo INT NOT NULL COMMENT 'Referencia a tamanos_maximos_plotter',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_diseno) REFERENCES disenos_plotter_adhesivo(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_tamano_maximo) REFERENCES tamanos_maximos_plotter(id_tamano_maximo) ON DELETE RESTRICT
);

CREATE TABLE variantes_plotter_microperforado (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_tamano_maximo INT NOT NULL COMMENT 'Referencia a tamanos_maximos_plotter',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_diseno) REFERENCES disenos_plotter_microperforado(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_tamano_maximo) REFERENCES tamanos_maximos_plotter(id_tamano_maximo) ON DELETE RESTRICT
);

CREATE TABLE variantes_plotter_estireno (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_tamano_maximo INT NOT NULL COMMENT 'Referencia a tamanos_maximos_plotter',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_diseno) REFERENCES disenos_plotter_estireno(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_tamano_maximo) REFERENCES tamanos_maximos_plotter(id_tamano_maximo) ON DELETE RESTRICT
);

CREATE TABLE variantes_plotter_coroplast (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_tamano_maximo INT NOT NULL COMMENT 'Referencia a tamanos_maximos_plotter',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_diseno) REFERENCES disenos_plotter_coroplast(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_tamano_maximo) REFERENCES tamanos_maximos_plotter(id_tamano_maximo) ON DELETE RESTRICT
);
----------------------------------------------------------------------------
INSERT INTO variantes_plotter_lonas (id_diseno, id_ojillo, id_tamano_maximo) VALUES
(1, 1, 1),
(1, 2, 1),
(1, 3, 1),
(1, 4, 1),
(1, 5, 1),
(2, 1, 1),
(2, 2, 1),
(2, 3, 1),
(2, 4, 1),
(2, 5, 1);

INSERT INTO variantes_plotter_adhesivo (id_diseno, id_tamano_maximo) VALUES
(1, 2),
(2, 2);

INSERT INTO variantes_plotter_microperforado (id_diseno, id_tamano_maximo) VALUES
(1, 3),
(2, 3);

INSERT INTO variantes_plotter_estireno (id_diseno, id_tamano_maximo) VALUES
(1, 4),
(2, 4);

INSERT INTO variantes_plotter_coroplast (id_diseno, id_tamano_maximo) VALUES
(1, 5),
(2, 5);
----------------------------------------------------------------------------
CREATE TABLE disenos_sellos_madera (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE disenos_sellos_automaticos (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE disenos_sellos_tinta (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE disenos_sellos_cojin (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
----------------------------------------------------------------------------
INSERT INTO disenos_sellos_madera (codigo, nombre, ruta_imagen)VALUES 
('SELLMADS', 'Sello de Madera', 'imagenes/sellos/SELLMADS.png'),
('SELLMADC', 'Sello de Madera completo', 'imagenes/sellos/SELLMADC.png');

INSERT INTO disenos_sellos_automaticos (codigo, nombre, ruta_imagen)VALUES 
('SELLAUTN', 'Sello Automatico Normal', 'imagenes/sellos/SELLAUTN.png'),
('SELLAUTF', 'Sello Automatico Con Fechador', 'imagenes/sellos/SELLAUTF.png');

INSERT INTO disenos_sellos_tinta (codigo, nombre, ruta_imagen)VALUES 
('TINSELLCN', 'Tinta Para Sello de Madera Color Negro', 'imagenes/sellos/TINSELLCN.png'),
('TINSELLCR', 'Tinta Para Sello de Madera Color Rojo', 'imagenes/sellos/TINSELLCR.png'),
('TINSELLCA', 'Tinta Para Sello de Madera Color Azul', 'imagenes/sellos/TINSELLCA.png');

INSERT INTO disenos_sellos_cojin (codigo, nombre, ruta_imagen)VALUES 
('COJSELLMC', 'Cojin Para Sello de Madera Chico', 'imagenes/sellos/COJSELLMC.png'),
('COJSELLMG', 'Cojin Para Sello de Madera Grande', 'imagenes/sellos/COJSELLMG.png');
----------------------------------------------------------------------------
CREATE TABLE tamano_sellos (
    id_tamano INT AUTO_INCREMENT PRIMARY KEY,
    nombre_tamano VARCHAR(100) NOT NULL,
    ancho_cm DECIMAL(5,2) NOT NULL,
    alto_cm DECIMAL(5,2) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE modelo_sellos (
    id_modelo INT AUTO_INCREMENT PRIMARY KEY,
    nombre_modelo VARCHAR(150) NOT NULL,
    id_tamano INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_tamano) REFERENCES tamano_sellos(id_tamano) ON DELETE RESTRICT
);

CREATE TABLE colores_tinta_sellos (
    id_color INT AUTO_INCREMENT PRIMARY KEY,
    nombre_color VARCHAR(50) NOT NULL
);

INSERT INTO colores_tinta_sellos (nombre_color)
VALUES
('Negro'),
('Rojo'),
('Azul');


INSERT INTO tamano_sellos (nombre_tamano, ancho_cm, alto_cm)
VALUES
-- MADERA
('Pequeño', 3.0, 5.0),
('Pequeño', 4.0, 4.5),

('Mediano', 4.0, 6.0),
('Mediano', 4.0, 7.5),
('Mediano', 5.0, 7.5),

('Grande', 10.0, 11.0),
('Grande', 8.0, 15.0),

-- NORMAL
('Pequeño', 1.4, 3.8),
('Pequeño', 1.8, 4.7),
('Pequeño', 2.2, 5.8),

('Mediano', 3.0, 5.0),
('Mediano', 3.0, 6.5),
('Mediano', 3.8, 7.5),

('Grande', 4.0, 5.0),
('Grande', 4.2, 4.2),
('Grande', 4.0, 6.4),

-- AUTOMATICO
('Pequeño', 3.0, 5.0),
('Pequeño', 3.0, 6.5),

('Mediano', 3.8, 7.5),
('Mediano', 4.2, 4.2),

('Grande', 4.0, 5.0),
('Grande', 4.0, 6.4);

INSERT INTO tamano_sellos (nombre_tamano, ancho_cm, alto_cm)
VALUES
('Chico', 10.5, 6.5),
('Grande', 15.5, 9.5);

INSERT INTO modelo_sellos (nombre_modelo, id_tamano)
VALUES
-- NORMAL
('S-842', 8),
('S-843', 9),
('S-844', 10),
('S-827', 11),
('S-834', 12),
('S-830', 13),
('S-837', 14),
('S-542', 15),
('S-829', 16),

-- FECHADOR
('S-827D', 17),
('S-834D', 18),
('S-830D', 19),
('S-842D', 20),
('S-837D', 21),
('S-829D', 22);


----------------------------------------------------------------------------

CREATE TABLE variantes_sellos_madera (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_tamano INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_sellos_madera(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_tamano) REFERENCES tamano_sellos(id_tamano) ON DELETE RESTRICT
);    



CREATE TABLE variantes_sellos_automaticos (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_modelo INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_sellos_automaticos(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_modelo) REFERENCES modelo_sellos(id_modelo) ON DELETE RESTRICT
);


CREATE TABLE variantes_sellos_tinta (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_color INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_sellos_tinta(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_color) REFERENCES colores_tinta_sellos(id_color) ON DELETE RESTRICT
);


CREATE TABLE variantes_sellos_cojin (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_tamano INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_sellos_cojin(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_tamano) REFERENCES tamano_sellos(id_tamano) ON DELETE RESTRICT
);
----------------------------------------------------------------------------
INSERT INTO variantes_sellos_madera (id_diseno, id_tamano)
VALUES
(1, 1),
(1, 2),
(1, 3),
(1, 4),
(1, 5),
(1, 6),
(1, 7),
(2, 1),
(2, 2),
(2, 3),
(2, 4),
(2, 5),
(2, 6),
(2, 7); 

INSERT INTO variantes_sellos_automaticos (id_diseno, id_modelo)
VALUES
(1, 8),
(1, 9),
(1, 10),
(1, 11),
(1, 12),
(1, 13),
(1, 14),
(1, 15),
(1, 16),
(2, 17),
(2, 18),
(2, 19),
(2, 20),
(2, 21),
(2, 22);

INSERT INTO variantes_sellos_tinta (id_diseno, id_color)
VALUES
(1, 1),  -- Negro
(2, 2),  -- Rojo
(3, 3);  -- Azul


INSERT INTO variantes_sellos_cojin (id_diseno, id_tamano)
VALUES
(1, 23),  -- diseño 1, cojín grande 4×5
(2, 24);  -- diseño 3, cojín 4×5 (automáticos)

----------------------------------------------------------------------------

CREATE TABLE disenos_corte_vinil_normal (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE disenos_corte_vinil_metalico (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE disenos_corte_vinil_carbono (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE disenos_corte_vinil_textil (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


----------------------------------------------------------------------------
INSERT INTO disenos_corte_vinil_normal (codigo, nombre, ruta_imagen) VALUES
('VINILNOR', 'Vinil Normal', 'imagenes/corte_vinil/VINILNOR.png'),
('VINILNORC', 'Vinil Normal y Corte', 'imagenes/corte_vinil/VINILNORC.png');

INSERT INTO disenos_corte_vinil_metalico (codigo, nombre, ruta_imagen) VALUES
('VINILMET', 'Vinil Metalico', 'imagenes/corte_vinil/VINILMET.png'),
('VINILMETC', 'Vinil Metalico y Corte', 'imagenes/corte_vinil/VINILMETC.png');

INSERT INTO disenos_corte_vinil_carbono (codigo, nombre, ruta_imagen) VALUES
('VINILCAR', 'Vinil Carbono', 'imagenes/corte_vinil/VINILCAR.png'),
('VINILCARC', 'Vinil Carbono y Corte', 'imagenes/corte_vinil/VINILCARC.png');

INSERT INTO disenos_corte_vinil_textil (codigo, nombre, ruta_imagen) VALUES
('VINILTEX', 'Vinil Textil', 'imagenes/corte_vinil/VINILTEX.png'),
('VINILTEXC', 'Vinil Textil y Corte', 'imagenes/corte_vinil/VINILTEXC.png');
----------------------------------------------------------------------------
-- 2. Tabla de tamaños de vinil 
CREATE TABLE tamano_vinil (
    id_tamano INT AUTO_INCREMENT PRIMARY KEY,
    ancho_cm DECIMAL(5,2) NOT NULL,
    alto_cm DECIMAL(5,2) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tabla de variantes de vinil normal
CREATE TABLE variantes_vinil_normal (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_color INT NOT NULL,
    id_tamano INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_corte_vinil_normal(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_color) REFERENCES colores_vinil(id_color_vinil) ON DELETE RESTRICT,
    FOREIGN KEY (id_tamano) REFERENCES tamano_vinil(id_tamano) ON DELETE RESTRICT
);
-- 4. Tablas para vinil metálico
CREATE TABLE variantes_vinil_metalico (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_color INT NOT NULL,
    id_tamano INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_corte_vinil_metalico(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_color) REFERENCES colores_vinil(id_color_vinil) ON DELETE RESTRICT,
    FOREIGN KEY (id_tamano) REFERENCES tamano_vinil(id_tamano) ON DELETE RESTRICT
);

-- 5. Tablas para vinil carbono
CREATE TABLE variantes_vinil_carbono (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_color INT NOT NULL,
    id_tamano INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_corte_vinil_carbono(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_color) REFERENCES colores_vinil(id_color_vinil) ON DELETE RESTRICT,
    FOREIGN KEY (id_tamano) REFERENCES tamano_vinil(id_tamano) ON DELETE RESTRICT
);


-- 6. Tablas para vinil textil
CREATE TABLE variantes_vinil_textil (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_color INT NOT NULL,
    id_tamano INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_corte_vinil_textil(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_color) REFERENCES colores_vinil(id_color_vinil) ON DELETE RESTRICT,
    FOREIGN KEY (id_tamano) REFERENCES tamano_vinil(id_tamano) ON DELETE RESTRICT
);

INSERT INTO variantes_vinil_normal (id_diseno, id_color, id_tamano, corte) VALUES
(1, 1, 2, 1),
(1, 2, 2, 1),
(1, 3, 2, 1),
(1, 4, 2, 1),
(1, 5, 2, 1),
(1, 6, 2, 1),
(1, 7, 2, 1),
(1, 8, 2, 1),
(1, 9, 2, 1),
(1, 10, 2, 1),
(1, 11, 2, 1),
(1, 12, 2, 1),
(1, 13, 2, 1),
(1, 14, 2, 1),
(1, 15, 2, 1),
(1, 16, 2, 1),
(1, 17, 2, 1),
(1, 18, 2, 1),
(1, 19, 2, 1),
(1, 20, 2, 1),
(1, 21, 2, 1),
(1, 22, 2, 1),
(2, 1, 2, 2),
(2, 2, 2, 2),
(2, 3, 2, 2),
(2, 4, 2, 2),
(2, 5, 2, 2),
(2, 6, 2, 2),
(2, 7, 2, 2),
(2, 8, 2, 2),
(2, 9, 2, 2),
(2, 10, 2, 2),
(2, 11, 2, 2),
(2, 12, 2, 2),
(2, 13, 2, 2),
(2, 14, 2, 2),
(2, 15, 2, 2),
(2, 16, 2, 2),
(2, 17, 2, 2),
(2, 18, 2, 2),
(2, 19, 2, 2),
(2, 20, 2, 2),
(2, 21, 2, 2),
(2, 22, 2, 2);

INSERT INTO variantes_vinil_metalico (id_diseno, id_color, id_tamano, corte) VALUES
(1, 23, 2, 1),
(1, 24, 2, 1),
(1, 25, 2, 1),
(1, 26, 2, 1),
(1, 27, 2, 1),
(2, 23, 2, 2),
(2, 24, 2, 2),
(2, 25, 2, 2),
(2, 26, 2, 2),
(2, 27, 2, 2);
INSERT INTO variantes_vinil_carbono (id_diseno, id_color, id_tamano) VALUES
(1, 28, 2, 1),
(1, 29, 2, 1),
(2, 28, 2, 2),
(2, 29, 2, 2);

INSERT INTO variantes_vinil_textil (id_diseno, id_color, id_tamano) VALUES
(1, 30, 2, 1),
(1, 31, 2, 1),
(1, 32, 2, 1),
(1, 33, 2, 1),
(1, 34, 2, 1),
(1, 35, 2, 1),
(1, 36, 2, 1),
(1, 37, 2, 1),
(1, 38, 2, 1),
(1, 39, 2, 1),
(1, 40, 2, 1),
(1, 41, 2, 1),
(1, 42, 2, 1),
(1, 43, 2, 1),
(1, 44, 2, 1),
(1, 45, 2, 1),
(1, 46, 2, 1),
(1, 47, 2, 1),
(1, 48, 2, 1),
(1, 49, 2, 1),
(1, 50, 2, 1),
(1, 51, 2, 1),
(2, 30, 2, 2),
(2, 31, 2, 2),
(2, 32, 2, 2),
(2, 33, 2, 2),
(2, 34, 2, 2),
(2, 35, 2, 2),
(2, 36, 2, 2),
(2, 37, 2, 2),
(2, 38, 2, 2),
(2, 39, 2, 2),
(2, 40, 2, 2),
(2, 41, 2, 2),
(2, 42, 2, 2),
(2, 43, 2, 2),
(2, 44, 2, 2),
(2, 45, 2, 2),
(2, 46, 2, 2),
(2, 47, 2, 2),
(2, 48, 2, 2),
(2, 49, 2, 2),
(2, 50, 2, 2),
(2, 51, 2, 2);

----------------------------------------------------------------------------
-- Insertar tamaños estándar
INSERT INTO tamano_vinil (ancho_cm, alto_cm) VALUES
(1000, 50),
(1000, 60);

-- Insertar colores para vinil normal
INSERT INTO colores_vinil (nombre_color, codigo_hex, tipo_vinil) VALUES
-- Tus colores originales
('Blanco', '#FFFFFF', 'normal'),
('Azul', '#0000FF', 'normal'),
('Azul Marino', '#000080', 'normal'),
('Morado', '#800080', 'normal'),
('Negro', '#000000', 'normal'),
('Rojo', '#FF0000', 'normal'),
('Gris', '#808080', 'normal'),
('Rosa', '#FF69B4', 'normal'),
('Amarillo', '#FFD700', 'normal'),
('Cafe', '#A0522D', 'normal'),
('Vino', '#852530', 'normal'),
('Naranja', '#FF8C00', 'normal'),
('Verde', '#228B22', 'normal'),
('Gris Oscuro', '#696969', 'normal'),
('Azul Rey', '#002366', 'normal'),
('Azul Cielo', '#87CEEB', 'normal'),
('Verde Bandera', '#006847', 'normal'),
('Verde Menta', '#98FF98', 'normal'),
('Verde Hoja', '#355E3B', 'normal'),
('Rosa Mexicano', '#E4007C', 'normal'),
('Verde Limón / Neón', '#CCFF00', 'normal'),
('Beige', '#F5F5DC', 'normal');





-- Insertar colores para vinil metálico
INSERT INTO colores_vinil (nombre_color, ruta_textura, tipo_vinil) VALUES
('Dorado', 'imagenes/colores vinil/Vinil dorado metalico', 'metalico'),
('Platiado', 'imagenes/colores vinil/Vinil platiado metalico', 'metalico'),
('Tornasol', 'imagenes/colores vinil/Vinil tornasol metalico', 'metalico'),
('Verde Metalico', 'imagenes/colores vinil/Vinil verde metalico', 'metalico'),
('Rojo Metalico', 'imagenes/colores vinil/Vinil rojo metalico', 'metalico');

-- Insertar colores para vinil carbono
INSERT INTO colores_vinil (nombre_color, ruta_textura, tipo_vinil) VALUES
('Carbono Negro', 'imagenes/colores vinil/Vinil carbono negro', 'carbono'),
('Carbono Azul', 'imagenes/colores vinil/Vinil carbono azul', 'carbono');

-- Insertar colores para vinil con brillos 
INSERT INTO colores_vinil (nombre_color, ruta_textura, tipo_vinil) VALUES
('Vinil textil dorado glitter', 'imagenes/colores vinil/Vinil textil dorado glitter', 'textil'),
('Vinil textil platiado glitter', 'imagenes/colores vinil/Vinil textil platiado glitter', 'textil'),
('Vinil textil morado glitter', 'imagenes/colores vinil/Vinil textil morado glitter', 'textil'),
('Vinil textil verde glitter', 'imagenes/colores vinil/Vinil textil verde glitter', 'textil'),
('Vinil textil azul glitter', 'imagenes/colores vinil/Vinil textil azul glitter', 'textil'),
('Vinil textil negro glitter', 'imagenes/colores vinil/Vinil textil negro glitter', 'textil'),
('Vinil textil aqua glitter', 'imagenes/colores vinil/Vinil textil aqua glitter', 'textil');

-- Insertar colores para vinil con brillos 
INSERT INTO colores_vinil (nombre_color, ruta_textura, tipo_vinil) VALUES
('Vinil textil naranja', 'imagenes/colores vinil/Vinil textil naranja', 'textil'), --
('Vinil textil rosa', 'imagenes/colores vinil/Vinil textil rosa', 'textil'), --
('Vinil textil amarillo', 'imagenes/colores vinil/Vinil textil amarillo', 'textil'), --
('Vinil textil blanco', 'imagenes/colores vinil/Vinil textil blanco', 'textil'), --
('Vinil textil morado', 'imagenes/colores vinil/Vinil textil morado', 'textil'), --
('Vinil textil negro', 'imagenes/colores vinil/Vinil textil negro', 'textil'), --
('Vinil textil rojo', 'imagenes/colores vinil/Vinil textil rojo', 'textil'), --
('Vinil textil verde', 'imagenes/colores vinil/Vinil textil verde', 'textil'), --
('Vinil textil azul', 'imagenes/colores vinil/Vinil textil azul', 'textil'), --
('Vinil textil rosa claro', 'imagenes/colores vinil/Vinil textil rosa claro', 'textil'), --
('Vinil textil dorado', 'imagenes/colores vinil/Vinil textil dorado mate', 'textil'), --
('Vinil textil dorado', 'imagenes/colores vinil/Vinil textil dorado metalico', 'textil'), --
('Vinil textil Platiado', 'imagenes/colores vinil/Vinil textil Platiado', 'textil'), --
('Vinil textil verde claro', 'imagenes/colores vinil/Vinil textil verde claro', 'textil'), --  
('Vinil textil amarillo fluorescente', 'imagenes/colores vinil/Vinil textil amarillo fluorescente', 'textil'); --

----------------------------------------------------------------------------
----------------------------------------------------------------------------
CREATE TABLE disenos_boletos_chicos (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE disenos_boletos_grandes (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE disenos_boletos_couche (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
----------------------------------------------------------------------------
INSERT INTO disenos_boletos_chicos (codigo, nombre, ruta_imagen) VALUES
('BOLETOSCH', 'Boletos chicos para rifa en tombola', 'imagenes/boletos/BOLETOSCH.png'),
('BOLETOSCHL', 'Boletos chicos para rifa loteria', 'imagenes/boletos/BOLETOSCH.png');

INSERT INTO disenos_boletos_grandes (codigo, nombre, ruta_imagen) VALUES
('BOLETOSGR', 'Boletos grandes para rifa en tombola', 'imagenes/boletos/BOLETOSGR.png'),
('BOLETOSGRL', 'Boletos grandes para rifa loteria', 'imagenes/boletos/BOLETOSGR.png');

INSERT INTO disenos_boletos_couche (codigo, nombre, ruta_imagen) VALUES
('BOLETOSCO', 'Boletos en couche para rifa en tombola', 'imagenes/boletos/BOLETOSCO.png'),
('BOLETOSCOL', 'Boletos en couche para rifa loteria', 'imagenes/boletos/BOLETOSCO.png');
----------------------------------------------------------------------------
CREATE TABLE cantidades_boletos (
    id_cantidad INT AUTO_INCREMENT PRIMARY KEY,
    cantidad INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE loteria (
    id_loteria INT AUTO_INCREMENT PRIMARY KEY,
    numeros INT NOT NULL COMMENT 'Cantidad de números por boleto',
    cifras INT NOT NULL COMMENT 'Cantidad de cifras por número',
    numero_extra INT DEFAULT 0 COMMENT 'Cantidad de números extra (opcional)',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
----------------------------------------------------------------------------

INSERT INTO cantidades_boletos (cantidad) VALUES
(100),--1
(200),--2      --loteria 8
(250),--3
(300),--4
(333),--5      --loteria 7
(500),--6      --loteria 6
(800),--7
(1000),--8     --loteria 5
(1500),--9
(2000),--10     --loteria 4
(2500),--11     --loteria 3
(3333),--12     --loteria 2
(5000);--13     --loteria 1

INSERT INTO loteria (numeros, cifras, numero_extra) VALUES
(2, 4),     --1
(3, 4, 1),  --2
(4, 4),     --3
(5, 4),     --4
(1, 3),     --5
(2, 3),     --6
(3, 3, 1),  --7
(5, 3);     --8



CREATE TABLE variantes_boletos_chicos (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    id_loteria INT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_boletos_chicos(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_boletos(id_cantidad) ON DELETE RESTRICT,
    FOREIGN KEY (id_loteria) REFERENCES loteria(id_loteria) ON DELETE RESTRICT
);
CREATE TABLE variantes_boletos_grandes (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    id_loteria INT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_boletos_grandes(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_boletos(id_cantidad) ON DELETE RESTRICT,
    FOREIGN KEY (id_loteria) REFERENCES loteria(id_loteria) ON DELETE RESTRICT
);
CREATE TABLE variantes_boletos_couche (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    id_loteria INT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_boletos_couche(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_boletos(id_cantidad) ON DELETE RESTRICT,
    FOREIGN KEY (id_loteria) REFERENCES loteria(id_loteria) ON DELETE RESTRICT
);

INSERT INTO variantes_boletos_chicos (id_diseno, id_cantidad, id_loteria) VALUES

(2, 2, 8),
(2, 5, 7),
(2, 6, 6),
(2, 8, 5),
(2, 10, 4),
(2, 11, 3),
(2, 12, 2),
(2, 13, 1),
(1, 1, NULL),
(1, 2, NULL),
(1, 3, NULL),
(1, 4, NULL),
(1, 5, NULL),
(1, 6, NULL),
(1, 7, NULL),
(1, 8, NULL),
(1, 9, NULL),
(1, 10, NULL),
(1, 11, NULL),
(1, 12, NULL),
(1, 13, NULL);

INSERT INTO variantes_boletos_grandes (id_diseno, id_cantidad, id_loteria) VALUES
(2, 2, 8),
(2, 5, 7),
(2, 6, 6),
(2, 8, 5),
(2, 10, 4),
(2, 11, 3),
(2, 12, 2),
(2, 13, 1),
(1, 1, NULL),
(1, 2, NULL),
(1, 3, NULL),
(1, 4, NULL),
(1, 5, NULL),
(1, 6, NULL),
(1, 7, NULL),
(1, 8, NULL),
(1, 9, NULL),
(1, 10, NULL),
(1, 11, NULL),
(1, 12, NULL),
(1, 13, NULL);

INSERT INTO variantes_boletos_couche (id_diseno, id_cantidad, id_loteria) VALUES
(2, 2, 8),
(2, 5, 7),
(2, 6, 6),
(2, 8, 5),
(2, 10, 4),
(2, 11, 3),
(2, 12, 2),
(2, 13, 1),
(1, 1, NULL),
(1, 2, NULL),
(1, 3, NULL),
(1, 4, NULL),
(1, 5, NULL),
(1, 6, NULL),
(1, 7, NULL),
(1, 8, NULL),
(1, 9, NULL),
(1, 10, NULL),
(1, 11, NULL),
(1, 12, NULL),
(1, 13, NULL); 


----------------------------------------------------------------------------
----------------------------------------------------------------------------
CREATE TABLE disenos_volantes (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE disenos_tripticos (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE disenos_tarjetas (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

----------------------------------------------------------------------------
INSERT INTO disenos_volantes (codigo, nombre, ruta_imagen) VALUES
('VOLC244', 'Volantes Tamaño 1/2 carta 4x4', 'imagenes/volantes/VOLC244.png'),
('VOLC241', 'Volantes Tamaño 1/2 carta 4x1', 'imagenes/volantes/VOLC241.png'),
('VOLC444', 'Volantes Tamaño 1/4 carta 4x4', 'imagenes/volantes/VOLC444.png'),
('VOLC441', 'Volantes Tamaño 1/4 carta 4x1', 'imagenes/volantes/VOLC441.png'),
('VOLC2', 'Volantes Tamaño 1/2 carta a un solo color', 'imagenes/volantes/VOLC2.png'),
('VOLC4', 'Volantes Tamaño 1/4 carta a un solo color', 'imagenes/volantes/VOLC4.png');

INSERT INTO disenos_tripticos (codigo, nombre, ruta_imagen) VALUES
('TRIPCAC', 'Tripticos Tamaño Carta a computadora', 'imagenes/tripticos/TRIPC.png'),
('TRIPCCO', 'Tripticos Tamaño Carta en Couche', 'imagenes/tripticos/TRIPM.png');

INSERT INTO disenos_tarjetas (codigo, nombre, ruta_imagen) VALUES
('TARJETA40', 'Tarjetas Publicitarias 4X0', 'imagenes/tarjetas/TARJETA40.png'),
('TARJETA41', 'Tarjetas Publicitarias 4X1', 'imagenes/tarjetas/TARJETA41.png'),
('TARJETA44', 'Tarjetas Publicitarias 4X4', 'imagenes/tarjetas/TARJETA44.png'),
('TARJETA40L', 'Tarjetas Publicitarias 4X0 Laminadas', 'imagenes/tarjetas/TARJETA40L.png'),
('TARJETA44L', 'Tarjetas Publicitarias 4X4 Laminadas', 'imagenes/tarjetas/TARJETA44L.png'),
('TARJETAim', 'Tarjetas Publicitarias Con Iman', 'imagenes/tarjetas/TARJETA41L.png'),
('TARJETAc', 'Tarjetas Publicitarias Con Iman y Normales', 'imagenes/tarjetas/TARJETAc.png');
----------------------------------------------------------------------------
CREATE TABLE cantidades_tarjetas_volantes_tripticos (
    id_cantidad INT AUTO_INCREMENT PRIMARY KEY,
    cantidad INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO cantidades_tarjetas_volantes_tripticos (cantidad) VALUES
(100),
(1000),
(2000),
(4000);

CREATE TABLE tipos_impresion (
    id_tipo_impresion INT AUTO_INCREMENT PRIMARY KEY,
    nombre_tipo VARCHAR(100) NOT NULL,
    descripcion TEXT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Datos de ejemplo para los tipos de impresión que mencionas
INSERT INTO tipos_impresion (nombre_tipo, descripcion) VALUES
('4x4', 'Impresión full color en ambas caras (CMYK frente y reverso)'),
('4x1', 'Impresión full color anverso + 1 color especial reverso'),
('4x0', 'Impresión full color solo anverso, reverso blanco'),
('4x4 laminada', 'Impresión full color ambas caras con laminado'),
('4x0 laminada', 'Impresión full color solo anverso con laminado, reverso blanco');

----------------------------------------------------------------------------
CREATE TABLE variantes_volantes (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    FOREIGN KEY (id_diseno) REFERENCES disenos_volantes(id_diseno),
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_tarjetas_volantes_tripticos(id_cantidad),
    UNIQUE (id_diseno, id_cantidad)
);

CREATE TABLE variantes_tripticos (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    FOREIGN KEY (id_diseno) REFERENCES disenos_tripticos(id_diseno),
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_tarjetas_volantes_tripticos(id_cantidad),
    UNIQUE (id_diseno, id_cantidad)
);

CREATE TABLE variantes_tarjetas (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    FOREIGN KEY (id_diseno) REFERENCES disenos_tarjetas(id_diseno),
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_tarjetas_volantes_tripticos(id_cantidad),
    UNIQUE (id_diseno, id_cantidad)
);
----------------------------------------------------------------------------
-- Insertar variantes para VOLANTES (todas las combinaciones)
INSERT INTO variantes_volantes (id_diseno, id_cantidad) VALUES
--color
(1, 2), -- 1000 unidades
(2, 2), -- 1000 unidades
(3, 2), -- 1000 unidades
(4, 2), -- 1000 unidades
--un color
(5, 2), -- 1000 unidades
(5, 3), -- 2000 unidades
(6, 2), -- 1000 unidades
(6, 3), -- 2000 unidades
(6, 4); -- 4000 unidades

-- Insertar variantes para TRÍPTICOS
INSERT INTO variantes_tripticos (id_diseno, id_cantidad) VALUES
--computadora
(1, 2),  -- 1000 unidades
-- couché
(2, 2);
-- Insertar variantes para TARJETAS
INSERT INTO variantes_tarjetas (id_diseno, id_cantidad) VALUES
-- Para TARJETA40 (ID: 1) - 4x0
(1, 1),  -- 100 unidades
-- Para TARJETA41 (ID: 2) - 4x1
(2, 2),
-- Para TARJETA44 (ID: 3) - 4x4
(3, 1),
(3, 2),
-- Para TARJETA40L (ID: 4) - 4x0 laminadas
(4, 1),
-- Para TARJETA44L (ID: 5) - 4x4 laminadas
(5, 1),
-- Para TARJETAim (ID: 6) - Con imán
(6, 2),
-- Para TARJETAc (ID: 7) - Combo imán + normales
(7, 2);
----------------------------------------------------------------------------
ALTER TABLE variantes_volantes 
ADD COLUMN id_tipo_impresion INT,
ADD FOREIGN KEY (id_tipo_impresion) REFERENCES tipos_impresion(id_tipo_impresion);

ALTER TABLE variantes_tripticos 
ADD COLUMN id_tipo_impresion INT,
ADD FOREIGN KEY (id_tipo_impresion) REFERENCES tipos_impresion(id_tipo_impresion);

ALTER TABLE variantes_tarjetas 
ADD COLUMN id_tipo_impresion INT,
ADD FOREIGN KEY (id_tipo_impresion) REFERENCES tipos_impresion(id_tipo_impresion);
----------------------------------------------------------------------------

INSERT INTO variantes_volantes (id_diseno, id_cantidad, id_tipo_impresion) VALUES
-- Volantes color (asumimos que son 4x0)
(1, 2, (SELECT id_tipo_impresion FROM tipos_impresion WHERE nombre_tipo = '4x4')), -- color
(2, 2, (SELECT id_tipo_impresion FROM tipos_impresion WHERE nombre_tipo = '4x1')), -- color
(3, 2, (SELECT id_tipo_impresion FROM tipos_impresion WHERE nombre_tipo = '4x4')), -- color
(4, 2, (SELECT id_tipo_impresion FROM tipos_impresion WHERE nombre_tipo = '4x1')), -- color

-- Para TARJETAS (según los códigos que mencionaste antes)
INSERT INTO variantes_tarjetas (id_diseno, id_cantidad, id_tipo_impresion) VALUES
-- TARJETA40 → 4x0
(1, 1, (SELECT id_tipo_impresion FROM tipos_impresion WHERE nombre_tipo = '4x0')),
-- TARJETA41 → 4x1
(2, 2, (SELECT id_tipo_impresion FROM tipos_impresion WHERE nombre_tipo = '4x1')),
-- TARJETA44 → 4x4
(3, 1, (SELECT id_tipo_impresion FROM tipos_impresion WHERE nombre_tipo = '4x4')),
(3, 2, (SELECT id_tipo_impresion FROM tipos_impresion WHERE nombre_tipo = '4x4')),
-- TARJETA40L → 4x0 laminada
(4, 1, (SELECT id_tipo_impresion FROM tipos_impresion WHERE nombre_tipo = '4x0 laminada')),
-- TARJETA44L → 4x4 laminada
(5, 1, (SELECT id_tipo_impresion FROM tipos_impresion WHERE nombre_tipo = '4x4 laminada')),
-- TARJETAim → Asumo 4x4 (con imán)
(6, 2, (SELECT id_tipo_impresion FROM tipos_impresion WHERE nombre_tipo = '4x4')),
-- TARJETAc → Asumo 4x4 (combo)
(7, 2, (SELECT id_tipo_impresion FROM tipos_impresion WHERE nombre_tipo = '4x4'));
----------------------------------------------------------------------------
CREATE TABLE disenos_llaveros_botella (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE disenos_llaveros_campana (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE disenos_llaveros_personalizados (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
----------------------------------------------------------------------------
CREATE TABLE cantidades_llaveros (
    id_cantidad INT AUTO_INCREMENT PRIMARY KEY,
    cantidad INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO cantidades_llaveros (cantidad) VALUES
(100),
(200),
(500),
(1000);
----------------------------------------------------------------------------
INSERT INTO disenos_llaveros_botella (codigo, nombre, ruta_imagen) VALUES
('LLAVEBOT', 'Llavero Botella', 'imagenes/llaveros/LLAVEBOT.png');
INSERT INTO disenos_llaveros_campana (codigo, nombre, ruta_imagen) VALUES
('LLAVECAM', 'Llavero Campana', 'imagenes/llaveros/LLAVECAM.png');
INSERT INTO disenos_llaveros_personalizados (codigo, nombre, ruta_imagen) VALUES
('LLAVEPER', 'Llavero Personalizado Genérico', 'imagenes/llaveros/LLAVEPER.png'),
('LLAVECUA', 'Llavero de Cuadro Personalizado', 'imagenes/llaveros/LLAVECUA.png'),
('LLAVECIR', 'Llavero Circular Personalizado', 'imagenes/llaveros/LLAVECIR.png'),
('LLAVECOR', 'Llavero de Corazón Personalizado', 'imagenes/llaveros/LLAVECOR.png'),
('LLAVECAS', 'Llavero de Casa Personalizado', 'imagenes/llaveros/LLAVECAS.png');
----------------------------------------------------------------------------
CREATE TABLE variantes_llaveros_botella (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_llaveros_botella(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_llaveros(id_cantidad) ON DELETE RESTRICT
);
CREATE TABLE variantes_llaveros_campana (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_llaveros_campana(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_llaveros(id_cantidad) ON DELETE RESTRICT
);
CREATE TABLE variantes_llaveros_personalizados (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_cantidad INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_llaveros_personalizados(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_cantidad) REFERENCES cantidades_llaveros(id_cantidad) ON DELETE RESTRICT
);
|----------------------------------------------------------------------------
INSERT INTO variantes_llaveros_botella (id_diseno, id_cantidad) VALUES
(1, 1),
(1, 2),
(1, 3),
(1, 4);
INSERT INTO variantes_llaveros_campana (id_diseno, id_cantidad) VALUES
(1, 1),
(1, 2),
(1, 3),
(1, 4);
INSERT INTO variantes_llaveros_personalizados (id_diseno, id_cantidad) VALUES
(1, 1),
(1, 2),
(1, 3),
(1, 4),
(2, 1),
(2, 2),
(2, 3),
(2, 4),
(3, 1),
(3, 2),
(3, 3),
(3, 4),
(4, 1),
(4, 2),
(4, 3),
(4, 4),
(5, 1),
(5, 2),
(5, 3),
(5, 4);
----------------------------------------------------------------------------
CREATE TABLE disenos_impresion_dtf_textil (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHARid_cantidad(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE disenos_impresion_dtf_uv (
    id_diseno INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(10) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,   
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO disenos_impresion_dtf_textil (codigo, nombre, ruta_imagen) VALUES
('IMPDTFTEX', 'Impresion de DTF Textil', 'imagenes/dtf textil/IMPDTFTEX.png');
INSERT INTO disenos_impresion_dtf_uv (codigo, nombre, ruta_imagen) VALUES
('IMPDTFUV', 'Impresion de DTF UV', 'imagenes/dtf uv/IMPDTFUV.png');
----------------------------------------------------------------------------
CREATE TABLE tamanos_maximos_dtf (
    id_tamano_maximo INT AUTO_INCREMENT PRIMARY KEY,
    tamano_maximo_ancho_x_largo VARCHAR(255) NOT NULL COMMENT 'Tamaño máximo en centimetros',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Insert para textil 
INSERT INTO tamanos_maximos_dtf (tamano_maximo_ancho_x_largo) 
VALUES ('Los tamaños máximos son 58 cm por 250 cm, pasada esa medida tendrá que venir en otro archivo separado.');
-- Insert para uv
INSERT INTO tamanos_maximos_dtf (tamano_maximo_ancho_x_largo) 
VALUES ('Los tamaños máximos son 28 cm por 40 cm, pasada esa medida tendrá que venir en otro archivo separado, si el tamaño es menor a 28 cm por 40 cm se cobrará el tamaño mínimo de 28 cm por 40 cm.');
----------------------------------------------------------------------------        
CREATE TABLE informacion_dtf (
    id_informacion INT AUTO_INCREMENT PRIMARY KEY,
    id_tamano_maximo INT NOT NULL,
    
    -- Campos modificados para aceptar texto descriptivo
    tipo_archivo_desc TEXT COMMENT 'Descripción completa del tipo de archivo',
    correo_enviado_desc TEXT COMMENT 'Descripción completa del método de envío',
    resolucion_recomendada_desc TEXT COMMENT 'Descripción de la resolución',
    modo_color_desc TEXT COMMENT 'Descripción del formato de color',
    cantidad_desc TEXT COMMENT 'Descripción de la cantidad',
    horario_impresion_desc TEXT COMMENT 'Descripción del horario',
    urgencia_desc TEXT COMMENT 'Descripción de urgencias',
    nota_adicional TEXT COMMENT 'Notas adicionales sobre el pedido',
    
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_tamano_maximo) REFERENCES tamanos_maximos_dtf(id_tamano_maximo)
);

INSERT INTO informacion_dtf (
    id_tamano_maximo,
    tipo_archivo_desc,
    correo_enviado_desc,
    resolucion_recomendada_desc,
    modo_color_desc,
    cantidad_desc,
    horario_impresion_desc,
    urgencia_desc,
    nota_adicional
) VALUES (
    1,
    'Solo se aceptarán archivos en PDF o PNG. Si se repetirá el archivo tendrán que enviarlo de la siguiente manera: (3) 28 x 48 o (3 veces) 28 x 48.',
    'Solamente se aceptarán archivos por correo impre.segura@gmail.com (a excepción de casos justificados sería por WhatsApp).',
    'La resolución recomendada es de 300 DPI para una óptima calidad.',
    'El formato de color debe ser únicamente CMYK.',
    'Para la cantidad de veces que se repetirá la impresión, guardar el archivo de la siguiente manera: (número de veces a imprimir) ancho x largo. Ejemplo: (3) 28 x 28. Se imprimirá 3 veces el diseño de 28 cm por 48 cm.',
    'Respetar el horario establecido de impresión.',
    'Se aceptará imprimir DTF urgente siempre y cuando su metraje sea mínimo de 3 metros en un horario de 11:00 a.m. - 3:00 p.m.',
    'Es importante respetar todos estos puntos; en caso de que no, no nos haremos responsables si su DTF tiene fallas en color, medida o cualquiera de las recomendaciones que mencionamos.'
);

INSERT INTO informacion_dtf (
    id_tamano_maximo,
    tipo_archivo_desc,
    correo_enviado_desc,
    resolucion_recomendada_desc,
    modo_color_desc,
    cantidad_desc,
    horario_impresion_desc,
    urgencia_desc,
    nota_adicional
) VALUES (
    2,
    'Solo se aceptarán archivos en PDF o PNG. Si se repetirá el archivo tendrán que enviarlo de la siguiente manera: (3) 58 x 100 o (3 veces) 58 x 100.',
    'Solamente se aceptarán archivos por correo impre.segura@gmail.com (a excepción de casos justificados sería por WhatsApp).',
    'La resolución recomendada es de 300 DPI para una óptima calidad.',
    'El formato de color debe ser únicamente CMYK.',
    'Para la cantidad de veces que se repetirá la impresión, guardar el archivo de la siguiente manera: (número de veces a imprimir) ancho x largo. Ejemplo: (3) 58 x 100. Se imprimirá 3 veces el diseño de 58 cm por 100 cm.',
    'Respetar el horario establecido de impresión.',
    'Se aceptará imprimir DTF urgente siempre y cuando su metraje sea mínimo de 3 metros en un horario de 11:00 a.m. - 3:00 p.m.',
    'Es importante respetar todos estos puntos; en caso de que no, no nos haremos responsables si su DTF tiene fallas en color, medida o cualquiera de las recomendaciones que mencionamos.'
);
----------------------------------------------------------------------------
CREATE TABLE variantes_impresion_dtf_textil (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_informacion_dtf INT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_impresion_dtf_textil(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_informacion_dtf) REFERENCES informacion_dtf(id_informacion) ON DELETE RESTRICT
);

CREATE TABLE variantes_impresion_dtf_uv (
    id_variante INT AUTO_INCREMENT PRIMARY KEY,
    id_diseno INT NOT NULL,
    id_informacion_dtf INT NOT NULL, -- CORREGIDO: agregado "id_"
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_diseno) REFERENCES disenos_impresion_dtf_uv(id_diseno) ON DELETE CASCADE,
    FOREIGN KEY (id_informacion_dtf) REFERENCES informacion_dtf(id_informacion) ON DELETE RESTRICT -- CORREGIDO: cambiado "informacion_dtf" por "id_informacion_dtf"
);

INSERT INTO variantes_impresion_dtf_textil (id_diseno, id_informacion_dtf) VALUES
(1, 1);
INSERT INTO variantes_impresion_dtf_uv (id_diseno, id_informacion_dtf) VALUES
(1, 2); 





















APARTADOS TERMINADOS    
°Serigrafía
°Impresión Offset
°Impresión Laser Digital
°Sublimación
°Bordado
°PLOTTER 
°SELLOS
°Llaveros
°Corte de vinil
°Volantes, Trípticos y Tarjetas
°Boletos de Rifa



AVANDADOS 
°Impresión DTF Textil --   
°Impresión DTF UV --


esta bien pero le falta para estar perfecto:

°Serigrafía -- lo de playeras para varios colores 
°Impresión Laser Digital --en impresion de hojas quitar lo de los tamaños y mejorar el diseño de papel couche 
°SELLOS -- agregar el apartado mas completo para sellos de madera completos 











js/
├── solicitudes.js                 # Archivo principal
├── modulos/
│   ├── serigrafia.js             # 1. Serigrafía playeras y básicos
│   ├── offset.js                 # 2. Impresión Offset
│   ├── laser.js                  # 3. Impresión Laser Digital
│   ├── plotter.js                # 4. Plotter
│   ├── sellos.js                 # 5. Sellos
│   └── comunes.js                # Funciones comunes



////////////////////////////////////////////////////////////////////////////////////////////////////
CREATE TABLE solicitudes_llaveros (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    apellidos VARCHAR(150),
    celular VARCHAR(20),
    modelo VARCHAR(20),
    tipo_llavero VARCHAR(50),
    cantidad INT,
    personalizado ENUM('on', 'off') DEFAULT 'off',
    descripcion_personalizado TEXT,
    tipo_producto VARCHAR(100),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE solicitudes_impresion (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    apellidos VARCHAR(150),
    celular VARCHAR(20),
    modelo VARCHAR(20),
    tipo_impresion VARCHAR(50),
    cantidad INT,
    tamano VARCHAR(50),
    impresion VARCHAR(50),
    papel VARCHAR(50),
    acabado VARCHAR(50),
    sangrado VARCHAR(50),
    personalizado ENUM('on', 'off') DEFAULT 'off',
    descripcion_personalizado TEXT,
    tipo_producto VARCHAR(100),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


