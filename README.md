# CodeBlueprint

Site éducatif gratuit sur les Design Patterns, développé avec Next.js et TypeScript. Il présente six patterns répartis en trois familles : Creational, Structural et Behavioral.

## Installation

Prérequis : Node.js 20.9 ou plus récent.

```bash
git clone https://github.com/AymaneLoussal/codeblueprint.git
cd codeblueprint
npm install
npm run dev
```

Le site est disponible sur http://localhost:3000.

| Commande        | Rôle                          |
| --------------- | ----------------------------- |
| `npm run dev`   | Serveur de développement      |
| `npm run build` | Build de production           |
| `npm run start` | Lancer le build de production |
| `npm run lint`  | Vérifier le code avec ESLint  |

### Adresse publique

Les URLs canonical, le sitemap et Open Graph ont besoin de l'adresse du site. En dehors de Vercel, la définir avant le build dans `.env.local` :

```bash
NEXT_PUBLIC_SITE_URL=https://mon-site.example
```

## Organisation

```text
src/
├── app/                 Pages, layout, sitemap.ts, robots.ts, image Open Graph
│   └── patterns/        Catalogue, [category] et [slug]
├── components/          Composants serveur
│   └── motion/          Composants client pour les animations
├── data/patterns.ts     Contenu des cours et des catégories
├── lib/                 Adresse du site et métadonnées partagées
└── types/pattern.ts     Types TypeScript

docs/maquettes/          Maquettes mobile, tablette et ordinateur
```

Pour ajouter un cours, il suffit d'ajouter un objet dans `src/data/patterns.ts`. Sa page, sa carte, ses métadonnées et son entrée dans le sitemap sont créées au build.

## Choix SEO

- Titre et description uniques par page, avec `generateMetadata` sur les routes dynamiques.
- URL canonical et Open Graph sur chaque page.
- Données JSON-LD `TechArticle` et `BreadcrumbList` sur les cours.
- `sitemap.xml` et `robots.txt` générés depuis les données du site.
- Liens internes : menu, fil d'Ariane, cartes et cours de la même famille.
- Une URL inconnue renvoie un vrai statut 404 grâce à `dynamicParams = false`.

## Performance

- Toutes les pages sont prérendues au build avec `generateStaticParams`.
- Le contenu utilise des Server Components. Seules les animations sont des Client Components.
- Les fonctions d'animation de Motion sont chargées à part avec `LazyMotion`.
- Polices avec `next/font` et image avec `next/image`.

## Accessibilité et animations

- Navigation clavier, focus visibles et lien « Aller au contenu ».
- Les animations déplacent seulement les blocs : le texte reste toujours visible.
- La préférence `prefers-reduced-motion` est respectée.

## Audit Lighthouse

L'audit se fait sur le build de production, pour l'accueil et une page de cours :

```bash
npm run build
npm run start
```

Dans un autre terminal :

```bash
npx lighthouse http://localhost:3000 --output html --output-path ./docs/lighthouse/accueil.html
npx lighthouse http://localhost:3000/patterns/creational/singleton --output html --output-path ./docs/lighthouse/singleton.html
```

### Mesures du 31 décembre 2026

Audit mobile avec Lighthouse 13.9.1, sur le build de production en local.

| Page            | Performance | Accessibilité | Bonnes pratiques | SEO | LCP   | TBT    | CLS |
| --------------- | ----------- | ------------- | ---------------- | --- | ----- | ------ | --- |
| Accueil         | 99          | 100           | 100              | 100 | 1,0 s | 100 ms | 0   |
| Cours Singleton | 98          | 100           | 100              | 100 | 0,8 s | 160 ms | 0   |

Les rapports complets sont dans `docs/lighthouse/`.

### Correction après le premier audit

Le premier audit, le 29 décembre, signalait que l'image principale de l'accueil n'était pas prioritaire. Après l'ajout de `fetchPriority="high"`, le LCP mesuré est passé de 1,8 s à 1,0 s.
