# Mobile Shop - Frontend Test

Una aplicación web para comprar dispositivos móviles, desarrollada con React y TypeScript.

## 🚀 Características

- **Listado de Productos (PLP)**: Vista de productos en formato grid responsivo (máximo 4 por fila)
- **Búsqueda en Tiempo Real**: Filtra productos por marca y modelo instantáneamente
- **Detalles del Producto (PDP)**: Vista detallada con especificaciones completas
- **Sistema de Carrito**: Añade productos al carrito con selección de color y almacenamiento
- **Sistema de Caché**: Los datos del API se almacenan por 1 hora para optimizar rendimiento
- **Diseño Responsivo**: Adaptable a todas las resoluciones de pantalla
- **SPA con Routing**: Navegación fluida sin recargas de página

## 🎨 Paleta de Colores

- **Primary**: `rgb(226, 161, 111)` - Color principal para precios y elementos destacados
- **Background**: `rgb(255, 240, 221)` - Fondo suave y cálido
- **Neutral**: `rgb(209, 211, 212)` - Elementos neutros y bordes
- **Accent**: `rgb(134, 176, 189)` - Header y botones de acción

## 📋 Requisitos Previos

- Node.js 14.x o superior
- npm 6.x o superior

## 🔧 Instalación

1. Clona el repositorio:
```bash
git clone <repository-url>
cd mobile-shop
```

2. Instala las dependencias:
```bash
npm install
```

## 📦 Scripts Disponibles

### `npm start`
Inicia la aplicación en modo desarrollo.
Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### `npm run build`
Compila la aplicación para producción en la carpeta `build`.
Optimiza el código para mejor rendimiento.

### `npm test`
Ejecuta los tests en modo interactivo.

### `npm run lint`
Ejecuta ESLint para verificar la calidad del código.

## 🏗️ Estructura del Proyecto

```
mobile-shop/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.tsx
│   │   │   └── Header.css
│   │   ├── SearchBar/
│   │   │   ├── SearchBar.tsx
│   │   │   └── SearchBar.css
│   │   └── ProductCard/
│   │       ├── ProductCard.tsx
│   │       └── ProductCard.css
│   ├── pages/
│   │   ├── ProductList/
│   │   │   ├── ProductList.tsx
│   │   │   └── ProductList.css
│   │   └── ProductDetail/
│   │       ├── ProductDetail.tsx
│   │       └── ProductDetail.css
│   ├── services/
│   │   └── api.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   └── cartStorage.ts
│   ├── styles/
│   │   └── global.css
│   ├── App.tsx
│   └── index.tsx
├── package.json
├── tsconfig.json
└── README.md
```

## 🔌 Integración con API

La aplicación consume la siguiente API:

**Base URL**: `https://itx-frontend-test.onrender.com/api`

### Endpoints utilizados:

- `GET /product` - Lista todos los productos
- `GET /product/:id` - Obtiene detalles de un producto específico
- `POST /cart` - Añade un producto al carrito

## 💾 Sistema de Caché

Los datos del API se almacenan en memoria con las siguientes características:
- **Duración**: 1 hora
- **Validación**: Automática al realizar nuevas peticiones
- **Implementación**: En el servicio `apiService` con Map de JavaScript

## 🛒 Gestión del Carrito

- El contador del carrito se persiste en `localStorage`
- Se actualiza automáticamente al añadir productos
- Visible en todas las vistas en el header

## 🎯 Funcionalidades Implementadas

### Página de Listado de Productos
- ✅ Grid responsivo (4-3-2-1 columnas según resolución)
- ✅ Búsqueda en tiempo real
- ✅ Navegación a detalles al hacer clic en producto
- ✅ Visualización de imagen, marca, modelo y precio

### Página de Detalles
- ✅ Layout en dos columnas (imagen | detalles)
- ✅ Especificaciones técnicas completas
- ✅ Selectores de color y almacenamiento
- ✅ Botón "Add to Cart" con validación
- ✅ Link de retorno a la lista de productos
- ✅ Feedback visual al añadir al carrito

### Header
- ✅ Logo/título enlazado a home
- ✅ Breadcrumbs con navegación
- ✅ Contador de carrito persistente

## 🧪 Testing

Los tests incluyen:
- Tests unitarios de componentes
- Tests de integración de la API
- Tests del sistema de caché
- Tests de navegación

Para ejecutar tests:
```bash
npm test
```

## 🚀 Deployment

Para desplegar en producción:

```bash
npm run build
```

Los archivos optimizados estarán en la carpeta `build/`.

## 🛠️ Tecnologías Utilizadas

- **React 18** - Library UI
- **TypeScript** - Tipado estático
- **React Router DOM** - Enrutamiento SPA
- **CSS3** - Estilos personalizados
- **Fetch API** - Comunicación con backend

## 📱 Responsive Design

La aplicación es completamente responsiva:
- **Desktop** (>1200px): 4 productos por fila
- **Tablet** (900-1200px): 3 productos por fila
- **Tablet Small** (600-900px): 2 productos por fila
- **Mobile** (<600px): 1 producto por fila

## 🔍 Características Adicionales

- **Animaciones suaves** en transiciones y hover states
- **Lazy loading** de imágenes
- **Estados de carga** con spinners
- **Manejo de errores** con mensajes informativos
- **UX optimizada** con feedback visual

## 👤 Autor

Desarrollado como prueba técnica frontend.

## 📄 Licencia

Este proyecto es parte de una prueba técnica.
