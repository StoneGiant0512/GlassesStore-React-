const env = import.meta.env;

const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: env.VITE_FIREBASE_DB_URL,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MSG_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID
};

const keyToEnv = {
  apiKey: 'VITE_FIREBASE_API_KEY',
  authDomain: 'VITE_FIREBASE_AUTH_DOMAIN',
  projectId: 'VITE_FIREBASE_PROJECT_ID',
  storageBucket: 'VITE_FIREBASE_STORAGE_BUCKET',
  messagingSenderId: 'VITE_FIREBASE_MSG_SENDER_ID',
  appId: 'VITE_FIREBASE_APP_ID'
};
const missing = Object.entries(keyToEnv).filter(([, envKey]) => !env[envKey]).map(([, envKey]) => envKey);

if (missing.length) {
  throw new Error(
    `Firebase config error: missing in .env: ${missing.join(', ')}. ` +
    `Add them, then restart the dev server (yarn dev). See README.`
  );
}

export default firebaseConfig;
