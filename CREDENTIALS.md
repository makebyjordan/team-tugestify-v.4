# Credenciales Evolvance.es

## Base de Datos PostgreSQL (Producción)

```
Host: localhost (o IP del servidor)
Puerto: 5432
Base de datos: evolvance_production
Usuario: evolvance_user
Contraseña: Evolvance2024Prod
```

### DATABASE_URL para .env:
```
DATABASE_URL="postgresql://evolvance_user:Evolvance2024Prod@localhost:5432/evolvance_production?schema=public"
```

## Base de Datos PostgreSQL (Local/Desarrollo)

```
Host: localhost
Puerto: 5432
Base de datos: evolvance_local
Usuario: evolvance_user
Contraseña: Evolvance2024Local
```

### DATABASE_URL para .env:
```
DATABASE_URL="postgresql://evolvance_user:Evolvance2024Local@localhost:5432/evolvance_local?schema=public"
```

## Firebase (Legacy - ya migrado a Prisma)

```
Project ID: evol-vance-landing2
API Key: AIzaSyAE_3XYQsROWwLxmpzUYcjl96FB2JLVFcc
Auth Domain: evol-vance-landing2.firebaseapp.com
Storage Bucket: evol-vance-landing2.appspot.com
Messaging Sender ID: 203459118563
App ID: 1:203459118563:web:7f4257c40d95738c3c4cd6
```

## Configuración del Servidor

- **Puerto de desarrollo**: 9003
- **URL local**: http://localhost:9003
- **URL producción**: https://evolvance.es

## Comandos Útiles

```bash
# Instalar dependencias
npm install

# Generar cliente Prisma
npx prisma generate

# Aplicar migraciones
npx prisma migrate deploy

# Iniciar en desarrollo
npm run dev

# Poblar base de datos con datos de ejemplo
npx tsx scripts/seed.ts
```
