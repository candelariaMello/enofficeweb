# Estructura de _comunes

Esta carpeta contiene todos los recursos compartidos entre proyectos (estadística, ventas, etc.).

## 📁 Estructura de carpetas

```
_comunes/
├── assets/
│   ├── logo.png                    # Logo compartido
│   └── styles/
│       ├── index.css              # Archivo principal de estilos
│       ├── variables.css          # Variables CSS (colores, spacing, etc.)
│       └── base.css               # Clases base y utilidades
├── components/
│   ├── base/                      # Componentes base reutilizables
│   │   ├── BaseButton.vue
│   │   ├── BaseInput.vue
│   │   ├── BaseModal.vue
│   │   ├── BaseSelect.vue
│   │   ├── BaseTable.vue
│   │   ├── BaseTextarea.vue
│   │   ├── BaseCheckbox.vue
│   │   ├── BaseChip.vue
│   │   └── index.ts               # Exportaciones centralizadas
│   ├── usuario/
│   │   └── CambiarPasswordModal.vue
│   └── Modal.vue                  # Modal genérico
├── layouts/
│   └── DefaultLayout.vue          # Layout principal compartido
├── views/
│   └── pages/
│       └── NotFound.vue           # Página 404 compartida
├── stores/
│   └── auth.ts                    # Store de autenticación
├── services/
│   ├── auth.service.ts            # Servicio de autenticación
│   ├── notification.service.ts    # Servicio de notificaciones
│   └── usuarios.service.ts        # Servicio de usuarios
├── types/
│   ├── auth.ts                    # Tipos de autenticación
│   └── usuarios.ts                # Tipos de usuarios
├── utils/
│   ├── api-url.ts                 # URLs de API
│   ├── axios.ts                   # Configuración de Axios
│   ├── dates.ts                   # Utilidades de fechas
│   └── dialog.ts                  # Utilidades de diálogos
├── plugins/
│   └── components.ts              # Plugin para auto-registrar componentes
└── index.ts                       # Exportaciones principales
```

## 🚀 Cómo usar en un proyecto

### 1. Configuración en vite.config.ts
```typescript
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@common': path.resolve(__dirname, '../_comunes')
    }
  }
})
```

### 2. Configuración en tsconfig.app.json
```json
{
  "include": [
    "src/**/*",
    "../_comunes/**/*.ts",
    "../_comunes/**/*.vue"
  ],
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "@common/*": ["../_comunes/*"]
    }
  }
}
```

### 3. Configuración en main.ts
```typescript
import '@common/assets/styles/index.css'
import registerComponents from '@common/plugins/components'

const app = createApp(App)
app.use(registerComponents)
```

## 📦 Características

### ✅ Componentes auto-registrados
No necesitas importar los componentes base, están disponibles globalmente:
```vue
<template>
  <BaseButton variant="primary">Click me</BaseButton>
  <BaseInput v-model="value" />
</template>
```

### ✅ Layouts compartidos
```vue
<template>
  <CommonDefaultLayout>
    <slot />
  </CommonDefaultLayout>
</template>

<script setup>
import CommonDefaultLayout from '@common/layouts/DefaultLayout.vue'
</script>
```

### ✅ Páginas comunes
```vue
<template>
  <CommonNotFound />
</template>

<script setup>
import CommonNotFound from '@common/views/pages/NotFound.vue'
</script>
```

### ✅ Variables CSS unificadas
```css
/* Usar variables CSS comunes */
.my-component {
  background-color: var(--color-primary);
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}
```

### ✅ Importaciones simplificadas
```typescript
// Importar desde el índice principal
import { useAuthStore, BaseButton, notificationService } from '@common'

// O importaciones específicas
import { useAuthStore } from '@common/stores/auth'
import NotFound from '@common/views/pages/NotFound.vue'
```

## 🎯 Próximos pasos sugeridos

1. **Configurar el proyecto "ventas"** con la misma estructura
2. **Añadir más componentes comunes** (DatePicker, DataTable, etc.)
3. **Crear themes** personalizables por proyecto
4. **Añadir utilidades de validación** compartidas
5. **Configurar un build process** para optimización

## 📝 Notas importantes

- Los errores de TypeScript en `_comunes` son normales (no tiene package.json)
- Cada proyecto debe tener Font Awesome importado individualmente
- Las rutas específicas del sidebar se deben personalizar por proyecto
- Los servicios que usan API específicas deben adaptarse por proyecto
