// 1. https://console.firebase.google.com -> yangi loyiha yarating
// 2. Project settings -> General -> "Add app" -> Web (</>) -> shu yerdagi config'ni bering
// 3. Authentication -> Sign-in method -> Email/Password -ni yoqing, so'ng
//    Authentication -> Users -> o'zingizga bitta email/parol qo'shing (shu admin login bo'ladi)
// 4. Firestore Database -> Create database -> "projects" nomli collection avtomatik yaratiladi

const firebaseConfig = {
  apiKey: "FIREBASE_API_KEY",
  authDomain: "FIREBASE_AUTH_DOMAIN",
  projectId: "FIREBASE_PROJECT_ID",
  storageBucket: "FIREBASE_STORAGE_BUCKET",
  messagingSenderId: "FIREBASE_MESSAGING_SENDER_ID",
  appId: "FIREBASE_APP_ID",
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();
