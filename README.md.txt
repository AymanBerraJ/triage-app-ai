# Triage App — Tri automatique de messages clients

## Présentation

**Triage App** est une application web qui classe automatiquement les messages clients en trois catégories : **Spam**, **Demande** et **Plainte**. L'objectif est de simuler un outil de gestion de boîte mail pour une entreprise, en réduisant le temps de traitement manuel des messages entrants.

Conçue avec une interface épurée en trois colonnes, l'application analyse le contenu de chaque message en temps réel et l'affiche dans la bonne catégorie sans intervention de l'utilisateur.

---

## Problématique

Les entreprises reçoivent chaque jour des dizaines de messages hétérogènes : arnaques, questions clients, réclamations… Les trier manuellement est chronophage et source d'erreurs. Triage App automatise cette première étape de classification pour permettre aux équipes de se concentrer sur les messages qui nécessitent une vraie action.

---

## Fonctionnalités

- **Tri automatique** par analyse de mots-clés et heuristiques (ponctuation, liens, ton négatif, questions…)
- **3 colonnes visuelles** : Spam, Demande, Plainte avec compteur par catégorie
- **Ajout de messages** via une barre de saisie — tri et affichage instantanés
- **Sauvegarde persistante** des messages dans des fichiers `.txt` classés par dossier
- **Rechargement automatique** des messages sauvegardés au démarrage
- **Liaison mail entreprise** configurable (affichage + enregistrement dans les fichiers)
- **Design responsive** adapté au mobile

---

## Stack technique

| Couche       | Technologie                          |
|--------------|--------------------------------------|
| Frontend     | HTML5, CSS3, JavaScript (vanilla)    |
| Backend      | Python 3 (`http.server`)             |
| Persistance  | Fichiers `.txt` + `localStorage`     |
| API          | REST (POST `/save`, GET `/load-messages`) |

---

## Architecture

```
App Triage/
├── index.html          → Structure de la page
├── style.css           → Styles et mise en page
├── script.js           → Logique de tri et interactions
├── server.py           → Serveur API + sauvegarde fichiers
└── messages/
    ├── spam/           → Messages classés spam
    ├── demande/      → Messages classés demande
    └── plainte/        → Messages classés plainte
```

**Frontend** : gère l'affichage, la classification JavaScript et les appels API.
**Backend Python** : enregistre et recharge les messages depuis le système de fichiers.

---

## Lancer le projet

```bash
python server.py
```

Puis ouvrir dans le navigateur :

```
http://localhost:8765/index.html
```

---

## Compétences démontrées

- Développement frontend (HTML/CSS/JS) sans framework
- Logique de classification par règles et scoring
- API REST légère en Python
- Persistance de données (fichiers + navigateur)
- Séparation des responsabilités (front / back)
- UX orientée productivité (tri automatique, feedback visuel)
