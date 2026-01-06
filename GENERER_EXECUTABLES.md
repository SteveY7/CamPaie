# 📦 CamPaie - Générer les Exécutables (APK, EXE, DMG, DEB)

## 🚀 Démarrage rapide

### Option 1 : Utiliser le script automatique (Recommandé)

```bash
cd /home/ubuntu/campai
chmod +x build-all.sh
./build-all.sh
```

Ce script génère automatiquement tous les exécutables pour toutes les plateformes.

### Option 2 : Générer manuellement

Suivez les étapes ci-dessous selon votre plateforme.

---

## 📱 Générer l'APK Android

### Prérequis

```bash
# Installer Cordova
npm install -g cordova

# Installer Java
sudo apt-get install default-jdk

# Installer Android SDK
# Télécharger depuis https://developer.android.com/studio
```

### Étapes

```bash
cd /home/ubuntu/campai

# 1. Construire le frontend
cd frontend
npm run build
cd ..

# 2. Créer le projet Cordova
cordova create campai-apk com.campai.app CamPaie
cd campai-apk

# 3. Ajouter la plateforme Android
cordova platform add android

# 4. Copier les fichiers du frontend
rm -rf www/*
cp -r ../frontend/dist/* www/

# 5. Générer l'APK
cordova build android --release
```

**Résultat :**
```
platforms/android/app/build/outputs/apk/release/app-release.apk
```

**Taille approximative :** 50-100 MB

**Installation :**
```bash
# Transférer l'APK sur votre téléphone
adb install platforms/android/app/build/outputs/apk/release/app-release.apk
```

---

## 🪟 Générer l'EXE Windows

### Prérequis

```bash
# Installer Electron Builder
npm install -g electron-builder
```

### Étapes

```bash
cd /home/ubuntu/campai

# 1. Construire le frontend
cd frontend
npm run build
cd ..

# 2. Générer l'EXE
cd desktop
npm run build:win
```

**Résultats :**
```
dist/CamPaie Setup 1.0.0.exe    (Installeur)
dist/CamPaie 1.0.0.exe          (Portable)
```

**Taille approximative :** 150-200 MB chacun

**Installation :**
- Double-cliquez sur l'installeur ou le portable
- Suivez les instructions

---

## 🍎 Générer le DMG macOS

### Prérequis

```bash
# Installer Electron Builder
npm install -g electron-builder

# Installer Xcode Command Line Tools
xcode-select --install
```

### Étapes

```bash
cd /home/ubuntu/campai

# 1. Construire le frontend
cd frontend
npm run build
cd ..

# 2. Générer le DMG
cd desktop
npm run build:mac
```

**Résultats :**
```
dist/CamPaie-1.0.0.dmg
dist/CamPaie-1.0.0.zip
```

**Taille approximative :** 150-200 MB

**Installation :**
- Double-cliquez sur le DMG
- Glissez CamPaie vers Applications

---

## 🐧 Générer le DEB Linux

### Prérequis

```bash
# Installer Electron Builder
npm install -g electron-builder

# Installer les outils de construction
sudo apt-get install build-essential
```

### Étapes

```bash
cd /home/ubuntu/campai

# 1. Construire le frontend
cd frontend
npm run build
cd ..

# 2. Générer le DEB
cd desktop
npm run build:linux
```

**Résultats :**
```
dist/campai-1.0.0.deb
dist/campai-1.0.0.AppImage
```

**Taille approximative :** 100-150 MB chacun

**Installation :**

```bash
# Installer le DEB
sudo dpkg -i dist/campai-1.0.0.deb

# Ou avec apt
sudo apt install ./dist/campai-1.0.0.deb

# Ou utiliser l'AppImage
chmod +x dist/campai-1.0.0.AppImage
./dist/campai-1.0.0.AppImage
```

---

## 📥 Télécharger les exécutables générés

Après la génération, les fichiers se trouvent dans :

```
/home/ubuntu/campai/desktop/dist/
```

### Fichiers générés

| Plateforme | Fichier | Taille |
|-----------|---------|--------|
| Android | `app-release.apk` | 50-100 MB |
| Windows | `CamPaie Setup 1.0.0.exe` | 150-200 MB |
| Windows | `CamPaie 1.0.0.exe` | 150-200 MB |
| macOS | `CamPaie-1.0.0.dmg` | 150-200 MB |
| Linux | `campai-1.0.0.deb` | 100-150 MB |
| Linux | `campai-1.0.0.AppImage` | 100-150 MB |

---

## 🔗 Distribuer les exécutables

### 1. Créer un site de téléchargement

```bash
# Créer un dossier pour les téléchargements
mkdir -p /home/ubuntu/campai/downloads

# Copier les fichiers générés
cp /home/ubuntu/campai/desktop/dist/* /home/ubuntu/campai/downloads/

# Créer un index.html
cat > /home/ubuntu/campai/downloads/index.html << 'EOF'
<!DOCTYPE html>
<html>
<head>
  <title>CamPaie - Télécharger</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      max-width: 800px;
      margin: 50px auto;
      padding: 20px;
    }
    .download-section {
      margin: 20px 0;
      padding: 15px;
      border: 1px solid #ddd;
      border-radius: 5px;
    }
    a {
      display: inline-block;
      margin: 5px 0;
      padding: 10px 15px;
      background-color: #007AFF;
      color: white;
      text-decoration: none;
      border-radius: 5px;
    }
  </style>
</head>
<body>
  <h1>CamPaie - Gestion Simplifiée de Paie 🇨🇲</h1>
  <p>Téléchargez CamPaie pour votre système d'exploitation :</p>
  
  <div class="download-section">
    <h2>📱 Android</h2>
    <a href="app-release.apk">Télécharger APK</a>
  </div>
  
  <div class="download-section">
    <h2>🪟 Windows</h2>
    <a href="CamPaie%20Setup%201.0.0.exe">Installeur</a>
    <a href="CamPaie%201.0.0.exe">Portable</a>
  </div>
  
  <div class="download-section">
    <h2>🍎 macOS</h2>
    <a href="CamPaie-1.0.0.dmg">Télécharger DMG</a>
  </div>
  
  <div class="download-section">
    <h2>🐧 Linux</h2>
    <a href="campai-1.0.0.deb">Debian/Ubuntu</a>
    <a href="campai-1.0.0.AppImage">AppImage</a>
  </div>
</body>
</html>
EOF
```

### 2. Héberger sur un serveur

```bash
# Utiliser Python pour servir les fichiers
cd /home/ubuntu/campai/downloads
python3 -m http.server 8000

# Accéder à http://localhost:8000
```

### 3. Publier sur les stores

Consultez [DISTRIBUTION.md](./DISTRIBUTION.md) pour les instructions détaillées.

---

## ✅ Checklist de publication

- [ ] Construire le frontend : `npm run build`
- [ ] Générer tous les exécutables : `./build-all.sh`
- [ ] Tester chaque exécutable sur sa plateforme
- [ ] Créer un site de téléchargement
- [ ] Héberger les fichiers sur un serveur
- [ ] Publier sur les stores (Google Play, Microsoft Store, etc.)
- [ ] Créer des notes de version
- [ ] Annoncer la nouvelle version

---

## 🐛 Dépannage

### Erreur : "cordova: command not found"

```bash
npm install -g cordova
```

### Erreur : "electron-builder: command not found"

```bash
npm install -g electron-builder
```

### Erreur : "Frontend dist not found"

```bash
cd frontend
npm run build
```

### Erreur : "Java not found"

```bash
sudo apt-get install default-jdk
```

### Erreur : "Android SDK not found"

Téléchargez et installez Android Studio depuis https://developer.android.com/studio

---

## 📊 Résumé des fichiers générés

```
/home/ubuntu/campai/desktop/dist/
├── app-release.apk                    # Android
├── CamPaie Setup 1.0.0.exe           # Windows (Installeur)
├── CamPaie 1.0.0.exe                 # Windows (Portable)
├── CamPaie-1.0.0.dmg                 # macOS
├── campai-1.0.0.deb                  # Linux (Debian)
└── campai-1.0.0.AppImage             # Linux (AppImage)
```

---

## 📞 Support

Pour toute question :
1. Consultez [DISTRIBUTION.md](./DISTRIBUTION.md)
2. Consultez la documentation Electron Builder
3. Consultez la documentation Cordova

---

**CamPaie - Gestion Simplifiée de Paie 🇨🇲**

**Dernière mise à jour : Janvier 2025**
