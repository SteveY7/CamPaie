# CamPaie - Gestion Simplifiée de Paie 🇨🇲

![CamPaie Logo](./backend/logo.png)

**CamPaie** est une plateforme complète et intuitive de gestion de paie multi-entreprises conçue spécifiquement pour le Cameroun.

## 🎯 Objectif

Permettre aux gestionnaires de paie, cabinets comptables et consultants de :

- ✅ Gérer **plusieurs entreprises** depuis un seul compte
- ✅ **Isoler complètement** les données de chaque entreprise
- ✅ **Calculer automatiquement** la paie selon la législation camerounaise
- ✅ **Effectuer les paiements** directement depuis l'application
- ✅ **Accéder** via web (responsive) et mobile (React Native)

## 🚀 Démarrage rapide

### 1. Installation

```bash
# Cloner le projet
git clone <repository_url> campai
cd campai

# Backend
cd backend
npm install
mysql -u root -p < database.sql
npm start

# Frontend (nouveau terminal)
cd ../frontend
npm install
npm run dev

# Mobile (optionnel, nouveau terminal)
cd ../mobile
npm install
npm start
```

### 2. Accès

- **Frontend Web** : http://localhost:5173
- **Backend API** : http://localhost:3000/api
- **Mobile** : Scannez le QR code Expo

### 3. Créer un compte

1. Allez sur http://localhost:5173
2. Cliquez sur "S'inscrire"
3. Remplissez vos informations
4. Créez votre première entreprise

## 📚 Documentation

Pour une documentation complète, consultez :

- **[GUIDE_COMPLET.md](./GUIDE_COMPLET.md)** ← **LIRE D'ABORD !**
  - Installation détaillée
  - Configuration
  - Guide d'utilisation
  - Intégration des paiements
  - Déploiement
  - Dépannage

- **[backend/README.md](./backend/README.md)** - Documentation API REST
- **[frontend/README.md](./frontend/README.md)** - Documentation Frontend React
- **[mobile/README.md](./mobile/README.md)** - Documentation Mobile React Native

## 💰 Calculs de paie camerounais

CamPaie implémente automatiquement :

| Élément | Taux par défaut | Configurable |
|--------|-----------------|--------------|
| CNPS employé | 5.8% | ✅ Oui |
| CNPS employeur | 12.5% | ✅ Oui |
| CAC | 1.5% | ✅ Oui |
| IRPP | Barème progressif | ✅ Oui |

**Tous les taux sont configurables par entreprise** dans les paramètres.

## 🏗️ Architecture

```
┌─────────────────────────────────────────┐
│         CamPaie Platform                │
├─────────────────────────────────────────┤
│  Frontend Web (React)                   │
│  Mobile App (React Native + Expo)       │
│              ↓                          │
│  Backend API (Node.js + Express)        │
│              ↓                          │
│  MySQL Database (Multi-tenancy)         │
│              ↓                          │
│  Payment Gateways (PayPal, OM, MoMo)   │
└─────────────────────────────────────────┘
```

## 🔐 Sécurité

- ✅ Authentification JWT sécurisée
- ✅ Isolation complète des données par entreprise
- ✅ Hashage des mots de passe (bcryptjs)
- ✅ Contrôle d'accès par endpoint
- ✅ Validation des données entrantes
- ✅ Protection CORS

## 📊 Fonctionnalités

| Fonctionnalité | Statut |
|---|---|
| Gestion multi-entreprises | ✅ Complète |
| Authentification sécurisée | ✅ Complète |
| Gestion des employés | ✅ Complète |
| Calcul automatique de paie | ✅ Complète |
| Gestion des bulletins | ✅ Complète |
| Gestion des paiements | ✅ Complète |
| Paramètres configurables | ✅ Complète |
| Interface web responsive | ✅ Complète |
| Application mobile | ✅ Complète |
| Intégration paiements | ✅ Prête |
| Génération PDF | ⏳ À venir |
| Export Excel | ⏳ À venir |
| Notifications email | ⏳ À venir |

## 🛠️ Stack technologique

### Backend
- **Node.js** + Express
- **MySQL** pour la base de données
- **JWT** pour l'authentification
- **bcryptjs** pour le hashage des mots de passe

### Frontend Web
- **React** 18+
- **React Router** pour la navigation
- **Axios** pour les appels API
- **CSS** responsive

### Mobile
- **React Native** + Expo
- **React Navigation** pour la navigation
- **Axios** pour les appels API

## 📦 Structure du projet

```
campai/
├── backend/                    # API REST
│   ├── server.js
│   ├── database.sql
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   └── utils/
├── frontend/                   # Application web
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
├── mobile/                     # Application mobile
│   ├── src/
│   │   ├── screens/
│   │   ├── context/
│   │   ├── services/
│   │   └── App.js
│   └── package.json
├── GUIDE_COMPLET.md            # Guide complet
└── README.md                   # Ce fichier
```

## 🚀 Déploiement

### Heroku
```bash
heroku create campai-app
git push heroku main
```

### AWS / DigitalOcean
Consultez le **GUIDE_COMPLET.md** pour les instructions détaillées.

## 📞 Support

Pour toute question :
1. Consultez le **GUIDE_COMPLET.md**
2. Vérifiez la section **Dépannage**
3. Consultez les README spécifiques

## 📄 Licence

MIT

---

**CamPaie - Simplifier la gestion de paie au Cameroun 🇨🇲**

**Dernière mise à jour : Janvier 2025**

**Commencez par lire le [GUIDE_COMPLET.md](./GUIDE_COMPLET.md) pour l'installation complète.**
