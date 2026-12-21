import type { Metadata } from 'next';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Mentions légales et confidentialité',
  description: `Mentions légales et politique de confidentialité du site ${siteConfig.name}.`,
  alternates: { canonical: '/mentions-legales' },
};

const { legal } = siteConfig;

function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 space-y-3">
      <h2 className="text-2xl font-bold text-forest-900">{title}</h2>
      <div className="space-y-3 text-forest-800 leading-relaxed">{children}</div>
    </section>
  );
}

export default function MentionsLegalesPage() {
  return (
    <div className="bg-white py-16 md:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <h1 className="text-4xl md:text-5xl font-bold text-forest-900">
          Mentions légales et confidentialité
        </h1>

        <Section title="Éditeur du site">
          <ul className="space-y-1">
            <li>Raison sociale : {legal.companyName}</li>
            <li>Forme juridique : {legal.legalForm}</li>
            <li>SIRET : {siteConfig.siret}</li>
            <li>TVA : {legal.vatNumber}</li>
            <li>Siège social : {legal.headOffice}</li>
            <li>Téléphone : {siteConfig.phone}</li>
            <li>
              Email :{' '}
              <a href={`mailto:${siteConfig.email}`} className="underline hover:text-forest-600">
                {siteConfig.email}
              </a>
            </li>
            <li>Responsable de la publication : {legal.publicationDirector}</li>
          </ul>
        </Section>

        <Section title="Hébergement">
          <p>
            {legal.host.name}, {legal.host.address} :{' '}
            <a href={legal.host.website} className="underline hover:text-forest-600" rel="noopener noreferrer">
              {legal.host.website.replace('https://', '')}
            </a>
          </p>
        </Section>

        <Section title="Propriété intellectuelle">
          <p>
            Les textes, photographies de réalisations et le logo présents sur ce site sont la propriété de{' '}
            {legal.companyName}, sauf mention contraire. Toute reproduction sans autorisation préalable est
            interdite.
          </p>
        </Section>

        <Section id="donnees-personnelles" title="Données personnelles">
          <p>
            <strong>Responsable du traitement :</strong> {legal.companyName}, joignable à{' '}
            <a href={`mailto:${siteConfig.email}`} className="underline hover:text-forest-600">
              {siteConfig.email}
            </a>
            .
          </p>
          <p>
            <strong>Données collectées :</strong> via le formulaire de contact, nous recueillons votre nom,
            numéro de téléphone, adresse email, la prestation souhaitée, la ville du chantier et votre
            message.
          </p>
          <p>
            <strong>Finalité et base légale :</strong> ces données servent uniquement à répondre à votre
            demande et à établir un devis (mesures précontractuelles prises à votre demande, article 6.1.b
            du RGPD). Elles ne sont ni revendues, ni utilisées à des fins de prospection publicitaire.
          </p>
          <p>
            <strong>Destinataires :</strong> les données sont destinées à {legal.companyName}. Pour
            l&apos;acheminement du formulaire, elles transitent par notre prestataire EmailJS, qui agit en
            tant que sous-traitant et peut héberger des données hors de l&apos;Union européenne, avec les
            garanties prévues par le RGPD.
          </p>
          <p>
            <strong>Durée de conservation :</strong> {legal.dataRetention}, sauf si un contrat est conclu,
            auquel cas les données sont conservées pendant la durée légale applicable.
          </p>
          <p>
            <strong>Vos droits :</strong> vous disposez d&apos;un droit d&apos;accès, de rectification,
            d&apos;effacement, d&apos;opposition, de limitation et de portabilité de vos données. Pour les
            exercer, écrivez-nous à{' '}
            <a href={`mailto:${siteConfig.email}`} className="underline hover:text-forest-600">
              {siteConfig.email}
            </a>
            . Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la
            CNIL (
            <a href="https://www.cnil.fr" className="underline hover:text-forest-600" rel="noopener noreferrer">
              cnil.fr
            </a>
            ).
          </p>
        </Section>

        <Section title="Cookies">
          <p>
            Ce site n&apos;utilise aucun cookie publicitaire ni outil de mesure d&apos;audience. Seule une
            donnée technique est enregistrée dans votre navigateur lors de l&apos;envoi du formulaire, afin de
            limiter les envois répétés.
          </p>
        </Section>
      </div>
    </div>
  );
}
