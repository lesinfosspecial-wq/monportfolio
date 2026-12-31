# Portfolio — Emmanuel Turanus SANTOS

Site portfolio Next.js prêt à déployer sur Vercel.

## Lancer en local

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Déployer sur Vercel

1. Créer un compte sur [vercel.com](https://vercel.com).
2. Pousser ce dossier sur GitHub (ou importer le projet directement).
3. Dans Vercel : **Add New Project** → importer le dépôt.
4. Framework détecté : **Next.js**. Laisser les réglages par défaut.
5. Cliquer sur **Deploy**.

## CV

Le bouton **Télécharger le CV** génère un PDF à partir du contenu du portfolio.

Modifie uniquement `src/lib/content.ts` : le CV français et anglais se mettent à jour tout seuls. Aucun PDF à remplacer à la main.

## Contenu

Le texte du site est centralisé dans `src/lib/content.ts` (français et anglais).

## Ajouter les liens des projets

Ouvre `src/lib/content.ts` et cherche le bloc `projectLinks`.

Colle l’URL complète entre les guillemets :

```ts
export const projectLinks = {
  mirheTv: "https://ton-lien.com",
  agriConnect: "https://autre-lien.com",
};
```

Laisse `""` si le lien n’existe pas encore : le bouton **Voir le projet** n’apparaîtra que pour les projets qui ont une URL `https://...`.
