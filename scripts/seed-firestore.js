/**
 * Seed Firestore products collection with fake data from data/seed-products.json
 *
 * Prerequisites:
 * 1. Firebase project created, Firestore enabled
 * 2. Service account key: Firebase Console → Project Settings → Service Accounts → Generate new private key
 * 3. Set env: GOOGLE_APPLICATION_CREDENTIALS=/path/to/your-service-account.json
 *
 * Run: node scripts/seed-firestore.js
 * Or:  yarn seed
 */

const path = require('path');
const fs = require('fs');
require('dotenv').config();

const admin = require('firebase-admin');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const SEED_PATH = path.join(PROJECT_ROOT, 'data', 'seed-products.json');

function loadSeedProducts() {
  const raw = fs.readFileSync(SEED_PATH, 'utf8');
  return JSON.parse(raw);
}

function initFirebase() {
  const keyPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  const projectId = process.env.VITE_FIREBASE_PROJECT_ID;

  // const keyResolved = path.resolve(PROJECT_ROOT, keyPath);
  const keyResolved = path.join(PROJECT_ROOT, keyPath);
  if (!keyPath || !fs.existsSync(keyResolved)) {
    console.error(
      'Missing GOOGLE_APPLICATION_CREDENTIALS or file not found.\n' +
      '1. Download service account key from Firebase Console → Project Settings → Service accounts → Generate new private key\n' +
      '2. Set env: GOOGLE_APPLICATION_CREDENTIALS=/path/to/your-service-account.json'
    );
    process.exit(1);
  }

  if (!projectId) {
    console.error('Missing VITE_FIREBASE_PROJECT_ID in .env');
    process.exit(1);
  }

  try {
    const key = JSON.parse(fs.readFileSync(keyResolved, 'utf8'));
    admin.initializeApp({ credential: admin.credential.cert(key), projectId });
  } catch (e) {
    console.error('Firebase init failed:', e.message);
    process.exit(1);
  }
}

async function seed() {
  initFirebase();
  const db = admin.firestore();
  const products = loadSeedProducts();

  const batch = db.batch();
  const now = Date.now();

  for (let i = 0; i < products.length; i += 1) {
    const p = products[i];
    const id = db.collection('products').doc().id;
    const doc = {
      name: p.name,
      name_lower: p.name.toLowerCase(),
      brand: p.brand,
      price: p.price,
      maxQuantity: p.maxQuantity,
      description: p.description,
      keywords: p.keywords,
      sizes: p.sizes,
      availableColors: p.availableColors,
      isFeatured: !!p.isFeatured,
      isRecommended: !!p.isRecommended,
      image: p.image,
      imageCollection: p.imageCollection || [],
      dateAdded: now,
      quantity: 1,
    };
    const ref = db.collection('products').doc(id);
    batch.set(ref, doc);
  }

  await batch.commit();
  console.log(`Seeded ${products.length} products into Firestore (products collection).`);
}

seed().catch((e) => {
  if (e.code === 5 || (e.message && e.message.includes('NOT_FOUND'))) {
    console.error(
      'Seed failed: Firestore database not found.\n\n' +
      'Create a Firestore database first:\n' +
      '1. Go to https://console.firebase.google.com/ → your project\n' +
      '2. Build → Firestore Database → Create database\n' +
      '3. Choose "Start in test mode" (or your rules), pick a region, Create\n' +
      '4. Wait a minute, then run: yarn seed\n'
    );
  } else {
    console.error('Seed failed:', e);
  }
  process.exit(1);
});
