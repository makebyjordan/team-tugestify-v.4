import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import * as fs from 'fs';
import * as path from 'path';

const firebaseConfig = {
  projectId: 'evol-vance-landing2',
  appId: '1:203459118563:web:7f4257c40d95738c3c4cd6',
  storageBucket: 'evol-vance-landing2.appspot.com',
  apiKey: 'AIzaSyAE_3XYQsROWwLxmpzUYcjl96FB2JLVFcc',
  authDomain: 'evol-vance-landing2.firebaseapp.com',
  messagingSenderId: '203459118563'
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const COLLECTIONS = [
  'clients', 'collaborators', 'company', 'contracts', 'facturas',
  'firebaseProjects', 'geminiLinks', 'htmls', 'ias', 'images',
  'invoicesIn', 'landAdResponses', 'landAds', 'objectives', 'officeSections',
  'portfolio', 'presentations', 'presupuestos', 'proposals', 'protocols',
  'servicePages', 'services', 'tools', 'trainingItems', 'trainingSubsections',
  'userStatus', 'videos', 'webContent', 'workSessions'
];

async function exportAllCollections() {
  const backupDir = path.join(__dirname, '../backup');
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }

  console.log('🚀 Exportando colecciones de Firebase...\n');
  let total = 0;

  for (const col of COLLECTIONS) {
    try {
      const snapshot = await getDocs(collection(db, col));
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      if (data.length > 0) {
        fs.writeFileSync(
          path.join(backupDir, col + '.json'),
          JSON.stringify(data, null, 2)
        );
        console.log('✅ ' + col + ': ' + data.length + ' docs');
        total += data.length;
      } else {
        console.log('⚠️  ' + col + ': vacía');
      }
    } catch (e: any) {
      console.log('❌ ' + col + ': ' + e.message);
    }
  }
  
  console.log('\n📊 Total exportado: ' + total + ' documentos');
  process.exit(0);
}

exportAllCollections();
