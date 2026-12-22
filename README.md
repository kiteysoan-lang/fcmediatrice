# FC Médiatrice PWA

Portail public mobile-first, back-office et fondations PWA pour le FC Médiatrice, Matadi.

## Démarrage

```bash
npm install
npm run dev
```

Le frontend public est sur `/` et le back-office sur `/admin`.

## Scripts

- `npm run dev` — serveur Vite
- `npm run build` — contrôle TypeScript et build de production
- `npm run preview` — prévisualisation locale
- `npm run db:generate` — générer une migration Drizzle
- `npm run db:push` — appliquer le schéma Neon
- `npm run db:seed` — charger les données de démonstration

## Neon / Drizzle

1. Copier `.env.example` vers `.env.local`.
2. Renseigner `DATABASE_URL` avec une URL Neon PostgreSQL SSL.
3. Exécuter `npm run db:push`.
4. Exécuter `npm run db:seed`.

Le schéma couvre utilisateurs/rôles, catégories, joueurs, articles, matchs et pré-inscriptions. Les données sensibles des mineurs ne sont pas exposées sur les routes publiques.

## Cloudflare Pages / R2

```bash
npx wrangler login
npx wrangler pages project create fc-mediatrice
npm run build
npx wrangler pages deploy dist --project-name fc-mediatrice
```

Configurer les secrets:

```bash
npx wrangler pages secret put DATABASE_URL
npx wrangler pages secret put SESSION_SECRET
npx wrangler pages secret put R2_ACCESS_KEY_ID
npx wrangler pages secret put R2_SECRET_ACCESS_KEY
```

Créer un bucket R2 `fc-mediatrice-media`, puis définir son domaine public ou un binding privé pour les uploads.

## PWA

Le manifeste, les icônes, le service worker et les stratégies Workbox sont configurés dans `vite.config.ts`. Les pages publiques, styles, scripts et images sont mis en cache pour une consultation hors-ligne.
