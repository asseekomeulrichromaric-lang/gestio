# GestiO — gestion des emprunts d'ordinateurs (École 241)

Interface Next.js pour la gestion des emprunts du parc informatique.

Les écrans actuellement intégrés sont la connexion, la réinitialisation du mot de passe, le parc informatique et l'ajout d'un ordinateur. Les données affichées sont des exemples ; l'authentification, les envois d'e-mail et l'enregistrement en base ne sont pas encore branchés.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build
```

Le schéma PostgreSQL est défini dans `prisma/schema.prisma`. La migration initiale crée les tables, les relations, les index partiels et la contrainte de clôture des emprunts. Les champs supplémentaires du formulaire d'inventaire sont conservés dans le modèle `Ordinateur`.
