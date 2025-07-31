# Changelog - SpaceApp

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y este proyecto adhiere al [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Documentación completa del proyecto
- Guía de usuario
- Documentación técnica
- Changelog

### Changed

- Mejorada la estructura de documentación
- Actualizado README con información completa

## [1.0.0] - 2024-01-XX

### Added

- 🎉 Lanzamiento inicial de SpaceApp
- Galería interactiva de imágenes espaciales
- Sistema de navegación lateral
- Modal de zoom para visualización ampliada
- Diseño responsivo para múltiples dispositivos
- Sistema de tags para categorización
- Sección de imágenes populares
- Componentes modulares con Styled Components
- Validación de props con PropTypes
- Configuración de ESLint para calidad de código

### Features

- **Galería Principal**: Grid responsivo de imágenes espaciales
- **Barra Lateral**: Navegación con 5 categorías principales
- **Modal de Zoom**: Visualización ampliada con overlay
- **Sistema de Tags**: Filtrado por categorías (Estrellas, Galaxias, Luna, Ilustraciones)
- **Sección Populares**: Imágenes más vistas
- **Banner**: Título principal con imagen de fondo
- **Cabecera**: Header con logo y navegación

### Technical

- **React 18.2.0**: Framework principal
- **Vite**: Herramienta de construcción y desarrollo
- **Styled Components**: Estilos CSS-in-JS
- **PropTypes**: Validación de tipos
- **ESLint**: Linting y formateo
- **Responsive Design**: Adaptable a desktop, tablet y mobile

### Data Structure

```json
{
  "titulo": "Nombre de la imagen",
  "fuente": "Alura Space",
  "path": "/img/galeria/foto-1.png",
  "id": "1",
  "tagId": 2
}
```

### Component Architecture

- **App.jsx**: Componente raíz con layout principal
- **Galeria**: Componente principal de la galería
- **BarraLateral**: Navegación lateral
- **ModalZoom**: Modal de zoom
- **Banner**: Banner principal
- **Cabecera**: Header de la aplicación
- **Image**: Componente de imagen individual
- **Tags**: Sistema de etiquetas
- **Populares**: Sección de imágenes populares

### Styling

- **Gradiente Espacial**: Fondo con gradiente azul (#041833 → #04244F → #154580)
- **Tipografía**: Gandhi Sans (Bold y Regular)
- **Iconografía**: Iconos personalizados para navegación
- **Responsive Breakpoints**: 768px, 1024px, 1440px

### Performance

- **Lazy Loading**: Imágenes cargadas bajo demanda
- **Optimized Build**: Vite para construcción optimizada
- **Code Splitting**: División automática de código
- **Asset Optimization**: Imágenes optimizadas

### Accessibility

- **Semantic HTML**: Uso de elementos semánticos
- **ARIA Labels**: Etiquetas para screen readers
- **Keyboard Navigation**: Navegación por teclado
- **Focus Management**: Gestión del foco en modales

### Browser Support

- ✅ Chrome (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ Internet Explorer (limitado)

### Development Tools

- **ESLint**: Configuración para React
- **Vite**: Servidor de desarrollo rápido
- **Hot Module Replacement**: Recarga automática
- **Source Maps**: Para debugging

### Build Scripts

```bash
npm run dev      # Desarrollo
npm run build    # Producción
npm run preview  # Vista previa
npm run lint     # Linting
```

### File Structure

```
SpaceApp/
├── public/          # Archivos estáticos
│   ├── iconos/      # Iconos de navegación
│   ├── img/         # Imágenes de la galería
│   └── redes/       # Iconos de redes sociales
├── src/
│   ├── components/  # Componentes React
│   ├── assets/      # Recursos de la aplicación
│   ├── App.jsx      # Componente principal
│   ├── fotos.json   # Datos de las imágenes
│   └── main.jsx     # Punto de entrada
└── package.json     # Dependencias y scripts
```

### Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "styled-components": "^6.1.8",
  "prop-types": "^15.8.1"
}
```

### Dev Dependencies

```json
{
  "vite": "^5.0.8",
  "@vitejs/plugin-react": "^4.2.1",
  "eslint": "^8.55.0",
  "eslint-plugin-react": "^7.33.2"
}
```

---

## Tipos de Cambios

- **Added**: Nuevas funcionalidades
- **Changed**: Cambios en funcionalidades existentes
- **Deprecated**: Funcionalidades que serán removidas
- **Removed**: Funcionalidades removidas
- **Fixed**: Corrección de bugs
- **Security**: Correcciones de seguridad

## Convenciones

### Versionado

- **MAJOR**: Cambios incompatibles con versiones anteriores
- **MINOR**: Nuevas funcionalidades compatibles
- **PATCH**: Correcciones de bugs compatibles

### Fechas

- Formato: YYYY-MM-DD
- Zona horaria: UTC

### Enlaces

- Comparación entre versiones: [v1.0.0...HEAD](https://github.com/usuario/spaceapp/compare/v1.0.0...HEAD)

---

**Nota**: Este changelog se mantiene actualizado con cada release del proyecto.
