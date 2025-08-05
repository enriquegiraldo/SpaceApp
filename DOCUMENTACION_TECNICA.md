# Documentación Técnica - SpaceApp

## 📋 Índice

1. [Arquitectura del Proyecto](#arquitectura-del-proyecto)
2. [Gestión de Estado](#gestión-de-estado)
3. [Componentes y Props](#componentes-y-props)
4. [Sistema de Filtros](#sistema-de-filtros)
5. [Estilos y Theming](#estilos-y-theming)
6. [Optimizaciones de Rendimiento](#optimizaciones-de-rendimiento)
7. [Configuración de Build](#configuración-de-build)
8. [Testing y Quality Assurance](#testing-y-quality-assurance)

## 🏗️ Arquitectura del Proyecto

### Estructura de Componentes

```
App.jsx (Componente Raíz)
├── Cabecera
│   └── CampoTexto (Búsqueda)
├── BarraLateral
│   └── ItemNavegacion (Múltiples instancias)
├── Banner
├── Galeria
│   ├── Tags (Sistema de filtros)
│   ├── Image (Múltiples instancias)
│   └── Populares
├── ModalZoom
└── Pie
```

### Flujo de Datos

```mermaid
graph TD
    A[fotos.json] --> B[App.jsx]
    B --> C[useState - fotosDeGaleria]
    C --> D[useEffect - Filtrado]
    D --> E[imagenesFiltradas]
    E --> F[Galeria Component]
    F --> G[Image Components]
    G --> H[ModalZoom]
    H --> I[alAltenerarFavorito]
    I --> C
```

### Tecnologías y Versiones

| Tecnología        | Versión | Propósito               |
| ----------------- | ------- | ----------------------- |
| React             | 18.2.0  | Framework principal     |
| React DOM         | 18.2.0  | Renderizado en DOM      |
| Vite              | 5.0.8   | Build tool y dev server |
| Styled Components | 6.1.8   | CSS-in-JS               |
| PropTypes         | 15.8.1  | Validación de tipos     |
| ESLint            | 8.55.0  | Linting de código       |

## 🎯 Gestión de Estado

### Estados Principales en App.jsx

```javascript
// Estados de la aplicación
const [fotosDeGaleria, setFotosDeGaleria] = useState(fotos);
const [fotoSeleccionada, setFotoSeleccionada] = useState(null);
const [terminoDeBusqueda, setTerminoDeBusqueda] = useState("");
const [tagSeleccionado, setTagSeleccionado] = useState(0);
const [imagenesFiltradas, setImagenesFiltradas] = useState([]);
```

### Lógica de Filtrado

```javascript
useEffect(() => {
  const filtradas = fotos.filter((img) => {
    const coincideTexto = img.titulo
      .toLowerCase()
      .includes(terminoDeBusqueda.toLowerCase());
    const coincideTag = tagSeleccionado === 0 || img.tagId === tagSeleccionado;
    return coincideTexto && coincideTag;
  });
  setImagenesFiltradas(filtradas);
}, [terminoDeBusqueda, tagSeleccionado]);
```

### Gestión de Favoritos

```javascript
const alAltenerarFavorito = (foto) => {
  if (foto.id === fotoSeleccionada?.id) {
    setFotoSeleccionada({
      ...fotoSeleccionada,
      favorita: !foto.favorita
    });
  }
  setFotosDeGaleria(
    fotosDeGaleria.map((fotoDeGaleria) => ({
      ...fotoDeGaleria,
      favorita:
        fotoDeGaleria.id === foto.id ? !foto.favorita : fotoDeGaleria.favorita
    }))
  );
};
```

## 🧩 Componentes y Props

### App.jsx - Componente Principal

**Props que recibe**: Ninguna (componente raíz)

**Props que pasa**:

- `terminoDeBusqueda`, `setTerminoDeBusqueda` → Cabecera
- `fotos`, `alSeleccionarFoto`, `alAltenerarFavorito` → Galeria
- `tags`, `tagSeleccionado`, `setTagSeleccionado` → Galeria
- `foto`, `alCerrar`, `alAltenerarFavorito` → ModalZoom

### Galeria - Componente de Galería

**Props que recibe**:

```javascript
Galeria.propTypes = {
  fotos: PropTypes.array.isRequired,
  alSeleccionarFoto: PropTypes.func.isRequired,
  alAltenerarFavorito: PropTypes.func.isRequired,
  imagenes: PropTypes.array.isRequired,
  tags: PropTypes.array.isRequired,
  tagSeleccionado: PropTypes.number.isRequired,
  setTagSeleccionado: PropTypes.func.isRequired
};
```

**Funcionalidades**:

- Renderizado de grid de imágenes
- Integración con sistema de tags
- Gestión de eventos de clic
- Renderizado de sección de populares

### ModalZoom - Modal de Zoom

**Props que recibe**:

```javascript
ModalZoom.propTypes = {
  foto: PropTypes.object,
  alCerrar: PropTypes.func.isRequired,
  alAltenerarFavorito: PropTypes.func.isRequired
};
```

**Funcionalidades**:

- Visualización ampliada de imagen
- Botón de cierre
- Overlay con click para cerrar
- Funcionalidad de favoritos integrada

### BarraLateral - Navegación

**Props que recibe**: Ninguna (datos estáticos)

**Funcionalidades**:

- Navegación por categorías
- Estados activos/inactivos
- Iconos dinámicos según estado

## 🔍 Sistema de Filtros

### Estructura de Datos

**fotos.json**:

```json
{
  "titulo": "Nombre de la imagen",
  "fuente": "Alura Space",
  "path": "/img/galeria/foto-1.png",
  "id": "1",
  "tagId": 2
}
```

**tags.json**:

```json
{
  "id": 0,
  "titulo": "Todas"
}
```

### Lógica de Filtrado

1. **Filtrado por texto**: Búsqueda en tiempo real en el título
2. **Filtrado por tags**: Categorización por tagId
3. **Combinación**: Ambos filtros aplicados simultáneamente
4. **Reset automático**: Limpieza al cambiar categoría

### Implementación

```javascript
// Filtrado combinado
const filtradas = fotos.filter((img) => {
  const coincideTexto = img.titulo
    .toLowerCase()
    .includes(terminoDeBusqueda.toLowerCase());
  const coincideTag = tagSeleccionado === 0 || img.tagId === tagSeleccionado;
  return coincideTexto && coincideTag;
});
```

## 🎨 Estilos y Theming

### Styled Components

**Configuración global**:

```javascript
// GlobalStyles/index.jsx
const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: 'GandhiSans', sans-serif;
  }
`;
```

**Gradiente de fondo**:

```javascript
const FondoGradiente = styled.div`
  background: linear-gradient(
    175deg,
    #041833 4.16%,
    #04244f 48%,
    #154580 96.76%
  );
  width: 100%;
  min-height: 100vh;
  padding: 24px 0;
`;
```

### Responsive Design

**Breakpoints**:

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

**Layout adaptativo**:

```javascript
const MainContainer = styled.main`
  display: flex;
  gap: 24px;
  margin-top: 32px;

  @media (max-width: 1024px) {
    flex-direction: column;
    gap: 32px;
  }
`;
```

### Tipografía

**Fuentes utilizadas**:

- GandhiSans-Regular.otf
- GandhiSans-Bold.otf

**Implementación**:

```css
@font-face {
  font-family: "GandhiSans";
  src: url("./fonts/GandhiSans-Regular.otf") format("opentype");
  font-weight: normal;
}

@font-face {
  font-family: "GandhiSans";
  src: url("./fonts/GandhiSans-Bold.otf") format("opentype");
  font-weight: bold;
}
```

## ⚡ Optimizaciones de Rendimiento

### React Hooks Optimization

**useEffect con dependencias específicas**:

```javascript
useEffect(() => {
  // Lógica de filtrado
}, [terminoDeBusqueda, tagSeleccionado]);
```

**Estado local vs global**:

- Estado global: fotosDeGaleria, fotoSeleccionada
- Estado local: terminoDeBusqueda, tagSeleccionado

### Component Optimization

**Re-renderizado controlado**:

- Props específicas para evitar re-renders innecesarios
- Funciones memoizadas cuando es necesario
- Estados locales para componentes independientes

### Asset Optimization

**Imágenes**:

- Formato PNG optimizado
- Estructura organizada por categorías
- Lazy loading implementado

**Iconos**:

- Estados activo/inactivo pre-renderizados
- Formato PNG para compatibilidad

## 🔧 Configuración de Build

### Vite Configuration

**vite.config.js**:

```javascript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()]
});
```

**Características**:

- Hot Module Replacement (HMR)
- Build optimizado para producción
- Code splitting automático
- Minificación de assets

### Scripts de Build

**package.json scripts**:

```json
{
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0"
}
```

### ESLint Configuration

**Reglas aplicadas**:

- React hooks rules
- React refresh rules
- Unused disable directives
- Max warnings: 0

## 🧪 Testing y Quality Assurance

### Code Quality

**ESLint Rules**:

- `eslint-plugin-react`: Reglas específicas de React
- `eslint-plugin-react-hooks`: Reglas para hooks
- `eslint-plugin-react-refresh`: Reglas para hot reload

**PropTypes Validation**:

```javascript
import PropTypes from "prop-types";

Component.propTypes = {
  prop: PropTypes.string.isRequired,
  optionalProp: PropTypes.number
};
```

### Performance Metrics

**Core Web Vitals**:

- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1

**Optimizaciones implementadas**:

- Lazy loading de imágenes
- Code splitting automático
- Minificación de CSS y JS
- Optimización de assets

### Browser Compatibility

**Navegadores soportados**:

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Polyfills incluidos**:

- React 18 features
- Modern CSS features
- ES6+ syntax

## 📊 Métricas y Analytics

### Performance Monitoring

**Métricas clave**:

- Tiempo de carga inicial
- Tiempo de respuesta de filtros
- Uso de memoria
- Tiempo de renderizado de componentes

### User Experience Metrics

**Interacciones principales**:

- Clicks en imágenes (zoom)
- Uso de filtros por tags
- Búsquedas por texto
- Toggle de favoritos

## 🔒 Seguridad

### Best Practices Implementadas

**XSS Prevention**:

- Sanitización de inputs
- PropTypes validation
- React's built-in XSS protection

**Asset Security**:

- Rutas relativas para assets
- Validación de tipos de archivo
- Sanitización de URLs

## 📈 Escalabilidad

### Arquitectura Escalable

**Componentes modulares**:

- Reutilización de componentes
- Props bien definidas
- Separación de responsabilidades

**Estado centralizado**:

- Gestión de estado en App.jsx
- Props drilling controlado
- Funciones de actualización claras

### Extensibilidad

**Fácil agregado de features**:

- Sistema de tags extensible
- Estructura de datos flexible
- Componentes independientes

**Mantenibilidad**:

- Código bien documentado
- Estructura clara
- Convenciones consistentes

---

_Documentación técnica actualizada para SpaceApp v1.0.0_
