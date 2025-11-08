# Migración a MongoDB - Instrucciones

## ✅ Migración Completada

Tu proyecto ha sido migrado de Firebase Firestore a MongoDB.

## 📋 Pasos para configurar MongoDB

### Opción 1: MongoDB Atlas (Recomendado - Gratis)

1. **Crear cuenta en MongoDB Atlas**

   - Ve a https://www.mongodb.com/cloud/atlas/register
   - Crea una cuenta gratuita

2. **Crear un Cluster**

   - Selecciona el tier gratuito (M0)
   - Elige la región más cercana
   - Click en "Create Cluster"

3. **Configurar acceso**

   - Ve a "Database Access" → "Add New Database User"
   - Crea un usuario con contraseña
   - Guarda las credenciales

   - Ve a "Network Access" → "Add IP Address"
   - Selecciona "Allow Access from Anywhere" (0.0.0.0/0)

4. **Obtener la connection string**

   - Click en "Connect" en tu cluster
   - Selecciona "Connect your application"
   - Copia la connection string
   - Reemplaza `<username>` y `<password>` con tus credenciales

5. **Configurar en tu proyecto**
   - Abre `.env.local`
   - Reemplaza `MONGODB_URI` con tu connection string:
   ```
   MONGODB_URI=mongodb+srv://usuario:contraseña@cluster0.xxxxx.mongodb.net/quiz-app?retryWrites=true&w=majority
   ```

### Opción 2: MongoDB Local

1. **Instalar MongoDB Community**

   - Descarga desde https://www.mongodb.com/try/download/community
   - Instala MongoDB en tu máquina

2. **Iniciar MongoDB**

   ```bash
   mongod
   ```

3. **Configurar en tu proyecto**
   - Abre `.env.local`
   - Usa la connection string local:
   ```
   MONGODB_URI=mongodb://localhost:27017/quiz-app
   ```

## 🚀 Probar localmente

```bash
# Asegúrate de tener configurado MONGODB_URI en .env.local
pnpm dev
```

Visita http://localhost:9002

## 📦 Desplegar a Vercel con MongoDB

1. **Instalar Vercel CLI**

   ```bash
   npm i -g vercel
   ```

2. **Configurar variables de entorno en Vercel**

   ```bash
   vercel env add MONGODB_URI
   ```

   Pega tu MongoDB URI cuando te lo pida

3. **Desplegar**
   ```bash
   vercel
   ```

O desde el dashboard de Vercel:

- Settings → Environment Variables
- Agrega `MONGODB_URI` con tu connection string

## 📝 Cambios realizados

### Archivos creados:

- `src/lib/mongodb/connection.ts` - Conexión a MongoDB
- `src/lib/mongodb/models.ts` - Modelo de QuizResult
- `src/lib/mongodb/global.d.ts` - Tipos TypeScript
- `src/app/api/scores/route.ts` - API endpoints
- `.env.local` - Variables de entorno

### Archivos modificados:

- `src/app/actions.ts` - Ahora usa MongoDB
- `src/components/dashboard-table.tsx` - Usa fetch API en lugar de Firebase

### Puedes eliminar (opcional):

- Toda la carpeta `src/firebase/` si ya no la necesitas
- Referencias a Firebase en `package.json`
- `firebase.rules` y `apphosting.yaml`

## 🔧 Estructura de datos

El modelo `QuizResult` en MongoDB tiene:

```typescript
{
  playerName: string; // 1-30 caracteres
  score: number; // 0-10
  timeTaken: number; // milisegundos
  submissionDate: Date; // Fecha automática
}
```

## ✨ Ventajas de MongoDB

- ✅ **Más flexible** - Esquemas dinámicos
- ✅ **Escalable** - Maneja millones de documentos
- ✅ **Atlas gratis** - 512MB de almacenamiento
- ✅ **Aggregation framework** - Consultas complejas
- ✅ **Índices optimizados** - Ya configurados para el leaderboard
