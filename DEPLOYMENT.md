# 🚀 Deployment Guide - Cruise Ship Management System

## Table of Contents
- [Prerequisites](#prerequisites)
- [Local Development Setup](#local-development-setup)
- [Firebase Setup](#firebase-setup)
- [Deployment Options](#deployment-options)
- [Environment Configuration](#environment-configuration)
- [Performance Optimization](#performance-optimization)
- [Monitoring & Logging](#monitoring--logging)

---

## Prerequisites

### Required Software
- **Node.js** (v14 or higher) - For build tools and package management
- **Git** - For version control
- **Modern Web Browser** - Chrome, Firefox, Safari, or Edge
- **Code Editor** - VS Code recommended

### Required Accounts
- **Firebase Account** - For backend services (free tier available)
- **GitHub Account** - For repository hosting
- **Domain** (Optional) - For custom domain deployment

---

## Local Development Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/cruise-ship-management.git
cd cruise-ship-management
```

### 2. Install Dependencies (Optional)

If using build tools:

```bash
npm install
```

### 3. Configure Firebase

1. Copy the Firebase configuration template:
```bash
cp js/firebase-config.template.js js/firebase-config.js
```

2. Add your Firebase credentials to `js/firebase-config.js`

### 4. Run Local Server

Using Python:
```bash
python -m http.server 8000
```

Using Node.js (http-server):
```bash
npx http-server -p 8000
```

Using VS Code Live Server:
- Install Live Server extension
- Right-click on `index.html`
- Select "Open with Live Server"

### 5. Access Application

Navigate to: `http://localhost:8000`

---

## Firebase Setup

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: `cruise-ship-management`
4. Enable Google Analytics (optional)
5. Click "Create project"

### Step 2: Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get started"
3. Enable sign-in methods:
   - Email/Password
   - Google (optional)

### Step 3: Create Firestore Database

1. Go to **Firestore Database**
2. Click "Create database"
3. Choose "Start in test mode" (or production mode with rules)
4. Select location closest to your users
5. Click "Enable"

### Step 4: Set Up Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      allow read: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Catering orders
    match /catering_orders/{orderId} {
      allow create: if request.auth != null;
      allow read: if request.auth != null && 
        (resource.data.voyagerId == request.auth.uid || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'head-cook', 'manager']);
      allow update: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'head-cook'];
    }
    
    // Stationery orders
    match /stationery_orders/{orderId} {
      allow create: if request.auth != null;
      allow read: if request.auth != null && 
        (resource.data.voyagerId == request.auth.uid || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'supervisor', 'manager']);
      allow update: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'supervisor'];
    }
    
    // Bookings
    match /bookings/{bookingId} {
      allow create: if request.auth != null;
      allow read: if request.auth != null && 
        (resource.data.voyagerId == request.auth.uid || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'manager']);
      allow update: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'manager'];
    }
    
    // Inventory
    match /inventory/{itemId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Activity logs
    match /activity_logs/{logId} {
      allow create: if request.auth != null;
      allow read: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'manager'];
    }
  }
}
```

### Step 5: Create Firestore Indexes

In Firestore Console, create these indexes:

1. **catering_orders**
   - Fields: `voyagerId` (Ascending), `createdAt` (Descending)
   
2. **stationery_orders**
   - Fields: `voyagerId` (Ascending), `createdAt` (Descending)
   
3. **bookings**
   - Fields: `voyagerId` (Ascending), `date` (Ascending)
   - Fields: `type` (Ascending), `date` (Ascending)

### Step 6: Get Firebase Configuration

1. Go to Project Settings (gear icon)
2. Scroll to "Your apps" section
3. Click "</>" (Web) to add a web app
4. Register app with nickname
5. Copy the configuration object
6. Paste into `js/firebase-config.js`

---

## Deployment Options

### Option 1: Firebase Hosting (Recommended)

#### Setup

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in your project
firebase init

# Select:
# - Hosting
# - Use existing project
# - Public directory: . (current directory)
# - Single-page app: No
# - Automatic builds with GitHub: Yes (optional)
```

#### Deploy

```bash
# Deploy to Firebase
firebase deploy

# Deploy only hosting
firebase deploy --only hosting

# Deploy with custom message
firebase deploy -m "Version 1.0.0"
```

#### Custom Domain

1. In Firebase Console, go to **Hosting**
2. Click "Add custom domain"
3. Enter your domain name
4. Follow DNS configuration instructions
5. Wait for SSL certificate provisioning

### Option 2: Netlify

#### Via GitHub

1. Push code to GitHub
2. Go to [Netlify](https://www.netlify.com/)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub
5. Select your repository
6. Configure:
   - Build command: (leave empty for static site)
   - Publish directory: `.`
7. Click "Deploy site"

#### Via Drag & Drop

1. Go to [Netlify Drop](https://app.netlify.com/drop)
2. Drag your project folder
3. Site will be deployed instantly

### Option 3: Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

### Option 4: GitHub Pages

1. Push code to GitHub
2. Go to repository Settings
3. Navigate to Pages
4. Select branch (main) and folder (/)
5. Click Save
6. Access at: `https://yourusername.github.io/cruise-ship-management`

---

## Environment Configuration

### Production Configuration

Create `.env.production`:

```env
FIREBASE_API_KEY=your_production_api_key
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
```

### Build Optimization

If using build tools, create `webpack.config.js` or similar:

```javascript
module.exports = {
  mode: 'production',
  optimization: {
    minimize: true,
    splitChunks: {
      chunks: 'all'
    }
  }
};
```

---

## Performance Optimization

### 1. Asset Optimization

#### Minify CSS & JavaScript

```bash
# Install minification tools
npm install -g csso-cli uglify-js

# Minify CSS
csso css/style.css -o css/style.min.css

# Minify JavaScript
uglifyjs js/main.js -c -m -o js/main.min.js
```

#### Image Optimization

- Use WebP format for images
- Compress images before upload
- Use appropriate image sizes
- Implement lazy loading

### 2. Caching Strategy

Add `firebase.json` for caching:

```json
{
  "hosting": {
    "public": ".",
    "headers": [
      {
        "source": "**/*.@(jpg|jpeg|gif|png|webp)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000"
          }
        ]
      },
      {
        "source": "**/*.@(js|css)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=604800"
          }
        ]
      }
    ]
  }
}
```

### 3. Enable Compression

Firebase Hosting automatically enables gzip compression.

For other hosts, configure in `.htaccess`:

```apache
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>
```

### 4. CDN Integration

Use CDN for static assets:

```html
<!-- Use CDN for libraries -->
<script src="https://cdn.jsdelivr.net/npm/firebase@9.22.0/firebase-app-compat.js"></script>
```

---

## Monitoring & Logging

### Firebase Performance Monitoring

Add to your HTML:

```html
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-performance-compat.js"></script>
<script>
  const perf = firebase.performance();
</script>
```

### Google Analytics

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Error Logging

Implement error tracking:

```javascript
window.addEventListener('error', (event) => {
  // Log to Firebase or external service
  firebase.firestore().collection('error_logs').add({
    message: event.error.message,
    stack: event.error.stack,
    timestamp: firebase.firestore.FieldValue.serverTimestamp()
  });
});
```

---

## Post-Deployment Checklist

- [ ] Firebase configuration updated with production credentials
- [ ] Security rules properly configured
- [ ] All API keys secured
- [ ] SSL certificate active
- [ ] Custom domain configured (if applicable)
- [ ] Performance monitoring enabled
- [ ] Error logging implemented
- [ ] Backup strategy in place
- [ ] Test all user flows
- [ ] Mobile responsiveness verified
- [ ] Cross-browser testing completed
- [ ] Load testing performed
- [ ] Documentation updated
- [ ] Team trained on deployment process

---

## Troubleshooting

### Common Issues

**Issue: Firebase not initializing**
- Check if configuration is correct
- Verify API keys are valid
- Ensure Firebase scripts are loaded before initialization

**Issue: Authentication not working**
- Verify auth methods are enabled in Firebase Console
- Check security rules
- Ensure proper error handling

**Issue: Firestore permission denied**
- Review security rules
- Verify user authentication status
- Check user role permissions

---

## Support & Resources

- **Firebase Documentation**: https://firebase.google.com/docs
- **GitHub Repository**: [Your Repo URL]
- **Issue Tracker**: [Your Issues URL]
- **Team Contact**: support@cruisemanagement.com

---

**Last Updated**: January 11, 2026

For questions or issues, please open an issue on GitHub or contact the development team.
