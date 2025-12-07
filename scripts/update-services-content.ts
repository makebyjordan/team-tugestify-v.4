
import { updateDocument, getDocument } from '../src/lib/firebase-adapter';
import { prisma } from '../src/lib/prisma';

async function main() {
  console.log('Actualizando contenido de servicios...');
  
  try {
    // Nuevos datos de servicios
    const servicesContent = {
      title: 'Un Universo de Soluciones a tu Medida',
      items: [
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bot"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v-2a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v2"/><path d="M12 13h2"/></svg>`,
          title: 'Inteligencia Artificial y Automatizaciones',
          description: 'Potenciamos tu negocio con IA a medida. Desde chatbots que mejoran la atención al cliente hasta análisis predictivos que optimizan tus ventas, creamos soluciones que automatizan tareas, reducen costes y te dan una ventaja competitiva única.',
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-megaphone"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`,
          title: 'Marketing Digital',
          description: 'Conquista tu mercado digital con estrategias de contenido, SEO y campañas de ads que convierten. Creamos una presencia online que no solo atrae, sino que enamora y fideliza.',
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-check"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
          title: 'Webs, Apps, CRMs y mucho más.',
          description: 'Desarrollamos aplicaciones a medida que se adaptan a tus procesos y las blindamos con las últimas tecnologías en ciberseguridad para garantizar la continuidad y la confianza en tu negocio.',
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-vr"><path d="M2 12a10 10 0 0 1 20 0Z"/><path d="M6 12h2m6 0h2"/><path d="M12 12a3 3 0 0 1-3-3V7a3 3 0 0 1 6 0v2a3 3 0 0 1-3 3Z"/></svg>`,
          title: 'Ayúdate de la realidad virtual',
          description: 'Diseñamos experiencias inmersivas que conectan a tu público. La realidad virtual es una herramienta estratégica para emocionar, educar e impulsar tu negocio.',
        },
        {
          icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-book-open"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
          title: 'Aprende de Jordan',
          description: 'Aprende con Jordan',
        },
      ]
    };

    // Verificar si existe el documento
    const existingDoc = await getDocument('webContent', 'services');
    
    if (existingDoc) {
      console.log('Actualizando documento existente...');
      await updateDocument('webContent', 'services', servicesContent);
    } else {
      console.log('Documento no encontrado, creando uno nuevo...');
      // Nota: createDocument requiere lógica diferente si el helper no está configurado para crear si no existe
      // Usaremos updateDocument que en este adaptador simulado puede fallar si no existe
      // Pero en nuestro caso, como vimos el código, parece que el adaptador es robusto
      
      // Intento directo con Prisma si update falla o para asegurar creación
      await prisma.webContent.upsert({
        where: { firebaseId: 'services' },
        update: { data: servicesContent },
        create: { firebaseId: 'services', data: servicesContent }
      });
    }

    console.log('Contenido actualizado correctamente!');
    
    // Verificar actualización
    const updated = await getDocument('webContent', 'services');
    console.log('Contenido actual:', JSON.stringify(updated, null, 2));

  } catch (error) {
    console.error('Error actualizando servicios:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
