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

### OVH / Hébergement classique

1. Build le projet :
```bash
npm run build
```

2. Déployer les fichiers suivants :
   - `.next/` (dossier de build)
   - `public/`
   - `package.json`
   - `next.config.js`

3. Sur le serveur, installer les dépendances et démarrer :
```bash
npm install --production
npm start
```

### Variables d'environnement

Copier `.env.example` vers `.env` et configurer :
- `NEXT_PUBLIC_SITE_URL`: URL du site en production
- `NEXT_PUBLIC_PHONE`: Numéro de téléphone
- `NEXT_PUBLIC_EMAIL`: Email de contact
- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` : identifiants EmailJS du formulaire de contact (voir ci-dessous)

Les variables `NEXT_PUBLIC_*` sont intégrées **au moment du build**. Sur Netlify, ajoutez-les dans *Site configuration → Environment variables*, puis relancez un déploiement.

## ✉️ Formulaire de contact (EmailJS)

Le formulaire (`components/contact/ContactForm.tsx`) envoie les demandes via [EmailJS](https://www.emailjs.com), sans serveur. Tant que les 3 variables EmailJS ne sont pas renseignées, chaque envoi affiche un message d'erreur proposant le téléphone et un email pré-rempli.

1. **Service** : *Email Services → Add New Service → Gmail*, connecter `tmcgeneralservice@gmail.com`. Noter le *Service ID*.
2. **Template** : *Email Templates → Create New Template*.
   - **To Email** : saisir l'adresse en dur (`tmcgeneralservice@gmail.com`). Ne jamais utiliser une variable ici : la clé publique est visible dans le navigateur, et un destinataire variable permettrait à n'importe qui d'envoyer des emails depuis votre compte.
   - **Reply To** : `{{reply_to}}` (pour répondre directement au client).
   - **Subject** : `Demande de devis – {{prestation}} – {{ville}}`
   - **Contenu** :
     ```
     Nom : {{from_name}}
     Téléphone : {{from_phone}}
     Email : {{from_email}}
     Prestation : {{prestation}}
     Ville : {{ville}}

     {{message}}
     ```
   - Noter le *Template ID*.
3. **Clé publique** : *Account → General → Public Key*.
4. **Sécurité** : dans *Account → Security*, limiter l'utilisation au domaine `tmc-service.fr` et laisser désactivé l'accès à l'API depuis des applications hors navigateur.
5. Renseigner les 3 valeurs dans `.env` (local) et dans Netlify, puis redéployer.

Protections anti-spam intégrées : champ piège invisible, délai minimal de remplissage, blocage des navigateurs automatisés et limitation à un envoi toutes les 30 secondes.

Avant la mise en ligne, complétez les champs `[À compléter]` de `siteConfig.legal` (`lib/siteConfig.ts`), affichés sur la page `/mentions-legales`.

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
