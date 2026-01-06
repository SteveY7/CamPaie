# 📦 CamPaie - Guide de Distribution

Ce guide explique comment générer les fichiers APK, EXE et autres exécutables pour distribuer CamPaie.

## 📋 Table des matières

1. [Prérequis](#prérequis)
2. [Générer l'APK Android](#générer-lapk-android)
3. [Générer l'EXE Windows](#générer-lexe-windows)
4. [Générer le DMG macOS](#générer-le-dmg-macos)
5. [Générer le DEB Linux](#générer-le-deb-linux)
6. [Distribution](#distribution)

---

## Prérequis

### Pour tous les formats

```bash
# Installer les dépendances globales
npm install -g electron-builder

# Installer les dépendances du projet
cd /home/ubuntu/campai/desktop
npm install
```

### Pour Android (APK)

```bash
# Installer Java Development Kit (JDK)
sudo apt-get install default-jdk

# Installer Android SDK
# Télécharger depuis https://developer.android.com/studio

# Installer Gradle
sudo apt-get install gradle
```

### Pour Windows (EXE)

- Windows 10 ou supérieur
- Visual Studio Build Tools (optionnel)

### Pour macOS (DMG)

- macOS 10.13 ou supérieur
- Xcode Command Line Tools

### Pour Linux (DEB)

- Ubuntu 18.04 ou supérieur
- Build essentials

---

## Générer l'APK Android

### Étape 1 : Construire le frontend

```bash
cd /home/ubuntu/campai/frontend
npm run build
```

Cela crée le dossier `dist/` avec les fichiers optimisés.

### Étape 2 : Générer l'APK avec Electron

```bash
cd /home/ubuntu/campai/desktop

# Générer l'APK
npm run build:apk
```

**Résultat :**
```
dist/CamPaie-1.0.0.AppImage
dist/campai-1.0.0.deb
```

### Étape 3 : Convertir en APK (optionnel)

Pour créer un vrai APK Android, utilisez Cordova :

```bash
# Installer Cordova
npm install -g cordova

# Créer un projet Cordova
cordova create campai-apk com.campai.app CamPaie
cd campai-apk

# Ajouter la plateforme Android
cordova platform add android

# Copier les fichiers du frontend
cp -r ../frontend/dist/* www/

# Générer l'APK
cordova build android --release
```

**Résultat :**
```
platforms/android/app/build/outputs/apk/release/app-release.apk
```

---

## Générer l'EXE Windows

### Étape 1 : Construire le frontend

```bash
cd /home/ubuntu/campai/frontend
npm run build
```

### Étape 2 : Générer l'EXE

```bash
cd /home/ubuntu/campai/desktop

# Générer l'EXE Windows
npm run build:win
```

**Résultat :**
```
dist/CamPaie Setup 1.0.0.exe
dist/CamPaie 1.0.0.exe (portable)
```

### Étape 3 : Signer l'EXE (optionnel)

Pour signer numériquement l'EXE (recommandé pour la distribution) :

```bash
# Créer un certificat auto-signé
signtool sign /f certificate.pfx /p password /t http://timestamp.server.com dist/CamPaie\ Setup\ 1.0.0.exe
```

---

## Générer le DMG macOS

### Étape 1 : Construire le frontend

```bash
cd /home/ubuntu/campai/frontend
npm run build
```

### Étape 2 : Générer le DMG

```bash
cd /home/ubuntu/campai/desktop

# Générer le DMG macOS
npm run build:mac
```

**Résultat :**
```
dist/CamPaie-1.0.0.dmg
dist/CamPaie-1.0.0.zip
```

---

## Générer le DEB Linux

### Étape 1 : Construire le frontend

```bash
cd /home/ubuntu/campai/frontend
npm run build
```

### Étape 2 : Générer le DEB

```bash
cd /home/ubuntu/campai/desktop

# Générer le DEB Linux
npm run build:linux
```

**Résultat :**
```
dist/campai-1.0.0.AppImage
dist/campai-1.0.0.deb
```

### Étape 3 : Installer le DEB

```bash
# Installer le paquet DEB
sudo dpkg -i dist/campai-1.0.0.deb

# Ou avec apt
sudo apt install ./dist/campai-1.0.0.deb
```

---

## Distribution

### 1. Héberger les fichiers

Créez une page de téléchargement :

```html
<!DOCTYPE html>
<html>
<head>
  <title>CamPaie - Télécharger</title>
</head>
<body>
  <h1>CamPaie - Gestion Simplifiée de Paie</h1>
  
  <h2>Télécharger</h2>
  
  <h3>Windows</h3>
  <a href="dist/CamPaie%20Setup%201.0.0.exe">
    Télécharger CamPaie pour Windows (Installeur)
  </a>
  <br>
  <a href="dist/CamPaie%201.0.0.exe">
    Télécharger CamPaie pour Windows (Portable)
  </a>
  
  <h3>macOS</h3>
  <a href="dist/CamPaie-1.0.0.dmg">
    Télécharger CamPaie pour macOS
  </a>
  
  <h3>Linux</h3>
  <a href="dist/campai-1.0.0.deb">
    Télécharger CamPaie pour Ubuntu/Debian
  </a>
  <br>
  <a href="dist/campai-1.0.0.AppImage">
    Télécharger CamPaie AppImage (Universel Linux)
  </a>
  
  <h3>Android</h3>
  <a href="dist/app-release.apk">
    Télécharger CamPaie pour Android
  </a>
</body>
</html>
```

### 2. Publier sur les stores

#### Google Play Store (Android)

1. Créer un compte Google Play Developer
2. Préparer l'APK signé
3. Créer une fiche produit
4. Télécharger l'APK
5. Soumettre pour révision

#### Microsoft Store (Windows)

1. Créer un compte Microsoft Partner
2. Préparer l'EXE signé
3. Créer une fiche produit
4. Télécharger l'EXE
5. Soumettre pour révision

#### App Store (macOS)

1. Créer un compte Apple Developer
2. Préparer le DMG signé
3. Créer une fiche produit
4. Télécharger le DMG
5. Soumettre pour révision

### 3. Créer un site de téléchargement

```bash
# Créer un dossier pour le site
mkdir -p /home/ubuntu/campai/downloads

# Copier les fichiers générés
cp dist/* /home/ubuntu/campai/downloads/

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
    a:hover {
      background-color: #0051D5;
    }
  </style>
</head>
<body>
  <h1>CamPaie - Gestion Simplifiée de Paie 🇨🇲</h1>
  
  <p>Téléchargez CamPaie pour votre système d'exploitation :</p>
  
  <div class="download-section">
    <h2>Windows</h2>
    <a href="CamPaie%20Setup%201.0.0.exe">Installeur Windows</a>
    <a href="CamPaie%201.0.0.exe">Portable Windows</a>
  </div>
  
  <div class="download-section">
    <h2>macOS</h2>
    <a href="CamPaie-1.0.0.dmg">macOS</a>
  </div>
  
  <div class="download-section">
    <h2>Linux</h2>
    <a href="campai-1.0.0.deb">Ubuntu/Debian</a>
    <a href="campai-1.0.0.AppImage">AppImage (Universel)</a>
  </div>
  
  <div class="download-section">
    <h2>Android</h2>
    <a href="app-release.apk">APK Android</a>
  </div>
</body>
</html>
EOF
```

---

## Commandes rapides

### Générer tous les formats

```bash
cd /home/ubuntu/campai/desktop

# Construire le frontend
cd ../frontend
npm run build
cd ../desktop

# Générer tous les formats
npm run build
```

### Générer un format spécifique

```bash
cd /home/ubuntu/campai/desktop

# Windows
npm run build:win

# macOS
npm run build:mac

# Linux
npm run build:linux

# APK
npm run build:apk
```

---

## Tailles des fichiers (approximatives)

| Format | Taille |
|--------|--------|
| Windows EXE (Installeur) | 150-200 MB |
| Windows EXE (Portable) | 150-200 MB |
| macOS DMG | 150-200 MB |
| Linux DEB | 100-150 MB |
| Linux AppImage | 100-150 MB |
| Android APK | 50-100 MB |

---

## Dépannage

### Erreur : "Code signing required"

Sur macOS, vous devez signer le code :

```bash
# Créer un certificat auto-signé
security create-keychain -p password build.keychain
security default-keychain -s build.keychain
security unlock-keychain -p password build.keychain
```

### Erreur : "Icon not found"

Assurez-vous que le logo existe :

```bash
ls -la /home/ubuntu/campai/backend/logo.png
```

### Erreur : "Frontend dist not found"

Construisez d'abord le frontend :

```bash
cd /home/ubuntu/campai/frontend
npm run build
```

---

## Mise à jour

Pour mettre à jour les versions :

1. Modifier `version` dans `/home/ubuntu/campai/desktop/package.json`
2. Modifier `version` dans `/home/ubuntu/campai/frontend/package.json`
3. Modifier `version` dans `/home/ubuntu/campai/backend/package.json`
4. Régénérer les fichiers

---

## Support

Pour toute question sur la distribution :
1. Consultez la documentation Electron Builder
2. Consultez la documentation Cordova
3. Consultez les guides des stores (Google Play, Microsoft Store, App Store)

---

**CamPaie - Gestion Simplifiée de Paie 🇨🇲**

**Dernière mise à jour : Janvier 2025**
