// Akıllı Priz – FCM service worker (Rol 5: bildirimler)
// Bu dosya index.html ile AYNI klasörde olmalı. Site kapalıyken gelen
// bildirimleri gösterir. Bildirime dokununca panel açılır (bildirim.py'deki link).
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCUq1UxZHEGyt5zV2TyA-PtAwN3KkHTVTM",
  authDomain: "priz-takip-grup2.firebaseapp.com",
  databaseURL: "https://priz-takip-grup2-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "priz-takip-grup2",
  storageBucket: "priz-takip-grup2.firebasestorage.app",
  messagingSenderId: "624797711472",
  appId: "1:624797711472:web:69f8fcf5d1d1f8486588b5"
});

const messaging = firebase.messaging();

// Sunucu "notification" alanlı mesaj gönderdiği için tarayıcı bildirimi kendisi
// gösterir; burada ikinci kez göstermiyoruz (çift bildirim olmasın).
messaging.onBackgroundMessage((payload) => {
  console.log("[sw] Arka planda bildirim:", payload?.data);
});
