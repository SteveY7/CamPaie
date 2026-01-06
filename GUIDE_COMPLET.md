# CamPaie - Guide Complet de Déploiement et d'Utilisation

## 📋 Table des matières

1. [Vue d'ensemble](#vue-densemble)
2. [Architecture](#architecture)
3. [Installation complète](#installation-complète)
4. [Configuration](#configuration)
5. [Démarrage](#démarrage)
6. [Utilisation](#utilisation)
7. [Intégration des API de paiement](#intégration-des-api-de-paiement)
8. [Déploiement](#déploiement)
9. [Dépannage](#dépannage)

---

## Vue d'ensemble

**CamPaie** est une plateforme complète de gestion de paie multi-entreprises conçue pour le Cameroun. Elle permet aux gestionnaires de paie, cabinets comptables et consultants de :

- ✅ Gérer plusieurs entreprises depuis un seul compte
- ✅ Isoler complètement les données de chaque entreprise
- ✅ Calculer automatiquement la paie selon la législation camerounaise
- ✅ Effectuer les paiements directement depuis l'application
- ✅ Accéder via web (responsive) et mobile (React Native)

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CamPaie Platform                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────┐ │
│  │  Frontend Web    │  │  Mobile App      │  │ Dashboard│ │
│  │  (React)         │  │  (React Native)  │  │ (Admin)  │ │
│  └────────┬─────────┘  └────────┬─────────┘  └────┬─────┘ │
│           │                     │                 │        │
│           └─────────────────────┼─────────────────┘        │
│                                 │                          │
│                    ┌────────────▼─────────────┐            │
│                    │   Backend API (Node.js)  │            │
│                    │   - Authentication JWT   │            │
│                    │   - Multi-tenancy        │            │
│                    │   - Calcul de paie       │            │
│                    │   - Paiements            │            │
│                    └────────────┬─────────────┘            │
│                                 │                          │
│                    ┌────────────▼─────────────┐            │
│                    │   MySQL Database         │            │
│                    │   - Isolation par co.    │            │
│                    │   - Audit trail          │            │
│                    │   - Sauvegardes          │            │
│                    └──────────────────────────┘            │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Services externes                                   │  │
│  │  - PayPal  - Orange Money  - MTN MoMo  - Banques    │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Installation complète

### Prérequis

- **Node.js** 16+ et npm
- **MySQL** 5.7+
- **Git**
- **Postman** (optionnel, pour tester l'API)

### Étape 1 : Cloner le projet

```bash
git clone <repository_url> paiepro
cd paiepro
```

### Étape 2 : Installer le backend

```bash
cd backend

# Installer les dépendances
npm install

# Créer la base de données
mysql -u root -p < database.sql

# Créer le fichier .env
cat > .env << EOF
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=paiepro
JWT_SECRET=your_secret_key_here
NODE_ENV=development
EOF

# Démarrer le serveur
npm start
```

**Résultat attendu :**
```
✓ Server running on port 3000
✓ Database connected
```

### Étape 3 : Installer le frontend web

```bash
cd ../frontend

# Installer les dépendances
npm install

# Créer le fichier .env
cat > .env << EOF
REACT_APP_API_URL=http://localhost:3000/api
EOF

# Démarrer le serveur de développement
npm run dev
```

**Résultat attendu :**
```
✓ VITE v5.0.0 ready in 500 ms
✓ ➜ Local: http://localhost:5173
```

### Étape 4 : Installer l'application mobile (optionnel)

```bash
cd ../mobile

# Installer les dépendances
npm install

# Créer le fichier .env
cat > .env << EOF
REACT_APP_API_URL=http://localhost:3000/api
EOF

# Démarrer Expo
npm start

# Ouvrir dans Expo Go sur votre téléphone
# Scannez le QR code avec votre téléphone
```

---

## Configuration

### Backend (.env)

```env
# Serveur
PORT=3000
NODE_ENV=development

# Base de données
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_secure_password
DB_NAME=paiepro

# Authentification
JWT_SECRET=your_very_long_secret_key_here
JWT_EXPIRE=7d

# Email (optionnel)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password

# Paiements (à configurer)
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_CLIENT_SECRET=your_paypal_secret
ORANGE_MONEY_API_KEY=your_orange_money_key
MTN_MOMO_API_KEY=your_mtn_momo_key

# URLs
APP_URL=http://localhost:3000
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)

```env
REACT_APP_API_URL=http://localhost:3000/api
REACT_APP_APP_NAME=CamPaie
```

### Mobile (.env)

```env
REACT_APP_API_URL=http://localhost:3000/api
```

---

## Démarrage

### Mode développement (3 terminaux)

**Terminal 1 - Backend :**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend :**
```bash
cd frontend
npm run dev
```

**Terminal 3 - Mobile (optionnel) :**
```bash
cd mobile
npm start
```

### Accès

- **Frontend Web** : http://localhost:5173
- **Backend API** : http://localhost:3000/api
- **Mobile** : Scannez le QR code Expo

---

## Utilisation

### 1. Première connexion

1. Accédez à http://localhost:5173
2. Cliquez sur "S'inscrire"
3. Remplissez le formulaire :
   - Nom complet
   - Email
   - Téléphone
   - Mot de passe (min 6 caractères)
4. Cliquez sur "S'inscrire"

### 2. Créer une entreprise

1. Connectez-vous
2. Cliquez sur "Ajouter une entreprise"
3. Remplissez les informations :
   - Nom de l'entreprise
   - SIRET/Numéro d'immatriculation
   - Adresse
   - Téléphone
   - Email
4. Cliquez sur "Créer"

### 3. Ajouter des employés

1. Sélectionnez l'entreprise
2. Allez dans "Employés"
3. Cliquez sur "Ajouter un employé"
4. Remplissez les informations :
   - Nom et prénom
   - Email
   - Téléphone
   - Numéro de sécurité sociale
   - Salaire de base
   - Allocations
5. Cliquez sur "Ajouter"

### 4. Générer une paie

1. Allez dans "Paie"
2. Cliquez sur "Créer une paie"
3. Sélectionnez les employés
4. Choisissez la période
5. Cliquez sur "Calculer"
6. Vérifiez les détails
7. Cliquez sur "Valider"

**Les calculs effectués automatiquement :**
- Salaire brut = Base + Allocations + Primes
- CNPS employé = Salaire brut × 5.8%
- CNPS employeur = Salaire brut × 12.5%
- CAC = Salaire brut × 1.5%
- IRPP = Barème progressif
- Salaire net = Salaire brut - Retenues

### 5. Effectuer un paiement

1. Allez dans "Paiements"
2. Cliquez sur "Créer un paiement"
3. Sélectionnez les bulletins
4. Choisissez la méthode de paiement :
   - Virement bancaire
   - PayPal
   - Orange Money
   - MTN MoMo
5. Remplissez les détails
6. Cliquez sur "Payer"

### 6. Configurer les paramètres

1. Allez dans "Paramètres"
2. Configurez les taux de paie :
   - CNPS employé (défaut : 5.8%)
   - CNPS employeur (défaut : 12.5%)
   - CAC (défaut : 1.5%)
   - IRPP (activable/désactivable)
3. Configurez les moyens de paiement
4. Cliquez sur "Enregistrer"

---

## Intégration des API de paiement

### PayPal

1. Créez un compte PayPal Business
2. Allez dans Developer Dashboard
3. Créez une application
4. Récupérez votre Client ID et Secret
5. Mettez à jour `.env` :

```env
PAYPAL_CLIENT_ID=your_client_id
PAYPAL_CLIENT_SECRET=your_secret
```

### Orange Money

1. Contactez Orange Money Cameroun
2. Demandez les identifiants API
3. Mettez à jour `.env` :

```env
ORANGE_MONEY_API_KEY=your_api_key
ORANGE_MONEY_API_SECRET=your_secret
```

### MTN MoMo

1. Allez sur https://mtnmomo.developer.mtn.com
2. Créez un compte développeur
3. Créez une application
4. Récupérez vos clés API
5. Mettez à jour `.env` :

```env
MTN_MOMO_API_KEY=your_api_key
MTN_MOMO_API_SECRET=your_secret
```

### Virement bancaire

Configurez vos coordonnées bancaires dans les paramètres de l'entreprise.

---

## Déploiement

### Sur Heroku

```bash
# Créer une application Heroku
heroku create paiepro-app

# Ajouter MySQL
heroku addons:create cleardb:ignite

# Déployer
git push heroku main

# Voir les logs
heroku logs --tail
```

### Sur AWS

1. Créer une instance EC2
2. Installer Node.js et MySQL
3. Cloner le projet
4. Configurer les variables d'environnement
5. Démarrer avec PM2 :

```bash
npm install -g pm2
pm2 start backend/server.js --name "paiepro-api"
pm2 start "cd frontend && npm run build && npm run preview" --name "paiepro-web"
pm2 save
```

### Sur DigitalOcean

1. Créer un Droplet Ubuntu
2. Installer Node.js, MySQL, Nginx
3. Configurer Nginx comme proxy
4. Cloner et configurer le projet
5. Utiliser systemd pour démarrer les services

---

## Dépannage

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

Vérifiez que le frontend URL est configuré correctement dans le backend :

```env
FRONTEND_URL=http://localhost:5173
```

### Erreur : "Invalid token"

Videz le localStorage et reconnectez-vous :

```javascript
localStorage.clear();
```

---

## API Endpoints

### Authentification

```
POST   /api/auth/register     - Inscription
POST   /api/auth/login        - Connexion
GET    /api/auth/profile      - Profil utilisateur
```

### Entreprises

```
GET    /api/companies         - Lister les entreprises
POST   /api/companies         - Créer une entreprise
GET    /api/companies/:id     - Détails d'une entreprise
PUT    /api/companies/:id     - Modifier une entreprise
DELETE /api/companies/:id     - Supprimer une entreprise
```

### Employés

```
GET    /api/employees/:companyId           - Lister les employés
POST   /api/employees/:companyId           - Ajouter un employé
GET    /api/employees/:companyId/:id       - Détails d'un employé
PUT    /api/employees/:companyId/:id       - Modifier un employé
DELETE /api/employees/:companyId/:id       - Supprimer un employé
```

### Paie

```
GET    /api/payroll/:companyId             - Lister les bulletins
POST   /api/payroll/:companyId             - Créer un bulletin
GET    /api/payroll/:companyId/:id         - Détails d'un bulletin
PUT    /api/payroll/:companyId/:id/validate - Valider un bulletin
DELETE /api/payroll/:companyId/:id         - Supprimer un bulletin
```

### Paiements

```
GET    /api/payments/:companyId            - Lister les paiements
POST   /api/payments/:companyId            - Créer un paiement
GET    /api/payments/:companyId/:id        - Détails d'un paiement
PUT    /api/payments/:companyId/:id/status - Mettre à jour le statut
DELETE /api/payments/:companyId/:id        - Supprimer un paiement
```

### Paramètres

```
GET    /api/settings/:companyId/payroll    - Paramètres de paie
PUT    /api/settings/:companyId/payroll    - Modifier paramètres de paie
GET    /api/settings/:companyId/payment    - Paramètres de paiement
PUT    /api/settings/:companyId/payment    - Modifier paramètres de paiement
```

---

## Structure de la base de données

```sql
-- Utilisateurs
CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Entreprises
CREATE TABLE companies (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  name VARCHAR(255) NOT NULL,
  siret VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  phone VARCHAR(20),
  email VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Employés
CREATE TABLE employees (
  id VARCHAR(36) PRIMARY KEY,
  company_id VARCHAR(36) NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  social_security_number VARCHAR(20),
  salary_base DECIMAL(10,2),
  allocations DECIMAL(10,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (company_id) REFERENCES companies(id)
);

-- Bulletins de paie
CREATE TABLE payrolls (
  id VARCHAR(36) PRIMARY KEY,
  company_id VARCHAR(36) NOT NULL,
  employee_id VARCHAR(36) NOT NULL,
  period_start DATE,
  period_end DATE,
  gross_salary DECIMAL(10,2),
  cnps_employee DECIMAL(10,2),
  cnps_employer DECIMAL(10,2),
  cac DECIMAL(10,2),
  irpp DECIMAL(10,2),
  net_salary DECIMAL(10,2),
  status ENUM('draft', 'validated', 'paid'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (company_id) REFERENCES companies(id),
  FOREIGN KEY (employee_id) REFERENCES employees(id)
);

-- Paiements
CREATE TABLE payments (
  id VARCHAR(36) PRIMARY KEY,
  company_id VARCHAR(36) NOT NULL,
  payroll_id VARCHAR(36),
  method ENUM('bank_transfer', 'paypal', 'orange_money', 'mtn_momo'),
  amount DECIMAL(10,2),
  status ENUM('pending', 'completed', 'failed', 'cancelled'),
  transaction_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (company_id) REFERENCES companies(id),
  FOREIGN KEY (payroll_id) REFERENCES payrolls(id)
);

-- Paramètres
CREATE TABLE settings (
  id VARCHAR(36) PRIMARY KEY,
  company_id VARCHAR(36) NOT NULL UNIQUE,
  cnps_employee_rate DECIMAL(5,2) DEFAULT 5.8,
  cnps_employer_rate DECIMAL(5,2) DEFAULT 12.5,
  cac_rate DECIMAL(5,2) DEFAULT 1.5,
  irpp_enabled BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (company_id) REFERENCES companies(id)
);
```

---

## Support et Documentation

- **Documentation API** : `/backend/README.md`
- **Documentation Frontend** : `/frontend/README.md`
- **Documentation Mobile** : `/mobile/README.md`
- **Issues** : Créez une issue sur GitHub

---

## Licence

MIT

---

**CamPaie** - Simplifier la gestion de paie au Cameroun 🇨🇲

Dernière mise à jour : Janvier 2025
