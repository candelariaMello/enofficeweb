# Sistema de Pedidos - ENSEI SOFTWARE

Sistema de pedidos tipo e-commerce interno (vendedor a casa central) desarrollado con Vue.js 3 y Tailwind CSS.

## Características

- 📦 Navegación por categorías y productos
- 🛒 Carrito de compras
- 🎨 Selección de colores por producto
- 📋 Checkout completo con datos del cliente
- 📱 Generación automática de mensaje WhatsApp
- 🎯 Diseño moderno con glassmorphism
- 🔄 Drawer de navegación

## Instalación

1. Desde la raíz del monorepo, instalar dependencias:
```bash
npm install
```

2. Iniciar el proyecto:
```bash
cd pedidos
npm run dev
```

El proyecto estará disponible en: `http://localhost:5174`

## Estructura

```
pedidos/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.vue
│   │   │   └── Drawer.vue
│   ├── stores/
│   │   └── cart.js
│   ├── views/
│   │   ├── Categorias.vue
│   │   ├── Productos.vue
│   │   ├── Carrito.vue
│   │   ├── Checkout.vue
│   │   └── Confirmacion.vue
│   ├── utils/
│   │   └── data.js
│   ├── router/
│   │   └── index.js
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Uso

### Personalizar datos

1. **Categorías y productos**: Editar `/src/utils/data.js`
2. **Número de WhatsApp**: Editar línea 73 de `/src/views/Confirmacion.vue`
3. **Información del drawer**: Editar `/src/components/layout/Drawer.vue`

### Flujo de pedido

1. Usuario selecciona categoría
2. Selecciona productos y colores
3. Agrega al carrito
4. Completa formulario de checkout
5. Finaliza pedido
6. Se genera mensaje de WhatsApp automáticamente

## Estilos

El proyecto utiliza los estilos compartidos de `comunes` con:
- Paleta de colores azul marino
- Componentes base (botones, inputs, etc.)
- Preset de Tailwind compartido
