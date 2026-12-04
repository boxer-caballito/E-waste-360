# E-Waste 360°

Sitio académico de Desarrollo Sustentable con React, TypeScript, Vite, Sass y Motion. Interfaz en español, diseño adaptable a móvil, fuentes locales y fotografías extraídas exclusivamente de la sección de integrantes del documento autorizado.

## Ejecutar

En Windows puedes abrir `Iniciar.cmd` con doble clic. Mantén su ventana abierta mientras utilizas el sitio.

Requiere Node.js 20.19+ o 22.12+ (se verificó con Node 24).

```sh
npm install
npm run dev
```

Abrir la URL que muestra Vite. También se puede usar `pnpm install` y `pnpm dev` (incluye pnpm-lock.yaml).

```sh
npm run build
npm run preview
```

`dist/` contiene la versión compilada, lista para un servidor de archivos estáticos. No abrir index.html con doble clic: usar un servidor HTTP.

## Funciones

- Inicio con ilustración SVG original, animaciones y recorrido de economía circular.
- Inventario: alta, edición, detalle, historial, eliminación con confirmación, búsqueda sin distinción de acentos, filtros, ordenación, tabla y tarjetas.
- Exportación CSV del resultado filtrado, respaldo JSON e importación sin sobrescribir IDs existentes.
- Persistencia local en `localStorage`, clave `ewaste360.v1`.
- Impacto con indicadores calculados, gráfica de estados y separación entre ejemplos simulados y registros del usuario.
- Sección de los cinco integrantes con nombres y fotografías confirmados.
- Navegación por teclado, modales nativos, notificaciones accesibles y respeto a la preferencia de movimiento reducido.

## Alcance y datos

Es un prototipo local funcional. No incluye servidor, cuentas, autenticación ni sincronización entre usuarios. Los datos no se envían a servicios externos. Cada navegador mantiene su propio inventario. Borrar sus datos elimina el inventario local: descargar un respaldo JSON antes de hacerlo.

Los ocho equipos iniciales son simulados y siempre se identifican como tales, incluso si se editan. Los nuevos registros se identifican como introducidos por el usuario. Los indicadores no son resultados ambientales certificados: el peso es estimado, el ahorro se calcula solo para equipos reutilizados y las referencias de destino requieren comprobantes independientes. No se estiman emisiones de CO₂.

Al importar un respaldo se validan campos y se agregan solo IDs nuevos. Los existentes permanecen sin cambios. CSV incluye una protección básica frente a fórmulas interpretables por hojas de cálculo.

## Estructura

- `src/App.tsx`: vistas y comportamiento.
- `src/data.ts`: tipos, ejemplos y equipo.
- `src/styles.scss`: estilos, animaciones y ajustes adaptables.
- `public/team/`: fotografías del equipo.
- `public/favicon.svg`: identidad gráfica.

## Equipo

Evan Alberto Aguilar Garcia · Karla Janet Cibrian Andrade · Axel Giovanni Guerrero Rivera · Gonzalo Esparza Gómez · Emiliano Sandoval Juárez.

El orden de las fotografías fue confirmado por el usuario. No se utilizó el contenido académico del Word.

## Navegación y animaciones

Las tarjetas Conocer, Recuperar, Reconectar y Gestionar abren el inventario filtrado por Por revisar, En reparación, Disponible y Gestión especializada, respectivamente. El filtro de entrada se conserva en la URL, por ejemplo `#inventario?estado=Disponible`.

Cada cambio de sección muestra una ilustración animada propia durante aproximadamente 1.1 segundos. La navegación cancela transiciones anteriores al recibir un destino nuevo y respeta Atrás/Adelante. Al reducir las animaciones desde el botón de pausa o la configuración del sistema, el splash se omite.

- `src/navigation.ts`: rutas, filtros de entrada y coordinación de transiciones.
- `src/SectionSplash.tsx`: las cuatro escenas animadas.
- `src/EcoIllustration.tsx`: ilustración vectorial del inicio, con teclas y plantas independientes.
- `src/refinements.scss`: estilos de las tarjetas y animaciones nuevas.

Los registros existentes conservan el mismo formato y la misma clave de almacenamiento local.
