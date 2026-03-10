# 🔥 Firebase Setup Guide
## Complete Setup for Cruise Ship Management System

### ✅ Current Status
- ✅ Firebase configuration file created (`js/firebase-config.js`)
- ✅ Project ID: `cruise-ship-management-47d73`
- ⚠️ Firebase services need to be enabled

---

## 🚀 Step 1: Enable Firebase Authentication

### Go to Firebase Console
1. Visit: https://console.firebase.google.com/project/cruise-ship-management-47d73/authentication/providers

2. **Enable Email/Password Authentication:**
   - Click **"Email/Password"**
   - Toggle **"Enable"** to ON
   - Click **"Save"**

3. **Enable Google Sign-In (Optional):**
   - Click **"Google"**
   - Toggle **"Enable"** to ON
   - **Project support email:** Select your email from dropdown
   - **Web client ID:** `1037831276994-g038cudfae4i59p1chv8uiqush6qfvuk.apps.googleusercontent.com`
   - Click **"Save"**

4. **Add Authorized Domains (for production):**
   - Click **"Settings"** tab
   - Scroll to **"Authorized domains"**
   - Add your domain (e.g., `yourdomain.com`)
   - For local testing, `localhost` is already authorized

---

## 🗄️ Step 2: Enable Firestore Database

### Create Database
1. Visit: https://console.firebase.google.com/project/cruise-ship-management-47d73/firestore

2. Click **"Create database"**

3. **Select Starting Mode:**
   - Choose **"Start in test mode"** (for development)
   - Click **"Next"**

4. **Select Region:**
   - Choose closest region (e.g., `us-central1` or `asia-southeast1`)
   - Click **"Enable"**

5. **Add Security Rules (after testing):**
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       // Users can read/write their own data
       match /users/{userId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
       
       // Voyagers can manage their orders
       match /orders/{orderId} {
         allow create: if request.auth != null;
         allow read, update, delete: if request.auth != null && 
           resource.data.userId == request.auth.uid;
       }
       
       // Bookings
       match /bookings/{bookingId} {
         allow create: if request.auth != null;
         allow read, update: if request.auth != null && 
           resource.data.userId == request.auth.uid;
       }
       
       // Inventory (admin/manager access)
       match /inventory/{itemId} {
         allow read: if request.auth != null;
         allow write: if request.auth != null && 
           get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'manager'];
       }
       
       // Activity logs (admin only)
       match /activity_logs/{logId} {
         allow read: if request.auth != null && 
           get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
         allow create: if request.auth != null;
       }
     }
   }
   ```

---

## 👥 Step 3: Create Test Users

### Add Users Manually
1. Visit: https://console.firebase.google.com/project/cruise-ship-management-47d73/authentication/users

2. Click **"Add user"**

3. **Create Voyager User:**
   - Email: `demo@voyager.com`
   - Password: `demo123`
   - Click **"Add user"**

4. **Create Admin User:**
   - Email: `admin@cruise.com`
   - Password: `admin123`
   - Click **"Add user"**

5. **Create Manager User:**
   - Email: `manager@cruise.com`
   - Password: `manager123`
   - Click **"Add user"**

---

## 📊 Step 4: Initialize Database Collections

### Create Collections in Firestore
1. Go to **Firestore Database** → **Data** tab

2. Click **"Start collection"**

3. **Create these collections:**

#### Collection: `users`
- Collection ID: `users`
- Document ID: (auto-generated or use user UID)
- Fields:
  ```javascript
  {
    email: "demo@voyager.com",
    role: "voyager",
    displayName: "Demo Voyager",
    createdAt: (timestamp),
    active: true
  }
  ```

#### Collection: `orders`
- Collection ID: `orders`
- Will be auto-created when users place orders

#### Collection: `bookings`
- Collection ID: `bookings`
- Will be auto-created when users make bookings

#### Collection: `inventory`
- Collection ID: `inventory`
- Add sample items:
  ```javascript
  {
    name: "Premium Coffee",
    category: "catering",
    price: 5.99,
    available: true,
    stock: 100,
    description: "Fresh premium coffee",
    imageUrl: "https://picsum.photos/300/200?random=1"
  }
  ```

---

## 🌐 Step 5: Test Your Setup

### Local Testing
1. **Open in Browser:**
   ```powershell
   cd "C:\Users\acer\Desktop\Cruise Ship Management"
   # Right-click index.html → Open with Live Server
   # OR open directly: start index.html
   ```

2. **Test Login:**
   - Navigate to: `pages/voyager/login.html`
   - Use credentials: `demo@voyager.com` / `demo123`
   - Open DevTools (F12) and check Console for:
     - ✅ "Firebase initialized successfully"
     - ✅ "Firebase login successful"

3. **Test Features:**
   - View Dashboard
   - Add items to cart
   - Place an order
   - Check Firestore for new documents

### Check Firebase Console
- **Authentication** → Users: Should see logged-in users
- **Firestore** → Data: Should see new orders/bookings
- **Usage** → Dashboard: Check API usage stats

---

## 🚨 Troubleshooting

### Error: "Firebase not initialized"
**Solution:**
- Check if Firebase CDN scripts are loaded in HTML
- Verify `firebase-config.js` is loaded before other scripts
- Check browser console for errors

### Error: "Auth domain not authorized"
**Solution:**
- Go to **Authentication** → **Settings** → **Authorized domains**
- Add your domain or use `localhost` for testing

### Error: "Missing or insufficient permissions"
**Solution:**
- Update Firestore Security Rules (see Step 2)
- Use "Test mode" rules during development

### Google Sign-In Not Working
**Solution:**
- Enable Google provider in Authentication
- Add project support email
- Check if popup is blocked by browser
- Verify domain is authorized

---

## 📈 Step 6: Deploy to Production

### Option A: Firebase Hosting

```powershell
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize hosting
firebase init hosting

# Deploy
firebase deploy --only hosting
```

### Option B: Netlify
1. Drag and drop project folder to: https://app.netlify.com/drop
2. Configure build settings if needed

### Option C: Vercel
```powershell
npm install -g vercel
vercel
```

---

## 📝 Important Reminders

1. **Security Rules:** Update from "test mode" to production rules before launch
2. **API Keys:** Your `firebase-config.js` is already in `.gitignore`
3. **Environment Variables:** Use different Firebase projects for dev/staging/prod
4. **Backup:** Enable automated backups in Firebase console
5. **Monitoring:** Set up Firebase Crashlytics and Analytics

---

## 🎯 Quick Commands Reference

### Check Firebase Status
```powershell
# View current project
firebase projects:list

# View active project
firebase use
```

### Deploy Updates
```powershell
# Deploy everything
firebase deploy

# Deploy specific services
firebase deploy --only hosting
firebase deploy --only firestore:rules
```

### View Logs
```powershell
# View function logs
firebase functions:log

# View hosting logs
firebase hosting:channel:deploy preview
```

---

## ✅ Setup Checklist

- [ ] Firebase Authentication enabled (Email/Password)
- [ ] Google Sign-In enabled (optional)
- [ ] Firestore Database created
- [ ] Security rules configured
- [ ] Test users created
- [ ] Sample data added to Firestore
- [ ] Local testing completed
- [ ] Production deployment ready
- [ ] Monitoring and analytics enabled

---

## 🆘 Support Resources

- **Firebase Documentation:** https://firebase.google.com/docs
- **Firebase Console:** https://console.firebase.google.com/
- **Stack Overflow:** https://stackoverflow.com/questions/tagged/firebase
- **Firebase Discord:** https://discord.gg/firebase

---

**Your Project URL:** https://console.firebase.google.com/project/cruise-ship-management-47d73

Good luck with your Cruise Ship Management System! 🚢
