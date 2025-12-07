# 🚀 Evolvance.es - Configuración Local

## Requisitos Previos

- **Node.js** v18 o superior
- **PostgreSQL** v14 o superior
- **npm** o **yarn**

## Opción 1: Script Automático (Recomendado)

```bash
chmod +x setup-local.sh
./setup-local.sh
```

## Opción 2: Manual

### 1. Crear Base de Datos

```bash
sudo -u postgres psql
```

```sql
CREATE USER evolvance_user WITH PASSWORD 'Evolvance2024Local';
CREATE DATABASE evolvance_local OWNER evolvance_user;
GRANT ALL PRIVILEGES ON DATABASE evolvance_local TO evolvance_user;
\q
```

### 2. Crear archivo `.env`

```env
DATABASE_URL="postgresql://evolvance_user:Evolvance2024Local@localhost:5432/evolvance_local?schema=public"
NODE_ENV=development
PORT=9002
NEXT_PUBLIC_APP_URL=http://localhost:9002
```

### 3. Instalar y Configurar

```bash
# Instalar dependencias
npm install

# Generar cliente Prisma
npx prisma generate

# Aplicar migraciones
npx prisma migrate deploy

# (Opcional) Insertar datos de ejemplo
npx tsx scripts/seed.ts
```

### 4. Iniciar Servidor

```bash
npm run dev
```

Abre http://localhost:9002

---

## URLs Disponibles

| Página | URL |
|--------|-----|
| Landing | http://localhost:9002 |
| Dashboard | http://localhost:9002/dashboard |
| Clientes | http://localhost:9002/dashboard/clients |
| Servicios | http://localhost:9002/dashboard/services |
| Portfolio | http://localhost:9002/dashboard/portfolio |

## Comandos Útiles

```bash
# Desarrollo
npm run dev

# Ver base de datos con UI
npx prisma studio

# Regenerar cliente Prisma
npx prisma generate

# Resetear base de datos
npx prisma migrate reset
```

## Solución de Problemas

### Error: "Missing DATABASE_URL"
Asegúrate de que el archivo `.env` existe y tiene la variable `DATABASE_URL`.

### Error: "Connection refused"
PostgreSQL no está corriendo. Inicia con:
```bash
sudo systemctl start postgresql
```

### Error de permisos en la base de datos
Verifica que el usuario y la base de datos existen:
```bash
sudo -u postgres psql -c "\du"  # Listar usuarios
sudo -u postgres psql -c "\l"   # Listar bases de datos
```
