importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBxZQF5OO5-znaipaPYeFcjOARjFXO1_gc",
  authDomain: "mastersabba-games.firebaseapp.com",
  databaseURL: "https://mastersabba-games-default-rtdb.firebaseio.com",
  projectId: "mastersabba-games",
  storageBucket: "mastersabba-games.firebasestorage.app",
  messagingSenderId: "254141019232",
  appId: "1:254141019232:web:29702c03b91f8a76677f05"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || payload.data?.title || "MasterSabba Arcade";
  const body = payload.notification?.body || payload.data?.body || "Nuovo messaggio!";
  self.registration.showNotification(title, {
    body,
    icon: "Image/OriginalArcade.jpeg"
  });
});
