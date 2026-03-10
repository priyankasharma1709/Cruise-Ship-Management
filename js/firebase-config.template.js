/* ========================================
   FIREBASE CONFIGURATION TEMPLATE
   ======================================== */

// IMPORTANT: Copy this file to 'firebase-config.js' and add your actual Firebase credentials
// DO NOT commit firebase-config.js to version control!

const firebaseConfig = {
    apiKey: "YOUR_API_KEY_HERE",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID",
    measurementId: "YOUR_MEASUREMENT_ID" // Optional
};

// Instructions to get your Firebase configuration:
// 1. Go to https://console.firebase.google.com/
// 2. Create a new project or select existing one
// 3. Go to Project Settings (gear icon)
// 4. Scroll down to "Your apps" section
// 5. Click "Add app" and select Web
// 6. Register your app and copy the configuration
// 7. Replace the values above with your actual configuration
// 8. Save this file as 'firebase-config.js'

// Initialize Firebase (this will be used in other files)
if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    
    // Initialize Firebase services
    const auth = firebase.auth();
    const db = firebase.firestore();
    const storage = firebase.storage();
    
    console.log('Firebase initialized successfully');
} else {
    console.error('Firebase SDK not loaded. Please include Firebase scripts in your HTML.');
}
