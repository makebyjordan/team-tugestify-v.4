import { PrismaClient } from '../src/generated/prisma';

const prisma = new PrismaClient();

async function seed() {
  console.log('🌱 Creando datos de ejemplo...\n');

  // Clientes de ejemplo
  const clients = [
    {
      firebaseId: 'client-001',
      data: {
        name: 'Empresa Demo S.L.',
        email: 'contacto@empresademo.com',
        phone: '+34 600 123 456',
        status: 'Activo',
        description: 'Cliente de demostración para testing',
        createdAt: new Date().toISOString()
      }
    },
    {
      firebaseId: 'client-002',
      data: {
        name: 'Tech Solutions',
        email: 'info@techsolutions.es',
        phone: '+34 600 789 012',
        status: 'Primer Contacto',
        description: 'Empresa de desarrollo de software',
        createdAt: new Date().toISOString()
      }
    },
    {
      firebaseId: 'client-003',
      data: {
        name: 'Marketing Digital Pro',
        email: 'hola@mdpro.com',
        phone: '+34 600 345 678',
        status: 'En Negociación',
        description: 'Agencia de marketing digital',
        createdAt: new Date().toISOString()
      }
    }
  ];

  // Servicios de ejemplo
  const services = [
    {
      firebaseId: 'service-001',
      data: {
        name: 'Desarrollo Web',
        description: 'Creación de sitios web profesionales con tecnologías modernas',
        salePrice: 2500,
        type: 'Desarrollo',
        duration: '4-8 semanas',
        active: true
      }
    },
    {
      firebaseId: 'service-002',
      data: {
        name: 'SEO y Posicionamiento',
        description: 'Optimización para motores de búsqueda y estrategia de contenidos',
        salePrice: 800,
        type: 'Marketing',
        duration: 'Mensual',
        active: true
      }
    },
    {
      firebaseId: 'service-003',
      data: {
        name: 'Consultoría Digital',
        description: 'Asesoramiento estratégico para transformación digital',
        salePrice: 150,
        type: 'Consultoría',
        duration: 'Por hora',
        active: true
      }
    },
    {
      firebaseId: 'service-004',
      data: {
        name: 'Diseño UX/UI',
        description: 'Diseño de interfaces y experiencia de usuario',
        salePrice: 1800,
        type: 'Diseño',
        duration: '2-4 semanas',
        active: true
      }
    }
  ];

  // Portfolio de ejemplo
  const portfolio = [
    {
      firebaseId: 'portfolio-001',
      data: {
        title: 'E-commerce Fashion Store',
        description: 'Tienda online de moda con integración de pasarela de pago',
        client: 'Fashion Brand X',
        technologies: ['Next.js', 'Stripe', 'PostgreSQL'],
        url: 'https://example-fashion.com',
        imageUrl: '/portfolio/fashion-store.jpg',
        featured: true
      }
    },
    {
      firebaseId: 'portfolio-002',
      data: {
        title: 'App de Gestión Empresarial',
        description: 'Sistema de gestión interno para PYME',
        client: 'Empresa ABC',
        technologies: ['React', 'Node.js', 'MongoDB'],
        url: 'https://app.example.com',
        imageUrl: '/portfolio/gestion-app.jpg',
        featured: true
      }
    },
    {
      firebaseId: 'portfolio-003',
      data: {
        title: 'Landing Page Startup',
        description: 'Página de aterrizaje con animaciones modernas',
        client: 'Startup XYZ',
        technologies: ['Next.js', 'Framer Motion', 'TailwindCSS'],
        url: 'https://startup-xyz.com',
        imageUrl: '/portfolio/startup-landing.jpg',
        featured: false
      }
    }
  ];

  // Company info
  const company = [
    {
      firebaseId: 'company-main',
      data: {
        name: 'Evolvance',
        legalName: 'Evolvance Digital S.L.',
        email: 'info@evolvance.es',
        phone: '+34 900 123 456',
        address: 'Calle Ejemplo 123, Madrid',
        cif: 'B12345678',
        description: 'Agencia de desarrollo web y marketing digital'
      }
    }
  ];

  // Colaboradores
  const collaborators = [
    {
      firebaseId: 'collab-001',
      data: {
        name: 'Jordan García',
        role: 'CEO & Desarrollador',
        email: 'jordan@evolvance.es',
        phone: '+34 600 111 222',
        active: true
      }
    },
    {
      firebaseId: 'collab-002',
      data: {
        name: 'Ana Martínez',
        role: 'Diseñadora UX/UI',
        email: 'ana@evolvance.es',
        phone: '+34 600 333 444',
        active: true
      }
    }
  ];

  try {
    // Limpiar datos existentes
    await prisma.client.deleteMany();
    await prisma.service.deleteMany();
    await prisma.portfolio.deleteMany();
    await prisma.company.deleteMany();
    await prisma.collaborator.deleteMany();

    // Insertar clientes
    for (const client of clients) {
      await prisma.client.create({ data: client });
    }
    console.log(`✅ ${clients.length} clientes creados`);

    // Insertar servicios
    for (const service of services) {
      await prisma.service.create({ data: service });
    }
    console.log(`✅ ${services.length} servicios creados`);

    // Insertar portfolio
    for (const item of portfolio) {
      await prisma.portfolio.create({ data: item });
    }
    console.log(`✅ ${portfolio.length} proyectos de portfolio creados`);

    // Insertar company
    for (const c of company) {
      await prisma.company.create({ data: c });
    }
    console.log(`✅ ${company.length} registros de empresa creados`);

    // Insertar colaboradores
    for (const collab of collaborators) {
      await prisma.collaborator.create({ data: collab });
    }
    console.log(`✅ ${collaborators.length} colaboradores creados`);

    console.log('\n🎉 Seed completado exitosamente!');
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
