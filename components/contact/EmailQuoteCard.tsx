import { Mail, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';
import { CopyEmailButton } from '@/components/contact/CopyEmailButton';

const EMAIL_SUBJECT = 'Demande de devis';

const EMAIL_BODY = [
  'Bonjour,',
  '',
  'Je souhaite obtenir un devis gratuit.',
  '',
  'Prestation souhaitée : ',
  'Ville du chantier : ',
  'Description du projet : ',
  '',
  'Nom : ',
  'Téléphone : ',
  '',
  'Merci.',
].join('\n');

const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(EMAIL_BODY)}`;
const phoneHref = `tel:${siteConfig.phone.replace(/\s/g, '')}`;

const TIPS = [
  'La prestation souhaitée',
  'La ville du chantier',
  'Une description du projet (les photos sont les bienvenues)',
  'Votre nom et votre numéro de téléphone',
];

export function EmailQuoteCard() {
  return (
    <div className="bg-cream-50 rounded-xl p-6 md:p-8 border-2 border-cream-200 shadow-lg space-y-6">
      <div className="space-y-3">
        <h2 className="text-2xl font-bold text-forest-900">Demander un devis gratuit</h2>
        <p className="text-forest-700">
          Cliquez sur le bouton ci-dessous : votre messagerie s&apos;ouvre avec un email pré-rempli. Il ne
          vous reste plus qu&apos;à le compléter et à l&apos;envoyer.
        </p>
      </div>

      <div>
        <p className="font-medium text-forest-900 mb-2">Pensez à nous indiquer :</p>
        <ul className="space-y-1.5 text-forest-700">
          {TIPS.map((tip) => (
            <li key={tip} className="flex gap-2">
              <span className="text-forest-600" aria-hidden="true">✓</span>
              {tip}
            </li>
          ))}
        </ul>
      </div>

      <a
        href={mailtoHref}
        className="w-full inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white rounded-lg bg-gradient-to-r from-forest-600 to-forest-700 hover:from-forest-700 hover:to-forest-800 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
      >
        <Mail className="w-5 h-5 mr-2" aria-hidden="true" />
        Écrire un email
      </a>

      <div className="space-y-2 text-sm text-forest-700">
        <p>
          Votre messagerie ne s&apos;ouvre pas ? Écrivez-nous directement à{' '}
          <span className="font-semibold text-forest-900 break-all">{siteConfig.email}</span>{' '}
          <CopyEmailButton email={siteConfig.email} />
        </p>
        <p className="flex items-center gap-1.5">
          <Phone className="w-4 h-4 text-forest-600" aria-hidden="true" />
          Ou appelez-nous au{' '}
          <a href={phoneHref} className="font-semibold text-forest-600 underline hover:text-forest-700">
            {siteConfig.phone}
          </a>
        </p>
      </div>
    </div>
  );
}
