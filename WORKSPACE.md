# 📦 EnOffice Web - Monorepo con NPM Workspaces

Este proyecto utiliza **npm workspaces** para gestionar múltiples aplicaciones y una librería compartida.

## 📁 Estructura

```
enofficeweb/
├── _comunes/              # Librería compartida (@enoffice/comunes)
│   ├── components/        # Componentes reutilizables
│   ├── layouts/          # Layouts compartidos
│   ├── services/         # Servicios comunes (auth, API)
│   ├── stores/           # Stores de Pinia
│   ├── types/            # Tipos TypeScript
│   ├── utils/            # Utilidades
│   └── package.json
├── estadistica/          # App de Estadísticas (@enoffice/estadistica)
│   ├── src/
│   └── package.json
├── package.json          # Configuración del workspace (raíz)
└── .npmrc               # Configuración de npm
```

## 🚀 Comandos principales

### Instalación inicial
```bash
# Instalar todas las dependencias (desde la raíz)
npm install
```

### Desarrollo
```bash
# Correr el proyecto de estadística
npm run dev:estadistica

# O desde el workspace directamente
npm run dev --workspace=estadistica
```

### Build
```bash
# Build de estadística
npm run build:estadistica

# O desde el workspace
npm run build --workspace=estadistica
```

### Gestión de dependencias

#### Agregar dependencia a un workspace específico
```bash
# Agregar a estadística
npm install vue-chartjs --workspace=estadistica

# Agregar a _comunes
npm install lodash --workspace=_comunes
```

#### Agregar dependencia a la raíz (dev deps compartidas)
```bash
npm install -D eslint --workspace-root
```

#### Actualizar dependencias
```bash
# Actualizar todas
npm update --workspaces

# Actualizar solo estadística
npm update --workspace=estadistica
```

## 📚 Uso de @enoffice/comunes

La librería compartida está disponible en todos los workspaces.

### Imports básicos
```typescript
// Importar desde el índice principal
import { useAuthStore, notificationService } from '@enoffice/comunes'

// Importar componentes específicos
import BaseButton from '@enoffice/comunes/components/base/BaseButton.vue'

// Importar utilidades
import { formatDate } from '@enoffice/comunes/utils/dates'

// Importar tipos
import type { User } from '@enoffice/comunes/types/usuarios'
```

### Alias de Vite (@common)
También puedes usar el alias `@common` configurado en vite.config.ts:

```typescript
import { useAuthStore } from '@common/stores/auth'
import { formatDate } from '@common/utils/dates'
```

## 🔧 Ventajas del Workspace

### ✅ Hoisting de dependencias
- Las dependencias comunes se instalan una sola vez en la raíz
- Ahorro de espacio en disco
- Instalación más rápida

### ✅ Sincronización automática
- Cambios en `_comunes` se reflejan inmediatamente en `estadistica`
- No necesitas rebuild de `_comunes`
- Hot reload funciona correctamente

### ✅ Type-safety completo
- TypeScript puede resolver tipos entre workspaces
- Autocompletado funciona perfectamente
- Validación de tipos en tiempo real

### ✅ Scripts centralizados
- Ejecuta comandos en múltiples workspaces desde la raíz
- Facilita CI/CD
- Mejor gestión del proyecto

## 🆕 Agregar nuevo proyecto

1. Crear nueva carpeta (ej: `ventas/`)
2. Crear `package.json`:
```json
{
  "name": "@enoffice/ventas",
  "private": true,
  "version": "1.0.0",
  "dependencies": {
    "@enoffice/comunes": "*",
    "vue": "^3.5.13"
  }
}
```

3. Agregar al workspace raíz:
```json
{
  "workspaces": [
    "_comunes",
    "estadistica",
    "ventas"
  ]
}
```

4. Instalar dependencias:
```bash
npm install
```

## 🐛 Troubleshooting

### Conflictos de dependencias
Si hay conflictos de peer dependencies (como devextreme):
```bash
npm install --legacy-peer-deps
```

### Limpiar y reinstalar
```bash
# Borrar node_modules de todos los workspaces
rm -rf node_modules _comunes/node_modules estadistica/node_modules

# Reinstalar
npm install
```

### Problemas de TypeScript
Si TypeScript no encuentra tipos de `@enoffice/comunes`:
1. Verifica que `tsconfig.app.json` incluya `../_comunes/**/*.ts`
2. Reinicia el servidor de TypeScript en tu IDE

## 📝 Notas importantes

- **No instales dependencias directamente en los workspaces**: Usa siempre `--workspace=nombre`
- **El archivo `.npmrc` es importante**: Mantiene `legacy-peer-deps=true` para evitar conflictos
- **_comunes no tiene build**: Se compila junto con los proyectos que lo usan
- **Usa `@enoffice/comunes: "*"`**: El `*` indica que use la versión local del workspace

## 🔗 Referencias

- [NPM Workspaces Docs](https://docs.npmjs.com/cli/v10/using-npm/workspaces)
- [Monorepo Best Practices](https://monorepo.tools/)
