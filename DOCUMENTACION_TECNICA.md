# Documentación Técnica - SpaceApp

## 📋 Índice

1. [Arquitectura del Proyecto](#arquitectura-del-proyecto)
2. [Componentes Detallados](#componentes-detallados)
3. [Gestión de Estado](#gestión-de-estado)
4. [Estilos y Theming](#estilos-y-theming)
5. [Patrones de Desarrollo](#patrones-de-desarrollo)
6. [Optimizaciones](#optimizaciones)
7. [Testing](#testing)
8. [Deployment](#deployment)

## 🏗️ Arquitectura del Proyecto

### Estructura de Carpetas

```
src/
├── components/           # Componentes reutilizables
│   ├── Banner/          # Banner principal
│   ├── BarraLateral/    # Navegación lateral
│   ├── BotonIcono/      # Botones con iconos
│   ├── Cabecera/        # Header de la aplicación
│   ├── CampoTexto/      # Campos de entrada
│   ├── Galeria/         # Galería principal
│   ├── GlobalStyles/    # Estilos globales
│   ├── ModalZoom/       # Modal de zoom
│   └── Titulo/          # Componentes de título
├── assets/              # Recursos estáticos
├── App.jsx             # Componente raíz
├── fotos.json          # Datos de imágenes
└── main.jsx            # Punto de entrada
```

### Flujo de Datos

```
main.jsx → App.jsx → Componentes Hijos
                    ↓
              Estado Global (useState)
                    ↓
              Props → Componentes
```

## 🧩 Componentes Detallados

### App.jsx - Componente Principal

**Responsabilidades:**

- Layout principal de la aplicación
- Gestión del estado del modal
- Configuración del gradiente de fondo
- Responsive design

**Props:** No recibe props externos

**Estado:**

```javascript
const [fotoSeleccionada, setFotoSeleccionada] = useState(null);
```

**Estilos Principales:**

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

### Galeria - Componente de Galería

**Responsabilidades:**

- Renderizado de grid de imágenes
- Integración con sistema de tags
- Gestión de eventos de zoom
- Sección de populares

**Props:**

```javascript
Galeria.propTypes = {
  fotos: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      titulo: PropTypes.string.isRequired,
      fuente: PropTypes.string.isRequired,
      path: PropTypes.string.isRequired,
      tagId: PropTypes.number.isRequired
    })
  ).isRequired,
  alSeleccionarFoto: PropTypes.func.isRequired
};
```

**Estructura de Datos:**

```javascript
// Ejemplo de objeto foto
{
  "titulo": "Gran Nube de Magallanes",
  "fuente": "Alura Space",
  "path": "/img/galeria/foto-1.png",
  "id": "1",
  "tagId": 2
}
```

### BarraLateral - Navegación

**Responsabilidades:**

- Menú de navegación lateral
- Estados activos/inactivos
- Responsive behavior

**Componentes Hijos:**

- `ItemNavegacion`: Elementos individuales del menú

**Estilos Responsivos:**

```javascript
const BarraLateralContainer = styled.aside`
  width: 240px;
  position: sticky;
  top: 100px;
  height: fit-content;

  @media (max-width: 1024px) {
    width: 100%;
    position: relative;
    top: 0;
  }
`;
```

### ModalZoom - Modal de Zoom

**Responsabilidades:**

- Visualización ampliada de imágenes
- Overlay oscuro
- Botón de cierre
- Gestión de eventos

**Props:**

```javascript
ModalZoom.propTypes = {
  foto: PropTypes.object
};
```

**Características:**

- Usa `<dialog>` nativo para accesibilidad
- Overlay con `rgba(0,0,0,.7)`
- Posicionamiento absoluto centrado

## 🔄 Gestión de Estado

### Estado Local (useState)

```javascript
// En App.jsx
const [fotoSeleccionada, setFotoSeleccionada] = useState(null);
```

### Flujo de Datos

1. **Datos Estáticos**: `fotos.json` → `App.jsx` → `Galeria`
2. **Interacciones**: `Galeria` → `App.jsx` → `ModalZoom`
3. **Navegación**: `BarraLateral` → Estados locales

### Patrones de Estado

- **Estado Elevado**: Modal state en App.jsx
- **Props Drilling**: Datos pasados por props
- **Event Handlers**: Funciones pasadas como props

## 🎨 Estilos y Theming

### Styled Components

```javascript
// Ejemplo de componente estilizado
const Container = styled.div`
  display: flex;
  gap: 24px;
  margin-top: 32px;

  @media (max-width: 1024px) {
    flex-direction: column;
    gap: 32px;
  }
`;
```

### Variables de Color

```javascript
// Paleta de colores espacial
const colors = {
  primary: "#041833",
  secondary: "#04244F",
  accent: "#154580",
  overlay: "rgba(0,0,0,.7)"
};
```

### Responsive Breakpoints

```javascript
// Breakpoints utilizados
const breakpoints = {
  mobile: "768px",
  tablet: "1024px",
  desktop: "1440px"
};
```

## 🏭 Patrones de Desarrollo

### Componentes Funcionales

```javascript
const Componente = ({ prop1, prop2, onEvent }) => {
  return <Container>{/* JSX */}</Container>;
};
```

### PropTypes

```javascript
Componente.propTypes = {
  prop1: PropTypes.string.isRequired,
  prop2: PropTypes.number,
  onEvent: PropTypes.func.isRequired
};
```

### Event Handlers

```javascript
const handleClick = (data) => {
  // Lógica del evento
  onEvent(data);
};
```

## ⚡ Optimizaciones

### Performance

- **Lazy Loading**: Imágenes cargadas bajo demanda
- **Memoización**: React.memo para componentes pesados
- **Code Splitting**: Vite para división de código

### SEO

- **Meta Tags**: Configurados en index.html
- **Semantic HTML**: Uso de elementos semánticos
- **Alt Text**: Imágenes con texto alternativo

### Accesibilidad

- **ARIA Labels**: Etiquetas para screen readers
- **Keyboard Navigation**: Navegación por teclado
- **Focus Management**: Gestión del foco en modales

## 🧪 Testing

### Estrategia de Testing

```javascript
// Ejemplo de test unitario
describe("Galeria Component", () => {
  it("should render images correctly", () => {
    // Test implementation
  });

  it("should handle zoom events", () => {
    // Test implementation
  });
});
```

### Herramientas Recomendadas

- **Jest**: Framework de testing
- **React Testing Library**: Testing de componentes
- **Cypress**: Testing E2E

## 🚀 Deployment

### Build de Producción

```bash
npm run build
```

### Optimizaciones de Build

- **Minificación**: Código y CSS optimizados
- **Tree Shaking**: Eliminación de código no usado
- **Asset Optimization**: Imágenes optimizadas

### Configuración de Servidor

```javascript
// vite.config.js
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist",
    sourcemap: false,
    minify: "terser"
  }
});
```

## 📊 Métricas y Monitoreo

### Performance Metrics

- **First Contentful Paint (FCP)**
- **Largest Contentful Paint (LCP)**
- **Cumulative Layout Shift (CLS)**

### Analytics

- **Google Analytics**: Tracking de usuarios
- **Error Tracking**: Monitoreo de errores
- **Performance Monitoring**: Métricas de rendimiento

## 🔧 Configuración de Desarrollo

### ESLint

```json
{
  "extends": [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended"
  ]
}
```

### Prettier

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2
}
```

### Git Hooks

```json
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged"
    }
  }
}
```

## 📚 Recursos Adicionales

### Documentación

- [React Documentation](https://reactjs.org/docs/)
- [Styled Components](https://styled-components.com/docs/)
- [Vite Documentation](https://vitejs.dev/guide/)

### Herramientas

- [React Developer Tools](https://chrome.google.com/webstore/detail/react-developer-tools/)
- [Styled Components DevTools](https://github.com/styled-components/babel-plugin-styled-components)

---

**Nota**: Esta documentación técnica debe mantenerse actualizada con cada cambio significativo en el código.
