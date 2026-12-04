# Verificación de E-Waste 360°

Compilación de producción completada con TypeScript y Vite.

Pruebas funcionales realizadas en Chrome, escritorio de 1440 px y móvil de 390 px:

- La portada responde y muestra el proyecto.
- Inventario inicial y ocho ejemplos.
- Búsqueda y filtro por estado.
- Alta de equipo con validación de campos.
- Persistencia al recargar y edición de estado.
- Indicadores del usuario separados de los simulados.
- Exportación CSV y respaldo JSON descargables.
- Importación de respaldo sin duplicar registros.
- Eliminación confirmada del registro temporal.
- Vista de tarjetas y cierre del modal con Escape.
- Fotografías y nombres del equipo.
- Sin errores de JavaScript.
- Diseño móvil sin desbordamientos en las cuatro vistas.
- Menú móvil navegable.
- Preferencia de movimiento reducido aplicada.

Comprobaciones adicionales: animaciones activas, aparición de contenido al desplazar, tabla móvil sin desbordamiento de página, formulario móvil y rechazo de respaldos inválidos.

Se revisaron visualmente las cuatro vistas. No se detectaron errores de JavaScript durante las pruebas. Los datos de prueba adicionales se crearon en un navegador aislado y no modificaron el inventario del usuario.

Alcance: prototipo local, sin servidor, autenticación ni sincronización multiusuario. El almacenamiento depende del navegador. Los indicadores distinguen los datos simulados de los registrados por el usuario.

## Revisión de navegación e ilustraciones

Se ejecutaron nuevamente las 15 comprobaciones funcionales del inventario y estas 10 comprobaciones adicionales:

- Teclado: 36 teclas y barra espaciadora en una fila separada.
- Cuatro tarjetas abren su filtro de inventario.
- Cada sección tiene su propio splash y libera la interacción.
- Clic en la misma sección no reproduce un splash.
- Cambios rápidos y Atrás/Adelante conservan el destino correcto.
- Pausa de animaciones omite el splash sin impedir navegar.
- Saltar al contenido mantiene la sección actual.
- Splash móvil y menú sin desbordamientos.
- Sistema con movimiento reducido: navegación inmediata.
- Sin errores de JavaScript.

Resultado: compilación de producción completada; 25 comprobaciones aprobadas.
