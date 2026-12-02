# Pendientes de información y fotografías reales

La web solo usa material real de Turismo WJL. Esto es lo que todavía falta para completarla.

## Fotografías reales que se necesitan
| Dónde | Qué foto falta | Notas |
|---|---|---|
| Servicio **Giros** | Foto real de la atención de giros (mostrador/oficina de Huarmaca o Chiclayo, sin mostrar datos de clientes) | Hoy hay un panel azul de diseño; se cambia en `src/data/content.js` (`img`) |
| **Hero** y **flota** | Fotos originales de las combis en alta resolución (mínimo 1600 px de ancho, horizontales) | Los cuadros extraídos de video son de 478×850 px: se ven bien en móvil, pero pierden nitidez en pantallas grandes |
| **Pasajeros** | Foto horizontal del interior de la combi y del embarque en Las 5 Esquinas (Huarmaca) o Parque de los Mecánicos (Chiclayo) | La actual es un cuadro de video vertical |
| **Encomiendas** | Foto de la carga/recepción de encomiendas en el paradero | La actual muestra la combi con carga en el techo |
| **Logo** | Archivo original del logo en PNG con fondo transparente o SVG | Hoy se usa el JPEG con fondo blanco, solo recortando márgenes |

## Información que hay que validar o completar
- **Horarios de salida:** ya cargados Huarmaca → Chiclayo (4:30 am, 9:30 am, 12:30 pm, 3:00 pm) y Chiclayo → Huarmaca (12:30 pm, 3:00 pm, 6:30 pm, 8:30 pm), tomados del video `horarios.mp4`. Faltan los de Olmos y Lima (`departures` en `src/data/content.js`).
- **Teléfonos:** los videos muestran 999 713 436 y 997 625 403; la web publica ambos. Confirmar cuál es el WhatsApp principal (hoy los botones usan 997 625 403).
- **Redes:** los videos citan Instagram, Facebook y TikTok @TurismoWJL y www.turismowjl.com, pero el proyecto solo tiene enlaces de Facebook y TikTok (@wilsontineojimene). Pasar los enlaces oficiales, incluido Instagram.
- **Puntos de abordaje en Olmos y Lima:** no hay datos; hoy se indica "consulta por WhatsApp".
- **Condiciones de encomiendas y giros** (tarifas, tiempos, límites): no se publican porque no están documentadas.
- **Libro de Reclamaciones / Términos y privacidad:** si el giro de negocio lo exige, hace falta página propia.
- **Horario de atención (7:00 am – 10:00 pm):** venía del proyecto anterior; confirmar que sigue vigente.

## Secciones del rediseño que dependen de datos que no existen todavía
- **Nuestra empresa:** hoy solo dice lo verificable (empresa, ruta, servicios, lema). Faltan historia, misión y visión redactadas por la empresa.
- **Testimonios:** no se publica ninguno. Se agregará cuando haya opiniones reales con autorización de los clientes.
- **Flota:** falta la capacidad (asientos) y las características confirmadas de cada unidad; la web invita a consultarlas por WhatsApp.
- **Encomiendas:** falta confirmar el punto exacto de recepción de paquetes, tarifas y plazos.
- **Mapa:** se carga solo al pulsar "Cargar mapa" (Google Maps) para no frenar la página. Confirmar la dirección exacta de Chiclayo y de Huarmaca.
