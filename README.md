# 🗺️ SAE S3 — DataViz interactif D3.js — Données de villes (VCOD)

![Formation](https://img.shields.io/badge/BUT-VCOD-blue)
![Semestre](https://img.shields.io/badge/Semestre-3-green)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![D3.js](https://img.shields.io/badge/D3.js-F9A03C?logo=d3dotjs&logoColor=white)

**Auteur** : Alexan RAVONNEAUX | **IUT de Niort** – Université de Poitiers | **S3 VCOD (2025-2026)**

---

## 📋 Description

Visualisation de données géographiques et statistiques sur les villes françaises avec D3.js. Ce projet crée des visualisations interactives (carte choroplèthe, graphiques dynamiques, tooltips) directement dans le navigateur, en manipulant des données GeoJSON et CSV avec JavaScript.

## 🎯 Objectifs pédagogiques
- Maîtriser D3.js pour créer des visualisations interactives dans le navigateur
- Manipuler des données GeoJSON pour la cartographie
- Implémenter des interactions (zoom, tooltips, filtres dynamiques)
- Lier données et représentations visuelles (data binding D3)

## 🔧 Technologies

| Outil | Rôle |
|-------|------|
| D3.js v7 | Visualisations interactives |
| JavaScript ES6+ | Logique et interactions |
| HTML5/CSS3 | Structure et style |
| GeoJSON | Données cartographiques |
| CSV | Données statistiques des villes |

## 📂 Structure

`
SAE6_Dataviz_D3js_Villes/
├── README.md
├── index.html         # Page principale
├── js/
│   ├── main.js        # Script D3.js principal
│   └── utils.js       # Fonctions utilitaires
├── css/
│   └── style.css
└── data/
    ├── villes.geojson # Données géographiques
    └── stats.csv      # Statistiques des villes
`

## 🚀 Utilisation

`ash
# Lancer un serveur local (requis pour CORS)
python -m http.server 8000
# Ouvrir http://localhost:8000
`

## 📊 Résultats
- Carte choroplèthe interactive de la France
- Graphiques dynamiques liés à la carte (click, hover)
- Tooltips avec données détaillées par ville
