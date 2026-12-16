# NABI AGENCY — site commercial

Site vitrine et commercial de **Nabi Agency**, agence de développement marketing au Maroc : stratégie, contenu, social media, événementiel et supports print.

Construit comme un vrai site de vente : promesses cadrées, tarifs affichés, parcours de conversion, preuves honnêtes et formulaire de contact réellement connectable.

---

## 1. Stack

| Outil | Version | Rôle |
| --- | --- | --- |
| Next.js (App Router) | 16.x | Framework, rendu statique, routes API |
| React | 19.x | Interface |
| TypeScript | 5.x / 7.x | Typage strict |
| Tailwind CSS | 4.x | Design system CSS-first (`@theme`) |
| Framer Motion | 12.x / 15.x | Filtres et transitions |
| Lucide React | 1.x | Icônes |
| Zod | 4.x | Validation du formulaire (client + serveur) |

Aucune base de données n'est nécessaire. Le site est entièrement statique, à l'exception de `/api/contact` et de `/contact` (lecture des paramètres d'URL).

---

## 2. Lancer le projet

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
npm run start    # serveur de production
npm run lint
```

Node.js 20.9+ recommandé.

### Variables d'environnement

Copiez `.env.example` vers `.env.local`. Les coordonnées officielles de NABI Agency y sont déjà renseignées ; tout le site (header, footer, page Contact, CTA, section contact, JSON-LD) les lit depuis ces variables. Une valeur laissée vide masque simplement le canal correspondant.

> **Déploiement :** `.env.local` n'est pas versionné. Renseignez les mêmes `NEXT_PUBLIC_*` dans l'environnement de production (Vercel, serveur Node…), sinon les canaux correspondants sont masqués.

### Section de contact

La section « Contact » (`src/components/layout/contact-cta.tsx`) est affichée en bas de l'accueil, des pages Services, Réalisations et À propos. Elle présente les quatre canaux directs (Email, WhatsApp, Instagram, LinkedIn) avec bouton de copie sur chaque carte (`src/components/layout/contact-channels.tsx`). Un canal dont la valeur est vide n'est pas affiché.

| Variable | Effet |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL canonique, sitemap, JSON-LD, Open Graph |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email public, affiché et cliquable (`team.nabiagency@gmail.com`) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Numéro WhatsApp international (`+212710489344`) : lien `wa.me`, bouton flottant, header et section contact |
| `NEXT_PUBLIC_INSTAGRAM_URL` | `https://www.instagram.com/nabiagency.ma/` |
| `NEXT_PUBLIC_FACEBOOK_URL` | `https://www.facebook.com/profile.php?id=61573184804784` |
| `NEXT_PUBLIC_TIKTOK_URL` | `https://www.tiktok.com/@nabiagency.ma` |
| `NEXT_PUBLIC_LINKEDIN_URL` | `https://www.linkedin.com/company/105525507/` |
| `CONTACT_WEBHOOK_URL` | Envoie chaque demande vers un webhook (Make, Zapier, n8n, CRM…) |
| `RESEND_API_KEY` + `CONTACT_EMAIL_TO` | Envoi d'un email transactionnel via Resend |
| `CONTACT_EMAIL_FROM` | Expéditeur Resend vérifié |

**Règle importante :** si aucun canal n'est configuré, le formulaire n'invente pas d'envoi. L'API répond `503 { ok: false, configured: false }` et l'interface bascule sur un état explicite avec copie du message et canaux directs disponibles. C'est volontaire.

---

## 3. Connecter le formulaire

### Option A — webhook (recommandé pour un CRM ou Slack/Notion)

1. Créez un webhook sur Make, Zapier, n8n ou votre CRM.
2. Renseignez `CONTACT_WEBHOOK_URL`.
3. Le site envoie un `POST` JSON :

```json
{
  "source": "site-nabi-agency",
  "submittedAt": "2026-01-01T10:00:00.000Z",
  "name": "…",
  "company": "…",
  "email": "…",
  "phone": "…",
  "offer": "Social Media Management",
  "budget": "2 000 à 5 000 MAD",
  "situation": "Je veux développer mon activité",
  "message": "…"
}
```

### Option B — email avec Resend

1. Créez un compte sur [resend.com](https://resend.com) et vérifiez le domaine d'envoi.
2. Renseignez `RESEND_API_KEY`, `CONTACT_EMAIL_TO` et `CONTACT_EMAIL_FROM`.
3. Les emails arrivent en texte brut, avec `reply-to` sur l'adresse du prospect.

### Limites et sécurité

- Champ piège anti-spam (`website`) : un bot qui le remplit reçoit une réponse `ok` sans envoi.
- Limitation à 5 demandes / 10 minutes / IP (mémoire du serveur ; pour un trafic important, utilisez un vrai rate-limiter type Upstash).
- Corps limité à 100 Ko et validation Zod stricte côté serveur.

---

## 4. Structure

```
src/
  app/
    page.tsx                 # accueil
    a-propos/page.tsx
    services/page.tsx
    services/[slug]/page.tsx # 5 offres
    realisations/page.tsx
    realisations/[slug]/page.tsx
    contact/page.tsx
    api/contact/route.ts
    mentions-legales/page.tsx
    not-found.tsx
    sitemap.ts / robots.ts / opengraph-image.tsx
  components/
    layout/     header, footer, CTA, WhatsApp flottant
    home/       sections de la page d'accueil
    offers/     cartes d'offres
    ui/         boutons, accordéon, révélation, art de secteur…
  content/
    site.ts     coordonnées, navigation, réseaux
    offers.ts   les 5 offres, packs, tarifs, FAQ, process
    media.ts    chemins des photos et vidéos
    method.ts   méthode en 4 étapes, piliers
    faq.ts      FAQ de l'accueil
    projects.ts études de cas (modèles)
    sectors.ts  univers sectoriels
    testimonials.ts (vide par défaut)
  lib/
    contact.ts  schéma Zod partagé
    media.ts    vérifie qu'un fichier de public/ existe
    seo.ts      métadonnées + JSON-LD
    utils.ts
public/
  brand/        logo officiel (violet + crème)
  media/
    photos/     visuels d'illustration (voir section 6)
    videos/     hero.mp4, showreel.mp4, event-session.mp4…
```

### Médias : où déposer vos fichiers

Le site ne publie **aucune vidéo inventée**. Les emplacements sont prêts, il suffit de déposer les fichiers : dès qu'un MP4 est présent, le lecteur vidéo apparaît à la place du bloc « montage en cours ». Aucun fichier absent ne génère de lien mort ou de faux bouton play.

| Fichier attendu | Où il apparaît |
| --- | --- |
| `public/media/videos/hero.mp4` | fond vidéo de la page d'accueil (muet, boucle, poster `photos/hero-gitex.jpg`). Sans fichier : image fixe + léger mouvement |
| `public/media/videos/showreel.mp4` | puce « showreel » du hero et section 04 (poster `photos/showreel-montage.jpg`) |
| `public/media/videos/event-session.mp4` | carte Nabi Event Session (accueil) et bandeau de la page offre, lus en boucle muette avec le poster `photos/service-event-video.jpg` |
| `public/media/videos/content-session.mp4` | carte Nabi Content Session (accueil), lue au survol sur ordinateur avec poster au repos, et bandeau de la page offre, lancé au clic. Illustration générée par IA, signalée comme telle sur la page offre |
| `public/media/videos/social-media.mp4` | bandeau images de la page offre Social Media Management |

Règles pour les vidéos : H.264 MP4, 1080p max, **sans piste audio utile** (lecture en `muted`), 8–25 s pour les boucles d'ambiance, moins de 8 Mo. Les chemins exacts sont déclarés dans `src/content/media.ts` : si vous changez un nom de fichier, modifiez uniquement ce fichier.

Les photos (`public/media/photos/`) sont majoritairement des **visuels d'illustration** Unsplash. Certains fichiers ont été fournis par l'agence : sauf légende explicite, ils illustrent une prestation et ne représentent pas une réalisation client. Les chemins exacts sont déclarés dans `src/content/media.ts`. Pour remplacer un visuel, déposez le fichier dans `public/media/photos/`, puis mettez à jour le chemin ; utiliser un nouveau nom de fichier évite de servir une version en cache. `next/image` génère ensuite AVIF/WebP automatiquement.

L'accueil photographique est pilotable dans un seul fichier :

```ts
// src/content/media.ts
export const PHOTOS = {
  hero: { src: "/media/photos/hero-gitex.jpg", alt: "…" },
  showreel: { … },
  aboutTeam: { … },
};
```

Les textes, tarifs et FAQ se modifient dans `src/content/`. Aucune donnée client n'est codée en dur dans les composants.

---

## 5. Remplacer les polices (LOUBAG)

**LOUBAG n'a pas été fournie.** Le site utilise provisoirement **Bricolage Grotesque** (Google Fonts), choisie pour sa proximité avec une grotesque éditoriale premium, et **Instrument Serif** en accent italique. Montserrat est déjà en place pour le texte fonctionnel.

Pour installer la vraie police :

1. Déposez les fichiers dans `public/fonts/` (`.woff2` de préférence).
2. Ajoutez les `@font-face` en haut de `src/app/globals.css` :

```css
@font-face {
  font-family: "LOUBAG";
  src: url("/fonts/loubag-regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "LOUBAG";
  src: url("/fonts/loubag-semibold.woff2") format("woff2");
  font-weight: 600;
  font-style: normal;
  font-display: swap;
}
```

3. Dans le bloc `@theme` de `globals.css`, remplacez la famille display :

```css
--font-display: "LOUBAG", "Bricolage Grotesque", sans-serif;
```

4. Supprimez les `<link>` Google Fonts de `src/app/layout.tsx` si plus aucune police distante n'est utilisée (bon pour la confidentialité et le CLS).

Le reste du design (échelle typographique, interlignage, italiques) s'adapte automatiquement.

### Logo officiel

Le logo fourni est intégré dans `src/components/ui/logo.tsx` via `next/image`. Deux déclinaisons transparentes, recadrées et optimisées sont disponibles dans `public/brand/` :

- `nabi-logo.png` — violet, pour les fonds clairs (header, pages)
- `nabi-logo-cream.png` — blanc cassé, pour les fonds sombres (footer, menu mobile)

Le fond blanc d'origine a été supprimé et les marges recadrées (415 × 312 px). Le logotype contient le nom « NABI AGENCY » : il est affiché en 48–64 px de haut dans le header pour rester lisible.

Pour le mettre à jour, remplacez les deux fichiers en conservant les mêmes proportions, ou ajustez les dimensions dans le composant. Le logo est également utilisé dans l'image Open Graph (`src/app/opengraph-image.tsx`), qui embarque la version crème en base64 au build.

---

## 6. Modifier les contenus

### Offres et tarifs

`src/content/offers.ts` contient les 5 offres. Chaque entrée gère : promesse, problème/solution, livrables, packs, tarifs, process, FAQ et CTA. Les prix sont en MAD et formatés par `formatPrice`.

Les prix actuels sont ceux du brief :

- Diagnostic & Strategy : **1 290 MAD**, 5 jours ouvrés
- Social Media Management : **2 000 / 3 300 / 5 500 MAD**, engagement 3 mois, sans engagement +200 MAD/mois
- Content Session : **1 490 / 2 490 / 4 990 MAD**, livraison 72 h
- Event Session : **2 290 MAD** pour 8 h, +490 MAD/h, livraison < 48 h, déplacements sur devis
- Print & Visuals : à partir des tarifs codés dans l'offre

### Réalisations

Les trois études de cas livrées sont des **modèles** (`isTemplate: true`) et portent le label « Modèle ». Elles sont en `noindex` et exclues du sitemap.

Pour publier un vrai projet :

1. Ajoutez un objet dans `src/content/projects.ts` avec `isTemplate: false`.
2. Renseignez le contexte, les services, l'approche, les livrables et, uniquement si elles sont vérifiables, les données de résultats.
3. Supprimez ou conservez les modèles — le site les traite différemment.

**Ne publiez jamais** de logo, témoignage, chiffre ou nom de client sans autorisation écrite.

### Témoignages

`src/content/testimonials.ts` est vide. Le composant `Trust` affiche alors un bloc d'engagements vérifiables. Ajoutez des témoignages réels (nom, rôle, entreprise, citation validée) pour activer le carrousel.

---

## 7. À compléter avant la mise en ligne

- [ ] **LOUBAG** : fichiers + `@font-face` + variable `--font-display`.
- [ ] **Email, WhatsApp, réseaux sociaux** : renseigner les variables d'environnement ou `SITE`.
- [ ] **Mentions légales** : raison sociale, ICE, adresse, hébergeur, email de contact, responsable de publication.
- [ ] **Domaine** : `NEXT_PUBLIC_SITE_URL` réel + redirection `nabiagency.ma` / `www`.
- [ ] **Formulaire** : brancher `CONTACT_WEBHOOK_URL` ou Resend, puis tester un envoi réel.
- [ ] **Études de cas** : remplacer les modèles par des projets validés, avec accord client.
- [ ] **Preuves** : ajouter les vrais témoignages, logos et résultats chiffrés vérifiables.
- [ ] **Photos** : remplacer les visuels d'illustration (`public/media/photos/`) par les photos de production réelles.
- [ ] **Vidéos** : déposer `hero.mp4`, `showreel.mp4` et les vidéos de service (voir « Médias : où déposer vos fichiers »).
- [ ] **Chiffres de résultats** : les compteurs de la section 06 utilisent les relevés Instagram de mai 2026 fournis dans le brief ; les mettre à jour à chaque nouvelle période et conserver la mention de source.
- [ ] **Tarifs** : valider chaque prix, chaque délai et chaque inclus.
- [ ] **Points à confirmer** : composition Studio Pro (1 500 / 2 500 / 5 000 MAD), nombre d'idées (15 vs 12), disponibilité 7j/7, données de performance de mai 2026.
- [ ] **Analytics** (si souhaité) : consentement cookies + outil choisi (Plausible, Umami ou GA4). Aucun traceur n'est installé par défaut.

---

## 8. Déploiement

### Vercel (recommandé)

1. Poussez le dépôt sur GitHub/GitLab.
2. Importez le projet sur Vercel.
3. Ajoutez les variables d'environnement (Production + Preview).
4. Déployez. Ajoutez le domaine dans **Settings → Domains**.
5. Vérifiez `/sitemap.xml`, `/robots.txt`, `/opengraph-image` et un envoi de formulaire.

### Serveur Node

```bash
npm ci
npm run build
npm run start   # port 3000 par défaut
```

Placez un reverse proxy (Nginx, Caddy) devant l'application et forcez HTTPS.

### SEO après déploiement

- Déclarez le site dans Google Search Console.
- Soumettez `https://votredomaine/sitemap.xml`.
- Vérifiez l'aperçu social (Open Graph) sur LinkedIn et WhatsApp.
- Créez la fiche Google Business Profile si l'activité a une adresse publique confirmée.

---

## 9. Choix éditoriaux et conformité

- **Aucun faux client, logo, témoignage ou résultat.** Les preuves manquantes sont remplacées par des engagements explicites.
- **Aucune promesse de chiffre d'affaires ou de nombre de clients.** Le site parle de visibilité, de cohérence et de méthode.
- **Les 5 offres du brief uniquement.** Pas de service inventé pour remplir une page.
- **Le formulaire ne simule jamais un envoi.** L'état de configuration est visible et honnête.
- **Hors promo juin 2026 et chiffres non confirmés.** Rien de tout cela n'est publié.

---

## 10. Accessibilité et performance

- Navigation clavier, lien d'évitement, focus visibles.
- `prefers-reduced-motion` respecté : animations et scroll désactivés.
- Contrastes vérifiés sur les bandes sombres et les boutons.
- Images décoratives en `aria-hidden`, icônes Lucide décoratives.
- Polices distantes en `display=swap`, préconnexion.
- Rendu statique des pages de contenu ; JS client limité au menu, aux filtres, à l'accordéon et au formulaire.

---

## 11. Checklist QA

- [ ] `npm run build` sans erreur.
- [ ] Navigation desktop et mobile, menu plein écran, fermeture Échap.
- [ ] Tous les liens des 5 offres depuis l'accueil, `/services`, le footer et les CTA.
- [ ] Formulaire : champs requis, email invalide, consentement, état non configuré, succès si configuré.
- [ ] `/404`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`.
- [ ] Métadonnées uniques par page, titres et descriptions en français.
- [ ] Tests sur 360 px, 768 px, 1024 px, 1440 px.
