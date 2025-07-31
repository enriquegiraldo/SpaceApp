# SpaceApp - Galería Espacial

Una aplicación web moderna desarrollada en React que presenta una galería interactiva de imágenes del espacio. La aplicación ofrece una experiencia de usuario fluida con navegación lateral, modal de zoom, y un diseño responsivo.

## 🚀 Características Principales

- **Galería Interactiva**: Visualización de imágenes espaciales con zoom modal
- **Navegación Lateral**: Menú de navegación con diferentes categorías
- **Diseño Responsivo**: Adaptable a diferentes tamaños de pantalla
- **Componentes Modulares**: Arquitectura basada en componentes reutilizables
- **Estilos Modernos**: Utiliza Styled Components para un diseño atractivo
- **Filtros por Tags**: Sistema de categorización de imágenes

## 🛠️ Tecnologías Utilizadas

- **React 18.2.0**: Framework principal
- **Vite**: Herramienta de construcción y desarrollo
- **Styled Components**: Estilos CSS-in-JS
- **PropTypes**: Validación de tipos de props
- **ESLint**: Linting y formateo de código

## 📁 Estructura del Proyecto

```
SpaceApp/
├── public/                 # Archivos estáticos
│   ├── iconos/            # Iconos de navegación
│   ├── img/               # Imágenes de la galería
│   │   ├── galeria/       # Imágenes principales
│   │   └── populares/     # Imágenes populares
│   └── redes/             # Iconos de redes sociales
├── src/
│   ├── components/        # Componentes React
│   │   ├── Banner/        # Componente de banner
│   │   ├── BarraLateral/  # Navegación lateral
│   │   ├── BotonIcono/    # Botones con iconos
│   │   ├── Cabecera/      # Header de la aplicación
│   │   ├── CampoTexto/    # Campos de texto
│   │   ├── Galeria/       # Galería principal
│   │   │   ├── Image/     # Componente de imagen
│   │   │   ├── Populares/ # Sección de populares
│   │   │   └── Tags/      # Sistema de etiquetas
│   │   ├── GlobalStyles/  # Estilos globales
│   │   ├── ModalZoom/     # Modal de zoom
│   │   └── Titulo/        # Componente de título
│   ├── assets/            # Recursos de la aplicación
│   ├── App.jsx           # Componente principal
│   ├── fotos.json        # Datos de las imágenes
│   └── main.jsx          # Punto de entrada
└── package.json          # Dependencias y scripts
```

## 🎯 Componentes Principales

### App.jsx

Componente raíz que estructura la aplicación con:

- Fondo con gradiente espacial
- Layout responsivo con sidebar y contenido principal
- Gestión del estado del modal de zoom

### Galeria

Componente principal que renderiza:

- Grid responsivo de imágenes
- Sistema de tags para filtrado
- Sección de imágenes populares
- Integración con modal de zoom

### BarraLateral

Navegación lateral con:

- Inicio
- Más visitados
- Más Me Gusta
- Nuevas
- Sorpréndame

### ModalZoom

Modal interactivo para:

- Visualización ampliada de imágenes
- Botón de cierre
- Overlay oscuro

## 🚀 Instalación y Uso

### Prerrequisitos

- Node.js (versión 14 o superior)
- npm o yarn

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
# Ejecutar ESLint
npm run lint
```

## 📊 Datos de la Aplicación

La aplicación utiliza un archivo JSON (`fotos.json`) que contiene información de las imágenes:

```json
{
  "titulo": "Nombre de la imagen",
  "fuente": "Alura Space",
  "path": "/img/galeria/foto-1.png",
  "id": "1",
  "tagId": 2
}
```

### Estructura de Tags

- **tagId: 1** - Estrellas
- **tagId: 2** - Galaxias
- **tagId: 3** - Luna
- **tagId: 4** - Ilustraciones

## 🎨 Características de Diseño

### Paleta de Colores

- **Fondo**: Gradiente azul espacial (#041833 → #04244F → #154580)
- **Componentes**: Diseño moderno con transparencias y efectos

### Responsividad

- **Desktop**: Layout con sidebar fijo
- **Tablet**: Layout adaptativo
- **Mobile**: Layout vertical optimizado

## 🔧 Scripts Disponibles

- `npm run dev`: Inicia el servidor de desarrollo
- `npm run build`: Construye la aplicación para producción
- `npm run preview`: Muestra una vista previa de la construcción
- `npm run lint`: Ejecuta el linter para verificar el código

## 📱 Funcionalidades

### Navegación

- Menú lateral con diferentes categorías
- Iconos activos/inactivos según el estado
- Navegación fluida entre secciones

### Galería

- Grid responsivo de imágenes
- Zoom modal al hacer clic
- Sistema de filtros por tags
- Sección de imágenes populares

### Interactividad

- Modal de zoom con overlay
- Botones de acción con iconos
- Transiciones suaves
- Estados activos/inactivos

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👥 Autores

- **Alura Latam** - Desarrollo inicial
- **React JS G5** - Equipo de desarrollo

## 🙏 Agradecimientos

- Imágenes proporcionadas por Alura Space
- Iconos y recursos visuales del proyecto
- Comunidad de React y Vite

---

**SpaceApp** - Explorando el universo a través de la tecnología web moderna.
