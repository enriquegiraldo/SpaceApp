# SpaceApp - Galería Espacial Interactiva

Una aplicación web moderna desarrollada en React que presenta una galería interactiva de imágenes del espacio. La aplicación ofrece una experiencia de usuario fluida con navegación lateral, modal de zoom, filtros por tags, y un diseño responsivo completamente funcional.

## 🚀 Características Principales

- **Galería Interactiva**: Visualización de imágenes espaciales con zoom modal
- **Navegación Lateral**: Menú de navegación con diferentes categorías
- **Sistema de Filtros**: Filtrado por tags y búsqueda por texto
- **Diseño Responsivo**: Adaptable a diferentes tamaños de pantalla
- **Componentes Modulares**: Arquitectura basada en componentes reutilizables
- **Estilos Modernos**: Utiliza Styled Components para un diseño atractivo
- **Funcionalidad de Favoritos**: Sistema de marcado de imágenes favoritas
- **Modal de Zoom**: Visualización ampliada de imágenes con overlay

## 🛠️ Tecnologías Utilizadas

- **React 18.2.0**: Framework principal con hooks modernos
- **Vite 5.0.8**: Herramienta de construcción y desarrollo ultrarrápida
- **Styled Components 6.1.8**: Estilos CSS-in-JS con soporte completo
- **PropTypes 15.8.1**: Validación de tipos de props
- **ESLint 8.55.0**: Linting y formateo de código
- **React Hooks**: useState, useEffect para gestión de estado

## 📁 Estructura del Proyecto

```
SpaceApp/
├── public/                 # Archivos estáticos
│   ├── iconos/            # Iconos de navegación (activo/inactivo)
│   │   ├── home-activo.png
│   │   ├── home-inactivo.png
│   │   ├── mas-vistas-activo.png
│   │   ├── mas-vistas-inactivo.png
│   │   ├── me-gusta-activo.png
│   │   ├── me-gusta-inactivo.png
│   │   ├── nuevas-activo.png
│   │   ├── nuevas-inactivo.png
│   │   ├── sorprendeme-activo.png
│   │   ├── sorprendeme-inactivo.png
│   │   ├── favorito.png
│   │   ├── favorito-activo.png
│   │   ├── expandir.png
│   │   └── cerrar.png
│   ├── img/               # Imágenes de la galería
│   │   ├── galeria/       # Imágenes principales (foto-1.png a foto-10.png)
│   │   ├── populares/     # Imágenes populares (foto-1.png a foto-5.png)
│   │   └── redes/         # Iconos de redes sociales
│   └── favicon.svg        # Favicon de la aplicación
├── src/
│   ├── components/        # Componentes React
│   │   ├── Banner/        # Componente de banner principal
│   │   ├── BarraLateral/  # Navegación lateral con ItemNavegacion
│   │   ├── BotonIcono/    # Botones con iconos reutilizables
│   │   ├── Cabecera/      # Header con campo de búsqueda
│   │   ├── CampoTexto/    # Campos de texto con iconos
│   │   ├── Galeria/       # Galería principal
│   │   │   ├── Image/     # Componente de imagen individual
│   │   │   ├── Populares/ # Sección de imágenes populares
│   │   │   └── Tags/      # Sistema de etiquetas de filtrado
│   │   ├── GlobalStyles/  # Estilos globales y fuentes
│   │   │   └── fonts/     # Fuentes GandhiSans
│   │   ├── ModalZoom/     # Modal de zoom para imágenes
│   │   ├── Pie/           # Componente de pie de página
│   │   └── Titulo/        # Componente de título reutilizable
│   ├── assets/            # Recursos de la aplicación
│   │   └── banner.png     # Imagen del banner principal
│   ├── App.jsx           # Componente principal de la aplicación
│   ├── fotos.json        # Datos de las imágenes de la galería
│   └── main.jsx          # Punto de entrada de la aplicación
├── package.json          # Dependencias y scripts
├── vite.config.js        # Configuración de Vite
└── index.html            # Archivo HTML principal
```

## 🎯 Componentes Principales

### App.jsx

Componente raíz que estructura la aplicación con:

- **Fondo con gradiente espacial**: Gradiente azul (#041833 → #04244F → #154580)
- **Layout responsivo**: Sidebar y contenido principal adaptativo
- **Gestión de estado global**:
  - `fotosDeGaleria`: Estado de las imágenes
  - `fotoSeleccionada`: Imagen seleccionada para el modal
  - `terminoDeBusqueda`: Término de búsqueda
  - `tagSeleccionado`: Tag activo para filtrado
  - `imagenesFiltradas`: Imágenes filtradas por búsqueda y tags
- **Funcionalidad de favoritos**: Toggle de estado favorito
- **Filtrado dinámico**: Combinación de búsqueda por texto y filtros por tags

### Galeria

Componente principal que renderiza:

- **Grid responsivo**: Layout de imágenes adaptativo
- **Sistema de tags**: Filtros por categorías (Estrellas, Galaxias, Lunas, Nebulosas)
- **Sección de populares**: Imágenes destacadas
- **Integración con modal**: Zoom al hacer clic en imágenes
- **Funcionalidad de favoritos**: Botón de corazón en cada imagen

### BarraLateral

Navegación lateral con:

- **Inicio**: Vista principal de la galería
- **Más visitados**: Imágenes con más visualizaciones
- **Más Me Gusta**: Imágenes más populares
- **Nuevas**: Contenido reciente
- **Sorpréndeme**: Selección aleatoria
- **Estados activos/inactivos**: Iconos que cambian según el estado

### ModalZoom

Modal interactivo para:

- **Visualización ampliada**: Imagen en tamaño completo
- **Botón de cierre**: X para cerrar el modal
- **Overlay oscuro**: Fondo semi-transparente
- **Funcionalidad de favoritos**: Toggle dentro del modal
- **Información de imagen**: Título y fuente

### Cabecera

Header de la aplicación con:

- **Campo de búsqueda**: Filtrado por texto en tiempo real
- **Logo**: Identidad visual de la aplicación
- **Diseño responsivo**: Adaptable a diferentes pantallas

## 🚀 Instalación y Uso

### Prerrequisitos

- **Node.js**: Versión 16 o superior
- **npm**: Gestor de paquetes de Node.js
- **Git**: Control de versiones

### Instalación

```bash
# Clonar el repositorio
git clone [URL_DEL_REPOSITORIO]
cd SpaceApp

# Instalar dependencias
npm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev

# La aplicación estará disponible en http://localhost:5173
```

### Construcción

```bash
# Construir para producción
npm run build

# Vista previa de la construcción
npm run preview
```

### Linting

```bash
# Ejecutar ESLint para verificar el código
npm run lint
```

## 📊 Datos de la Aplicación

### Estructura de Imágenes (fotos.json)

```json
{
  "titulo": "Nombre de la imagen",
  "fuente": "Alura Space",
  "path": "/img/galeria/foto-1.png",
  "id": "1",
  "tagId": 2
}
```

### Sistema de Tags (tags.json)

- **tagId: 0** - Todas (sin filtro)
- **tagId: 1** - Estrellas
- **tagId: 2** - Galaxias
- **tagId: 3** - Lunas
- **tagId: 4** - Nebulosas

### Imágenes Disponibles

**Galería Principal (10 imágenes)**:

- Gran Nube de Magallanes (Galaxia)
- Vía Láctea (Galaxia)
- Luna: cuarto menguante (Luna)
- Galaxia de Andrómeda (Galaxia)
- Estrella Pistola (Estrella)
- Ilustración (Nebulosa)
- Galaxia de Andrómeda (Galaxia)
- Ilustración (Nebulosa)
- Cielo estrellado (Estrella)
- Ilustración (Estrella)

**Imágenes Populares (5 imágenes)**:

- Selección de las mejores imágenes del espacio

## 🎨 Características de Diseño

### Paleta de Colores

- **Fondo principal**: Gradiente azul espacial
  - Inicio: #041833 (4.16%)
  - Medio: #04244F (48%)
  - Final: #154580 (96.76%)
- **Componentes**: Diseño moderno con transparencias y efectos
- **Tipografía**: GandhiSans (Regular y Bold)

### Responsividad

- **Desktop (>1024px)**: Layout con sidebar fijo y contenido principal
- **Tablet (768px-1024px)**: Layout adaptativo con sidebar vertical
- **Mobile (<768px)**: Layout vertical optimizado con navegación compacta

### Interactividad

- **Hover effects**: Transiciones suaves en botones e imágenes
- **Active states**: Estados visuales para elementos interactivos
- **Focus states**: Accesibilidad mejorada con estados de foco
- **Transiciones**: Animaciones fluidas entre estados

## 🔧 Scripts Disponibles

| Comando           | Descripción                                         |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Inicia el servidor de desarrollo en modo hot-reload |
| `npm run build`   | Construye la aplicación optimizada para producción  |
| `npm run preview` | Muestra una vista previa de la construcción local   |
| `npm run lint`    | Ejecuta ESLint para verificar calidad del código    |

## 📱 Funcionalidades Detalladas

### Sistema de Navegación

- **Menú lateral**: Navegación por categorías con iconos
- **Estados visuales**: Iconos activos/inactivos según selección
- **Responsive**: Adaptación automática según tamaño de pantalla

### Sistema de Filtros

- **Búsqueda por texto**: Filtrado en tiempo real por título
- **Filtros por tags**: Categorización por tipo de contenido
- **Combinación de filtros**: Búsqueda + tags simultáneos
- **Reset automático**: Limpieza de filtros al cambiar categoría

### Galería Interactiva

- **Grid responsivo**: Adaptación automática del número de columnas
- **Zoom modal**: Visualización ampliada con overlay
- **Favoritos**: Sistema de marcado con persistencia visual
- **Información contextual**: Título y fuente en cada imagen

### Modal de Zoom

- **Imagen ampliada**: Visualización en tamaño completo
- **Información detallada**: Título, fuente y botones de acción
- **Cierre múltiple**: Botón X, clic en overlay, tecla Escape
- **Funcionalidad completa**: Favoritos y navegación desde el modal

## 🚀 Optimizaciones

### Rendimiento

- **Lazy loading**: Carga diferida de imágenes
- **Componentes optimizados**: Re-renderizado eficiente
- **Vite**: Build tool ultrarrápido para desarrollo
- **Code splitting**: División automática de código

### Accesibilidad

- **ARIA labels**: Etiquetas para lectores de pantalla
- **Keyboard navigation**: Navegación completa por teclado
- **Focus management**: Gestión adecuada del foco
- **Contraste**: Colores con suficiente contraste

### SEO

- **Meta tags**: Etiquetas optimizadas para motores de búsqueda
- **Semantic HTML**: Estructura semántica correcta
- **Performance**: Puntuación alta en Core Web Vitals

## 🤝 Contribución

### Guía de Contribución

1. **Fork el proyecto** en tu cuenta de GitHub
2. **Crea una rama** para tu feature (`git checkout -b feature/NuevaFuncionalidad`)
3. **Realiza tus cambios** siguiendo las convenciones del proyecto
4. **Ejecuta los tests** (`npm run lint`)
5. **Commit tus cambios** (`git commit -m 'Agregar nueva funcionalidad'`)
6. **Push a la rama** (`git push origin feature/NuevaFuncionalidad`)
7. **Abre un Pull Request** con descripción detallada

### Convenciones de Código

- **Nomenclatura**: camelCase para variables y funciones
- **Componentes**: PascalCase para nombres de componentes
- **Archivos**: kebab-case para nombres de archivos
- **Comentarios**: Comentarios descriptivos en español
- **Indentación**: 2 espacios para indentación

## 📄 Licencia

Este proyecto está bajo la **Licencia MIT**. Ver el archivo `LICENSE` para más detalles.

## 👥 Autores y Créditos

- **Alura Latam** - Desarrollo inicial y estructura del proyecto
- **React JS G5** - Equipo de desarrollo y mantenimiento
- **Comunidad React** - Librerías y herramientas utilizadas

## 🙏 Agradecimientos

- **Alura Space** - Imágenes y contenido espacial
- **NASA** - Inspiración y recursos educativos
- **Comunidad de React** - Librerías y herramientas
- **Vite Team** - Herramienta de desarrollo ultrarrápida
- **Styled Components** - Sistema de estilos CSS-in-JS

## 📞 Soporte

Para soporte técnico o preguntas sobre el proyecto:

- **Issues**: Crear un issue en GitHub
- **Documentación**: Revisar la documentación técnica
- **Comunidad**: Unirse a la comunidad de desarrolladores

---

**SpaceApp** - Explorando el universo a través de la tecnología web moderna.

_Desarrollado con ❤️ por el equipo React JS G5_
