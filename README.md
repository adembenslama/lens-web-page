# Lens Production

Site vitrine (français et anglais) et tableau de bord, avec Next.js 16.

## Démarrer

```bash
npm install
cp .env.example .env.local   # puis renseigner les valeurs
npm run dev                  # http://localhost:3000
```

| Variable | Rôle |
| --- | --- |
| `ADMIN_PASSWORD` | Mot de passe du tableau de bord, 12 caractères au moins |
| `SESSION_SECRET` | Clé de signature des sessions, 32 caractères au moins (`openssl rand -hex 32`) |
| `DATABASE_URL` | Adresse de la base libSQL hébergée (`https://…`). Obligatoire sur Vercel. Sans elle, en local, le site utilise `data/lens.db` |
| `DATABASE_AUTH_TOKEN` | Jeton de la base hébergée |

Changer `ADMIN_PASSWORD` ou `SESSION_SECRET` déconnecte toutes les sessions.

## Tableau de bord

`/admin` : messages reçus, newsletter, à la une, films, agenda, prestations, équipe, partenaires, réglages. Les changements sont visibles aussitôt sur le site. Au premier lancement, la base est remplie avec le contenu de `lib/seed.ts` ; ensuite, seul le tableau de bord fait foi.

Les demandes du formulaire arrivent dans « Messages ». Aucun e-mail n’est envoyé.

**À la une** : les grandes images en haut de l’accueil. Quand sa date est passée, une annonce va en fin de liste avec la mention « Terminé ».

**Newsletter** : le site garde les adresses et n’envoie pas la lettre. La liste se télécharge en CSV, à importer dans un outil d’envoi. Quand une personne écrit pour se désinscrire, retirez-la ici et dans cet outil.

## Mettre en ligne

```bash
npm run build
npm run start
```

- **Vercel** : le site. Chaque `git push` sur la branche `main` du dépôt GitHub `lens-web-page` met à jour lensproduction.tn. Si la construction échoue, la version précédente reste en ligne. Les fonctions tournent à Francfort (`vercel.json`), près de la base. Les quatre variables ci-dessus doivent être renseignées dans le projet Vercel (Settings, Environment Variables, Production).
  Les changements faits dans le tableau de bord n’ont pas besoin d’un `git push`.
- **Dépôt public** : ne mettez jamais de mot de passe ni de jeton dans le code. Les fichiers `.env*` et `*.local.md` restent sur l’ordinateur.
- **Base de données** : hébergée à part. Un essai sur l’ordinateur utilise un fichier local et ne touche pas aux vraies données.
- **Revenir en arrière** : annulez le dernier changement avec `git revert`, puis `git push`. Le bouton « Instant Rollback » de Vercel marche aussi, mais il coupe la mise à jour automatique jusqu’à ce qu’une version soit promue à la main.

Le site peut aussi tourner sur un VPS avec `data/lens.db` : gardez le dossier `data/` d’une version à l’autre, sauvegardez-le, et placez le site derrière un proxy HTTPS qui remplace `X-Real-IP` par l’adresse du visiteur.

Les anciennes adresses (`/weddings`, `/sports`, `/corporate`…) redirigent vers les nouvelles pages.

## Où trouver quoi

- `app/(fr)`, `app/(en)` : pages publiques. Textes fixes dans `lib/i18n.ts`.
- `app/admin` : tableau de bord. Champs des formulaires dans `lib/schema.ts`.
- `app/site.css`, `app/admin/admin.css` : styles.
- `public/video` : boucles muettes (`hero-*` pour l’accueil, `-s` pour les téléphones), `public/une` : images d’« À la une », `public/films` : images fixes. Les films complets sont lus depuis le stockage Google Cloud existant.
