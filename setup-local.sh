#!/bin/bash

# ============================================
# 🚀 SETUP LOCAL - EVOLVANCE.ES
# ============================================
# Ejecuta este script para configurar todo automáticamente
# Uso: chmod +x setup-local.sh && ./setup-local.sh

set -e

echo "
╔══════════════════════════════════════════════╗
║     🚀 EVOLVANCE - CONFIGURACIÓN LOCAL       ║
╚══════════════════════════════════════════════╝
"

# Colores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# Directorio del proyecto
PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

# ============================================
# 1. VERIFICAR REQUISITOS
# ============================================
echo -e "${YELLOW}[1/6] Verificando requisitos...${NC}"

# Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js no está instalado. Instálalo primero.${NC}"
    exit 1
fi
echo "  ✅ Node.js $(node -v)"

# PostgreSQL
if ! command -v psql &> /dev/null; then
    echo -e "${RED}❌ PostgreSQL no está instalado. Instálalo primero.${NC}"
    exit 1
fi
echo "  ✅ PostgreSQL instalado"

# Verificar que PostgreSQL está corriendo
if ! pg_isready &> /dev/null; then
    echo -e "${RED}❌ PostgreSQL no está corriendo. Inícialo con: sudo systemctl start postgresql${NC}"
    exit 1
fi
echo "  ✅ PostgreSQL corriendo"

# ============================================
# 2. CREAR BASE DE DATOS
# ============================================
echo -e "${YELLOW}[2/6] Configurando base de datos...${NC}"

DB_NAME="evolvance_local"
DB_USER="evolvance_user"
DB_PASS="Evolvance2024Local"

# Crear usuario y base de datos (ignorar errores si ya existen)
sudo -u postgres psql -c "CREATE USER ${DB_USER} WITH PASSWORD '${DB_PASS}';" 2>/dev/null || echo "  → Usuario ya existe"
sudo -u postgres psql -c "CREATE DATABASE ${DB_NAME} OWNER ${DB_USER};" 2>/dev/null || echo "  → Base de datos ya existe"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE ${DB_NAME} TO ${DB_USER};" 2>/dev/null || true

echo "  ✅ Base de datos: ${DB_NAME}"

# ============================================
# 3. CREAR ARCHIVO .ENV
# ============================================
echo -e "${YELLOW}[3/6] Creando archivo .env...${NC}"

cat > .env << EOF
# Generado automáticamente por setup-local.sh
DATABASE_URL="postgresql://${DB_USER}:${DB_PASS}@localhost:5432/${DB_NAME}?schema=public"
NODE_ENV=development
PORT=9002
NEXT_PUBLIC_APP_URL=http://localhost:9002
EOF

echo "  ✅ Archivo .env creado"

# ============================================
# 4. INSTALAR DEPENDENCIAS
# ============================================
echo -e "${YELLOW}[4/6] Instalando dependencias...${NC}"
npm install
echo "  ✅ Dependencias instaladas"

# ============================================
# 5. CONFIGURAR PRISMA
# ============================================
echo -e "${YELLOW}[5/6] Configurando Prisma...${NC}"

# Generar cliente
npx prisma generate
echo "  ✅ Cliente Prisma generado"

# Ejecutar migraciones
npx prisma migrate deploy 2>/dev/null || npx prisma db push
echo "  ✅ Migraciones aplicadas"

# ============================================
# 6. INSERTAR DATOS DE EJEMPLO
# ============================================
echo -e "${YELLOW}[6/6] Insertando datos de ejemplo...${NC}"

npx tsx scripts/seed.ts 2>/dev/null || echo "  → Script de seed no encontrado o ya ejecutado"

echo "
╔══════════════════════════════════════════════╗
║         ✅ CONFIGURACIÓN COMPLETADA          ║
╠══════════════════════════════════════════════╣
║                                              ║
║  Para iniciar el servidor ejecuta:           ║
║                                              ║
║     npm run dev                              ║
║                                              ║
║  Luego abre en tu navegador:                 ║
║                                              ║
║     http://localhost:9002                    ║
║                                              ║
║  Dashboard:                                  ║
║     http://localhost:9002/dashboard          ║
║                                              ║
╚══════════════════════════════════════════════╝
"
