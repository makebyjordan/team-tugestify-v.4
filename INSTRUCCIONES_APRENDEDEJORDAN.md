# Configuración de Aprende de Jordan

## ✅ Cambios Realizados

### 1. Nueva Página de Servicio
Se ha creado la página `/view-service/aprendedejordan` que muestra:
- Información sobre la plataforma educativa
- Cards con recursos destacados (Cursos, Tutoriales, Proyectos)
- Enlaces directos a `https://aprendedejordan.evolapps.pro`

### 2. Card Añadida en Servicios
Se ha añadido una nueva card "Aprende de Jordan" en la sección de servicios de la página principal que:
- Muestra un ícono de libro abierto
- Describe la plataforma educativa
- Enlaza a `/view-service/aprendedejordan`

### 3. Routing Actualizado
El sistema de routing ya incluye el nuevo servicio:
- URL: `/view-service/aprendedejordan`
- La función `getServiceLink()` reconoce "Aprende de Jordan" automáticamente

## 📋 Para Añadir al Showcase (Casos de Éxito)

Para que aparezca una card en el Showcase que enlace a `aprendedejordan.evolapps.pro`:

### Opción 1: Desde el Dashboard (Recomendado)
1. Accede a `https://evolapps.pro/dashboard/portfolio`
2. Click en "Crear Nuevo Proyecto"
3. Completa el formulario con:
   - **Título**: Aprende de Jordan
   - **Descripción**: Plataforma educativa completa con cursos, tutoriales y recursos de aprendizaje para desarrollar nuevas habilidades profesionales.
   - **URL**: https://aprendedejordan.evolapps.pro
   - **Imagen**: Sube una imagen representativa o usa la URL de placeholder
   - **Image Hint**: Plataforma educativa moderna con cursos de tecnología

### Opción 2: Usando el JSON de Ejemplo
He creado el archivo `aprendedejordan-portfolio.json` con los datos de ejemplo.
Puedes copiar estos datos al formulario del dashboard.

## 🔗 URLs Disponibles

- **Página principal**: https://evolapps.pro (la card aparece en la sección Services)
- **Página del servicio**: https://evolapps.pro/view-service/aprendedejordan
- **Plataforma externa**: https://aprendedejordan.evolapps.pro

## 🎨 Características de la Implementación

- ✅ Animaciones y efectos visuales consistentes con el resto del sitio
- ✅ Responsive design para móviles y tablets
- ✅ Enlaces que abren en nueva pestaña cuando apuntan al subdominio externo
- ✅ Cards con bordes animados (`card-animated-border`)
- ✅ Integración completa con el sistema de navegación existente

## 📝 Notas Adicionales

- El sistema de servicios carga el contenido desde Firebase, pero tiene valores por defecto
- Para modificar el contenido de la card en Services, puedes hacerlo desde:
  - Dashboard → Web Content → Services
  - O modificar el array `defaultContent` en `/src/components/services.tsx`
