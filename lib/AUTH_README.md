# Sistema de Autenticación

Sistema de autenticación mejorado con caché de datos del usuario y validación mediante API.

## 🔐 Arquitectura

### Token vs Datos del Usuario

**Token (Cookie HttpOnly):**

- Duración: 7 días
- Almacenado en cookie segura (httpOnly, secure en producción)
- Usado solo para autenticación

**Datos del Usuario (Caché en Servidor):**

- Duración: 1 hora
- Almacenado en memoria del servidor
- Se refresca automáticamente al expirar
- Obtenido de la API externa `/auth/me`

## 📁 Archivos Principales

### API Routes

**`/app/api/auth/login/route.ts`**

- Login del usuario
- Guarda token en cookie (7 días)
- Cachea datos del usuario (1 hora)

**`/app/api/auth/register/route.ts`**

- Registro de usuario
- Guarda token en cookie (7 días)
- Cachea datos del usuario (1 hora)

**`/app/api/auth/me/route.ts`**

- Obtiene datos del usuario autenticado
- Verifica caché primero (1 hora)
- Si expiró, obtiene de API externa
- Si token es inválido, limpia cookie y caché

**`/app/api/auth/logout/route.ts`**

- Cierra sesión del usuario
- Elimina cookie del token
- Limpia caché del usuario

### Librerías

**`/lib/user-cache.ts`**

- Sistema de caché en memoria
- TTL: 1 hora (3600000 ms)
- Funciones: `getCachedUser`, `setCachedUser`, `clearCachedUser`

**`/lib/auth.ts`**

- Función `getUser()` - Obtiene usuario desde servidor
- Función `isAuthenticated()` - Verifica si está autenticado
- Se usa en Server Components

**`/hooks/useAuth.ts`**

- Hook de React para Client Components
- Estado del usuario, loading, errores
- Funciones: `refetch()`, `logout()`

### Middleware

**`/app/middleware.ts`**

- Verifica existencia del token
- Redirige a login si no está autenticado
- Redirige a home si está autenticado y visita login/register
- NO decodifica el token (se hace en el endpoint /me)

## 🔄 Flujo de Autenticación

### Login/Register

1. Usuario envía credenciales
2. API externa valida y retorna `{ token, user }`
3. Token se guarda en cookie (7 días)
4. Datos del usuario se cachean en servidor (1 hora)
5. Cliente recibe respuesta exitosa

### Obtener Usuario

**En Server Components:**

```tsx
import { getUser } from "@/lib/auth";

export default async function Page() {
  const user = await getUser();

  if (!user) {
    return <div>No autenticado</div>;
  }

  return <div>Hola {user.name}</div>;
}
```

**En Client Components:**

```tsx
"use client";

import { useAuth } from "@/hooks/useAuth";

export default function MyComponent() {
  const { user, isLoading, error, logout } = useAuth();

  if (isLoading) return <div>Cargando...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!user) return <div>No autenticado</div>;

  return (
    <div>
      <p>Hola {user.name}</p>
      <button onClick={logout}>Cerrar Sesión</button>
    </div>
  );
}
```

### Verificación del Usuario

1. Cliente/Servidor llama a `/api/auth/me`
2. Endpoint verifica si hay token en cookie
3. Busca en caché del servidor
4. **Si hay caché válido** (< 1 hora): retorna datos cacheados
5. **Si no hay caché o expiró**:
   - Llama a API externa con `GET /auth/me`
   - Cachea la respuesta (1 hora)
   - Retorna datos frescos
6. **Si el token es inválido**:
   - API retorna 401
   - Limpia cookie y caché
   - Cliente redirige a login

### Logout

1. Cliente llama a `/api/auth/logout`
2. Servidor elimina cookie del token
3. Servidor limpia caché del usuario
4. Cliente redirige a login

## ⚙️ Configuración

### Variables de Entorno

```env
# API Backend
NEXT_PUBLIC_API_URL=https://api.therasound.com

# Base URL del frontend (para SSR)
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# Secret para JWT (mismo que la API)
JWT_SECRET=tu-secret-super-seguro
```

### Rutas Públicas

Modificar en `/app/middleware.ts`:

```typescript
const PUBLIC_ROUTES = ["/login", "/register", "/about"];
const AUTH_ROUTES = ["/login", "/register"]; // Redirige a home si ya está autenticado
```

## 🔒 Seguridad

- ✅ Token en cookie `httpOnly` (no accesible por JavaScript)
- ✅ Cookie `secure` en producción (solo HTTPS)
- ✅ Cookie `sameSite: lax` (protección CSRF)
- ✅ Caché solo en servidor (nunca en cliente)
- ✅ Validación de token en cada request a `/me`
- ✅ Limpieza automática de caché y cookies al expirar

## 📊 Tiempos

| Recurso        | Duración | Ubicación         | Refresco       |
| -------------- | -------- | ----------------- | -------------- |
| Token          | 7 días   | Cookie (HttpOnly) | No se refresca |
| Datos Usuario  | 1 hora   | Caché Servidor    | Automático     |
| Sesión Cliente | Manual   | useAuth hook      | `refetch()`    |

## 🔧 Mantenimiento

### Limpiar toda la caché

```typescript
import { clearAllCache } from "@/lib/user-cache";

// En algún endpoint o función administrativa
clearAllCache();
```

### Refrescar datos manualmente

```tsx
"use client";

import { useAuth } from "@/hooks/useAuth";

function MyComponent() {
  const { refetch } = useAuth();

  return <button onClick={refetch}>Refrescar datos</button>;
}
```

## ⚠️ Notas Importantes

1. **Caché en memoria**: Se pierde al reiniciar el servidor
2. **Escalabilidad**: Para múltiples servidores, usar Redis
3. **Token Refresh**: El token NO se refresca automáticamente (7 días fijos)
4. **API Externa**: Debe tener endpoint `GET /auth/me` con header `Authorization: Bearer {token}`
