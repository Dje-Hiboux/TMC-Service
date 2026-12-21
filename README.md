# TMC Service - Site Web

Site web professionnel pour TMC Service, entreprise d'élagage, abattage, entretien de jardins et aménagement paysager dans les Yvelines (78).

## 🚀 Technologies

- **Framework**: Next.js 13.5 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **TypeScript**: 5.2

## 📦 Installation

```bash
npm install
```

## 🛠️ Développement

```bash
npm run dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

## 🏗️ Build

```bash
npm run build
npm start
```

## 📁 Structure du projet

```
├── app/                    # Pages Next.js (App Router)
│   ├── page.tsx           # Page d'accueil
│   ├── services/          # Page services
│   ├── contact/           # Page contact
│   ├── layout.tsx         # Layout principal
│   ├── robots.ts          # Configuration robots.txt
│   └── sitemap.ts         # Génération du sitemap
├── components/
│   ├── layout/            # Header, Footer, MobileBar
│   ├── ui/                # Composants shadcn/ui
│   ├── ui-custom/         # Composants personnalisés
│   └── JsonLd.tsx         # Structured data SEO
├── lib/
│   ├── siteConfig.ts      # Configuration centralisée
│   └── utils.ts           # Utilitaires
├── public/
│   ├── logo.png           # Logo TMC Service
│   └── realisations/      # Images des réalisations
└── tailwind.config.ts     # Configuration Tailwind
```

## 🌐 Déploiement

### Vercel

Le site est hébergé sur Vercel (projet de l'équipe « TMC GENERAL SERVICES »). Chaque push sur `main` déclenche un déploiement en production.

En offre Hobby avec un dépôt privé, Vercel ne déploie que les commits dont l'auteur est le propriétaire du compte. Sinon, le déploiement est bloqué : lancez-le depuis le tableau de bord (*Deployments → Create Deployment*, branche `main`).

### Variables d'environnement

Copier `.env.example` vers `.env` et configurer :
- `NEXT_PUBLIC_SITE_URL`: URL du site en production
- `NEXT_PUBLIC_PHONE`: Numéro de téléphone
- `NEXT_PUBLIC_EMAIL`: Email de contact

Les variables `NEXT_PUBLIC_*` sont intégrées **au moment du build**. Sur Vercel, ajoutez-les dans *Settings → Environment Variables*, puis relancez un déploiement.

## ✉️ Demande de devis

La page `/contact` n'a pas de formulaire : le bouton « Écrire un email » (`components/contact/EmailQuoteCard.tsx`) ouvre la messagerie du visiteur avec un email pré-rempli adressé à `siteConfig.email`. L'adresse est aussi affichée avec un bouton « Copier l'adresse » pour les visiteurs qui utilisent un webmail.

Les informations de la page `/mentions-legales` proviennent de `siteConfig.legal` (`lib/siteConfig.ts`).

## 📱 SEO & Performance

- ✅ Métadonnées optimisées (Open Graph, Twitter Cards)
- ✅ Structured Data (JSON-LD LocalBusiness)
- ✅ Sitemap.xml automatique
- ✅ Robots.txt configuré
- ✅ Images optimisées avec next/image
- ✅ Responsive design (mobile-first)
- ✅ 54+ mots-clés SEO ciblés

## 📞 Contact

TMC Service - Du sol à la cime
Email: tmcgeneralservice@gmail.com
Zone: Yvelines (78) - Région parisienne
