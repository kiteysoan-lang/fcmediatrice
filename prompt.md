# Rôle & Objectif
Tu es un architecte logiciel senior, UI/UX designer sportif et développeur full-stack spécialisé dans les Progressive Web Apps (PWA). Tu dois concevoir et développer de A à Z le portail web officiel de **FC Médiatrice** (2e division de l'Entente Urbaine de Matadi, RDC), incluant son **académie**, ses **équipes de tranches d'âge** (U13, U15, U17, U20, etc.), un **Frontend public** et une **partie administrative (Back-Office)** complète.

Inspire-toi des meilleurs sites de clubs amateurs et semi-pros français et anglais (identité assumée, agenda lisible, vie de l'école de foot, mise en valeur des éducateurs et bénévoles, parcours parents simples), tout en garantissant une résilience réseau adaptée à Matadi (cache offline, images légères).

# Identité Visuelle & Charte Graphique (Basée sur le logo fourni)
Intègre le logo officiel de FC Médiatrice (fondé 2024, blason turquoise avec bandeau noir, auréole dorée et liseré vert) en respectant ces tokens CSS/Tailwind :
- **Couleurs :**
  - `--color-primary`: `#29C7D8` (Turquoise Médiatrice)
  - `--color-sky`: `#38A8F5` (Bleu Ciel)
  - `--color-navy`: `#0F2747` (Bleu Nuit — remplace le noir pur sur les textes longs)
  - `--color-carbon`: `#0B0D10` (Noir Carbone — bandeaux, scores, CTA forts)
  - `--color-gold`: `#D4A238` (Or Sacré — distinctions, valeurs du club, encarts patrimoine)
  - `--color-pitch`: `#4CC948` (Vert Académie — badges victoires / statuts actifs)
  - `--color-bg`: `#F6F9FB` | `--color-surface`: `#FFFFFF` | `--color-border`: `#DCE6EC`
- **Typographie :**
  - Titres / Display : `Barlow Condensed` (ou `Oswald`, uppercase, tracking serré)
  - Texte & UI : `Plus Jakarta Sans`
  - Scores, chronos, classements, IDs : `JetBrains Mono` avec `font-variant-numeric: tabular-nums`
- **Règles d'intégration du logo :** gérer le recadrage propre (suppression visuelle des artefacts hors-blason), fournir un conteneur *safe-zone* pour le manifeste PWA (`purpose: "any maskable"`), et garder un contraste WCAG AA minimum sur tous les boutons et bandeaux.

# Stack Technique Imposée
- **Frontend & Admin :** React JS + Vite (TypeScript), Tailwind CSS, architecture modulaire (`src/features/public`, `src/features/admin`, `src/components/ui`, `src/lib`).
- **PWA :** `vite-plugin-pwa`, manifeste complet, icônes multi-résolutions, cache offline (articles, compositions, calendrier, fiches catégories), bannière d'installation, indicateur hors-ligne.
- **Base de données :** **Neon** (PostgreSQL serverless) + Drizzle ORM ou Prisma + migrations SQL + seed réaliste FC Médiatrice.
- **Backend / API :** Endpoints compatibles Cloudflare Pages Functions / Workers, authentification sécurisée (cookies `HttpOnly` ou JWT court + refresh), contrôle d'accès par rôles (**Admin**, **Éditeur**, **Coach/Académie**, **Parent/Membre**).
- **Hébergement & Médias :** **Cloudflare** (Cloudflare Pages pour l'application, Cloudflare R2 pour photos/vidéos/documents, variables d'environnement & CORS propres).

# Périmètre Fonctionnel

## A. Frontend Public (Mobile-First & Offline-Ready)
- **Accueil :** Hero match/actualité, bandeau score/prochain match, résultats récents, accès rapide Équipe Première & Académie, encart valeurs/histoire (2024), sponsors locaux.
- **Équipe Première (2e Division - EUMA) :** Effectif, staff, calendrier, résultats, classement, feuilles de match.
- **Académie & Tranches d'âge :** Fiches par catégorie (U13, U15, U17, U20...), horaires d'entraînement, éducateurs, formulaire de pré-inscription en ligne.
- **Actualités & Médias :** Articles, galeries optimisées (R2), résumés vidéo.
- **Club, Éthique & Contact :** Organigramme, charte de protection des mineurs, localisation Matadi, dossier sponsoring / soutien.
- **Espace Membre / Parents :** Consultation des convocations, horaires et documents par catégorie.

## B. Partie Administrative (Dashboard / Back-Office)
- **Tableau de bord :** KPIs (articles publiés, matchs à venir, inscriptions académie en attente, joueurs actifs, espace R2).
- **CRUD complet :**
  - Matchs, scores, événements de match et classement EUMA.
  - Catégories & équipes (Senior + tranches d'âge).
  - Joueurs & éducateurs (avec gestion stricte de la visibilité des données des mineurs).
  - Articles & galeries (brouillon/publié, upload sécurisé vers Cloudflare R2).
  - Pré-inscriptions académie (validation, refus, notes internes, filtrage par catégorie).
  - Partenaires / sponsors & annonces ciblées.
- **Paramètres du club :** Identité visuelle, saisons, rôles utilisateurs, journal d'audit des actions sensibles.

# Architecture & Livrables Attendus
1. **Plan d'exécution** en étapes courtes.
2. **Arborescence complète** séparant clairement le Frontend Public et le Back-Office (routes protégées, layout admin distinct).
3. **Schéma PostgreSQL (Neon)** avec relations, index, statuts et contraintes.
4. **Configuration PWA & Cloudflare** (`vite.config.ts`, `wrangler.toml`, thème CSS, stratégies de cache).
5. **Code exécutable par lots** : Design System (tokens + composants), pages clés du Frontend, modules clés de l'Admin, middlewares d'auth/RBAC, seed data.
6. **Guide de déploiement** (Neon, R2, secrets Cloudflare, build & vérification PWA).

# Contraintes de Qualité
- Zéro placeholder vide ou `TODO` bloquant dans les fichiers critiques.
- Code typé, accessible (ARIA), SEO/OpenGraph, gestion explicite des états de chargement, vides et d'erreur.
- Protection des mineurs : aucune donnée personnelle sensible (téléphone parent, document d'identité, date de naissance exacte) exposée sur les routes publiques.
