# 🎨 Corredor de Arte

Juego de plataformas 2D (Phaser 3) con escenarios y personajes ilustrados.

## Archivos (todos juntos en la raíz del repositorio de GitHub)
- `index.html` – el juego · `phaser.min.js` – motor
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png` – pantalla completa desde la pantalla de inicio
- `menu.jpg`, `bg01.jpg` … `bg10.jpg`, `final.jpg` – fondos
- `girl_front.png`, `boy_front.png` – personajes del menú
- `girl_atlas.png`, `boy_atlas.png` – cuadros de animación de los personajes iniciales
- `c1_atlas.png` … `c4_atlas.png`, `portraits.png` – los 4 artistas desbloqueables (50 gotitas cada uno) y sus retratos
- `bed_blanket.png`, `manta.png` – manta de la escena final
- `tienda.jpg`, `shop_atlas.png` – fondo de la tienda e íconos (poderes, mejora del pincel y gorros)

## Importante
Las imágenes se ven desde GitHub Pages (o cualquier servidor). Si abres `index.html` directamente como archivo,
el navegador las bloquea y el juego usa personajes y fondos dibujados por código (funciona igual, sin las ilustraciones).

## Actualizar en GitHub
**Add file → Upload files**, arrastra los archivos nuevos o cambiados (los que ya existen se reemplazan) → **Commit changes**.
Espera 1–2 minutos y recarga con fuerza (en celular: cierra y abre la pestaña).

## Controles
PC: ← → / A D mover · Espacio / W saltar · X / Z pincel · C bumerang · P o Esc pausa · F pantalla completa.
Celular: ◀ ▶ ⬆ 🖌️, botón 🪃 (bumerang, tras comprarlo), botón ⏸ y botón ⛶.

## Tienda y progreso
Las gotitas se guardan en el navegador (localStorage) y se gastan en la 🛒 Tienda (menú, pausa y fin de partida). Cada 50 gotitas acumuladas dan una vida. El progreso es por dispositivo y navegador.


## Gorros (sistema por atlas)
Cada combinación personaje + gorro es un atlas propio: `<personaje>_<gorro>_atlas.png` (personajes: boy, girl, c1-c4; gorros: vaquero, bufon, gato, gorra, helice, mago, sombrero_paleta, chef, vikingo). Celdas de 180×248 px, pies a 2 px del borde inferior. Se cargan solo al equipar el gorro (función `skinLoad`) y se aplican al iniciar la siguiente etapa. Un gorro solo se usa si figura en `SKINS`; si no, el personaje conserva su boina.

## Versión 2
- Gorros corregidos (hélices y puntas del bufón) y 54 atlas regenerados.
- Botones en pantalla también en PC (clic del mouse); se pueden ocultar en PC desde ⚙ Opciones.
- ⚙ Opciones (menú y pausa): música, efectos, vibración y botones, guardados en el dispositivo.
- Impacto al golpear (sacudida leve y vibración), cámara que mira hacia adelante y viñeta.
- Modo sin conexión (`sw.js`) e ícono de la app (pincel con boina).
