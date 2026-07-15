# hayitali.uz — portfolio sayt

HTML + CSS + JS, admin panel Firebase (Auth + Firestore) orqali ishlaydi.

## Fayllar

```
index.html       bosh sahifa (hero + terminal effekt)
portfolio.html    loyihalar ro'yxati (Firestore'dan yuklanadi)
about.html        men haqimda
cv.html           ta'lim va ko'nikmalar
admin.html        admin panel (login + loyihalarni qo'shish/tahrirlash/o'chirish)
css/style.css     umumiy dizayn (dark/light)
js/main.js        theme toggle, terminal effekt, loyihalarni yuklash
js/admin.js       login va CRUD logikasi
js/firebase-config.js   Firebase kalitlari (o'zingiznikini kiriting)
```

## Firebase sozlash (5 daqiqa)

1. https://console.firebase.google.com ga kiring, yangi loyiha yarating.
2. Project settings → General → "Add app" → Web (`</>`) tanlang, chiqqan
   `firebaseConfig` obyektini `js/firebase-config.js` faylidagi joyiga qo'ying.
3. **Authentication** → Sign-in method → **Email/Password**'ni yoqing.
4. **Authentication** → Users → "Add user" → o'zingizga bitta email/parol
   qo'shing. Shu login orqali `admin.html`'ga kirasiz.
5. **Firestore Database** → Create database → production mode.
6. Firestore → Rules bo'limiga quyidagini qo'ying (hamma o'qiy oladi, faqat
   tizimga kirgan admin yoza oladi):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /projects/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

7. `admin.html`'ni oching, login qiling va birinchi loyihangizni qo'shing —
   u avtomatik `portfolio.html`'da chiqadi.

## Joylashtirish (hosting)

Eng oson yo'l — Firebase Hosting:

```
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

Yoki bu papkani to'g'ridan-to'g'ri GitHub Pages'ga yuklashingiz ham mumkin,
chunki sayt to'liq statik (server kerak emas).

## Eslatma

Firestore ulanmagan yoki `firebase-config.js` hali sozlanmagan bo'lsa ham,
`portfolio.html` bo'sh qolib ketmaydi — 3 ta namunaviy loyiha (fallback)
avtomatik ko'rsatiladi, shunda saytni darhol ko'rish mumkin.
