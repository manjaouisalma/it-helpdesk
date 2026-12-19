# IT Helpdesk

Application web de gestion de tickets de support informatique, avec un système de rôles (utilisateur, agent, administrateur).

![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)

## 📖 Présentation

IT Helpdesk permet aux utilisateurs de signaler leurs problèmes informatiques sous forme de tickets, à l'administrateur de les assigner aux agents, et aux agents de les traiter et d'enregistrer leurs interventions. Chaque rôle dispose de son propre espace.

## ✨ Fonctionnalités

### 👤 Utilisateur
- Création de tickets de support
- Consultation de ses propres tickets et de leur statut
- Gestion de son profil
- Notifications lors du changement de statut d'un ticket

### 🛠️ Agent
- Tableau de bord personnel
- Consultation des tickets qui lui sont assignés
- Changement du statut des tickets
- Suivi des interventions
- Notification lors de l'assignation d'un nouveau ticket

### 👤 Administrateur
- Gestion des utilisateurs
- Consultation de tous les tickets
- Assignation des tickets aux agents

### 🔐 Général
- Authentification sécurisée avec JWT
- Accès aux pages selon le rôle

## 🛠️ Technologies utilisées

| Partie | Technologies |
|--------|--------------|
| **Frontend** | React (Vite), Tailwind CSS |
| **Backend** | Node.js, Express |
| **Base de données** | MongoDB (Atlas), Mongoose |
| **Authentification** | JWT |

## 📸 Aperçu

<table>
  <tr>
    <td align="center"><b>Connexion</b><br><img src="docs/screenshots/login.png" width="100%"></td>
    <td align="center"><b>Création de compte</b><br><img src="docs/screenshots/register.png" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><b>Espace administrateur</b><br><img src="docs/screenshots/admin.png" width="100%"></td>
    <td align="center"><b>Tickets (administrateur)</b><br><img src="docs/screenshots/tickets.png" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><b>Gestion des agents</b><br><img src="docs/screenshots/agents.png" width="100%"></td>
    <td align="center"><b>Espace agent</b><br><img src="docs/screenshots/agent-dashboard.png" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><b>Tickets (agent)</b><br><img src="docs/screenshots/tickets-agent.png" width="100%"></td>
    <td align="center"><b>Interventions</b><br><img src="docs/screenshots/interventions.png" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><b>Espace utilisateur</b><br><img src="docs/screenshots/dashboard-user.png" width="100%"></td>
    <td align="center"><b>Mes tickets (utilisateur)</b><br><img src="docs/screenshots/ticket-user.png" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><b>Création d'un ticket</b><br><img src="docs/screenshots/create-ticket.png" width="100%"></td>
    <td></td>
  </tr>
</table>

## 📁 Structure du projet

```
it-helpdesk/
├── client/        # Application React (Vite)
└── server/        # API Express
    ├── config/
    ├── controllers/
    ├── models/
    ├── routes/
    └── server.js
```

## 🚀 Installation

### Prérequis
- Node.js (v18 ou plus)
- Un compte MongoDB Atlas (ou MongoDB en local)

### 1. Cloner le projet

```bash
git clone https://github.com/manjaouisalma/it-helpdesk.git
cd it-helpdesk
```

### 2. Lancer le serveur

```bash
cd server
npm install
```

Créer un fichier `.env` dans `server/` :

```env
PORT=5000
MONGO_URI=votre_url_mongodb
JWT_SECRET=votre_secret_jwt
```

```bash
npm run dev
```

### 3. Lancer le client

```bash
cd client
npm install
npm run dev
```

L'application est accessible sur `http://localhost:5173`.

## 🔑 Comptes de démonstration

Pour tester l'application selon chaque rôle :

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| 👤 Administrateur | admin@gmail.com | admin123 |
| 🛠️ Agent | agent@gmail.com | agent123 |
| 👤 Utilisateur | user@gmail.com | user1234 |


## 👩‍💻 Auteure

**Salma** · [@manjaouisalma](https://github.com/manjaouisalma)