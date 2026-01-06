# 🚀 CamPaie - Guide de Démarrage Rapide

Bienvenue dans **CamPaie**, la plateforme de gestion de paie pour le Cameroun !

## ⚡ Démarrage en 5 minutes

### Étape 1 : Prérequis

Assurez-vous d'avoir installé :
- **Node.js** 16+ (https://nodejs.org)
- **MySQL** 5.7+ (https://www.mysql.com)
- **Git** (https://git-scm.com)

### Étape 2 : Cloner le projet

```bash
git clone <repository_url> campai
cd campai
```

### Étape 3 : Configuration de la base de données

```bash
# Ouvrir MySQL
mysql -u root -p

# Créer la base de données
CREATE DATABASE campai;
USE campai;

# Importer le schéma
SOURCE backend/database.sql;

# Quitter MySQL
EXIT;
```

### Étape 4 : Démarrer le backend

```bash
cd backend

# Créer le fichier .env
cat > .env << EOF
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=campai
JWT_SECRET=your_secret_key_here
NODE_ENV=development
EOF

# Installer les dépendances
npm install

# Démarrer le serveur
npm start
```

**Résultat attendu :**
```
✓ Server running on port 3000
✓ Database connected
```

### Étape 5 : Démarrer le frontend (nouveau terminal)

```bash
cd frontend

# Créer le fichier .env
cat > .env << EOF
REACT_APP_API_URL=http://localhost:3000/api
EOF

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

**Résultat attendu :**
```
✓ VITE v5.0.0 ready in 500 ms
✓ ➜ Local: http://localhost:5173
```

### Étape 6 : Accéder à l'application

Ouvrez votre navigateur et allez à : **http://localhost:5173**

## 📝 Première utilisation

### 1. Créer un compte

1. Cliquez sur **"S'inscrire"**
2. Remplissez le formulaire :
   - Nom complet
   - Email
   - Téléphone
   - Mot de passe (min 6 caractères)
3. Cliquez sur **"S'inscrire"**

### 2. Créer une entreprise

1. Connectez-vous
2. Cliquez sur **"Ajouter une entreprise"**
3. Remplissez les informations :
   - Nom de l'entreprise
   - SIRET/Numéro d'immatriculation
   - Adresse
   - Téléphone
   - Email
4. Cliquez sur **"Créer"**

### 3. Ajouter des employés

1. Sélectionnez l'entreprise
2. Allez dans **"Employés"**
3. Cliquez sur **"Ajouter un employé"**
4. Remplissez les informations
5. Cliquez sur **"Ajouter"**

### 4. Générer une paie

1. Allez dans **"Paie"**
2. Cliquez sur **"Créer une paie"**
3. Sélectionnez les employés
4. Choisissez la période
5. Cliquez sur **"Calculer"**
6. Vérifiez les détails
7. Cliquez sur **"Valider"**

### 5. Effectuer un paiement

1. Allez dans **"Paiements"**
2. Cliquez sur **"Créer un paiement"**
3. Sélectionnez les bulletins
4. Choisissez la méthode de paiement
5. Remplissez les détails
6. Cliquez sur **"Payer"**

## 📱 Démarrer l'application mobile (optionnel)

```bash
cd mobile

# Créer le fichier .env
cat > .env << EOF
REACT_APP_API_URL=http://localhost:3000/api
EOF

# Installer les dépendances
npm install

# Démarrer Expo
npm start

# Scannez le QR code avec votre téléphone
# (Expo Go doit être installé sur votre téléphone)
```

## 🔧 Dépannage

### Erreur : "Cannot find module 'express'"

```bash
cd backend
npm install
```

### Erreur : "Connection refused" (Base de données)

Vérifiez que MySQL est en cours d'exécution :

```bash
# Linux/Mac
sudo systemctl status mysql

# Windows
net start MySQL80
```

### Erreur : "Port 3000 already in use"

```bash
# Trouver le processus
lsof -i :3000

# Tuer le processus
kill -9 <PID>
```

### Erreur : "CORS error"

Vérifiez que le frontend URL est configuré correctement dans le backend `.env`.

## 📚 Documentation complète

Pour une documentation détaillée, consultez :

- **[GUIDE_COMPLET.md](./GUIDE_COMPLET.md)** - Guide complet
- **[backend/README.md](./backend/README.md)** - Documentation API
- **[frontend/README.md](./frontend/README.md)** - Documentation Frontend
- **[mobile/README.md](./mobile/README.md)** - Documentation Mobile

## 🎯 Prochaines étapes

1. ✅ Tester les fonctionnalités de base
2. 🔗 Intégrer les API de paiement (PayPal, Orange Money, MTN MoMo)
3. 🚀 Déployer sur un serveur
4. 📊 Ajouter les rapports avancés
5. 📄 Générer les bulletins PDF

## 💡 Conseils

- **Sauvegardez régulièrement** votre base de données
- **Configurez les taux de paie** selon votre législation locale
- **Testez les paiements** en mode sandbox avant la production
- **Utilisez HTTPS** en production

## 📞 Support

Pour toute question ou problème :
1. Consultez le **GUIDE_COMPLET.md**
2. Vérifiez la section **Dépannage**
3. Consultez les README spécifiques

---

**CamPaie - Gestion Simplifiée de Paie 🇨🇲**

**Bonne utilisation ! 🚀**
