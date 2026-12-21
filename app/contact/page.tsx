import type { Metadata } from 'next';
import { Phone, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';
import { EmailQuoteCard } from '@/components/contact/EmailQuoteCard';

export const metadata: Metadata = {
  title: 'Contact et devis gratuit',
  description:
    "Demandez votre devis gratuit pour l'élagage, l'abattage, l'entretien de jardin, la création paysagère ou le terrassement dans les Yvelines (78). Réponse sous 24 à 48 h.",
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-forest-50 via-cream-50 to-moss-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-forest-900">
              Contactez-nous
            </h1>
            <p className="text-xl text-forest-700">
              Une question ? Un projet ? Demandez votre devis gratuit dès maintenant.
            </p>
            <p className="text-xl text-forest-700">
              Nous vous répondons rapidement.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div>
                <h2 className="text-3xl font-bold text-forest-900 mb-8">
                  Nos coordonnées
                </h2>
                <div className="space-y-6 mb-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-forest-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-forest-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-forest-900 mb-1">Téléphone</h3>
                      <a
                        href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
                        className="text-lg text-forest-600 hover:text-forest-700"
                      >
                        {siteConfig.phone.trim()}
                      </a>
                      <p className="text-sm text-forest-600 mt-1">
                        Du lundi au vendredi, 8h-18h
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-forest-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-forest-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-forest-900 mb-1">Email</h3>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-lg text-forest-600 hover:text-forest-700"
                      >
                        {siteConfig.email}
                      </a>
                      <p className="text-sm text-forest-600 mt-1">
                        Réponse sous 24h
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-forest-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-forest-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-forest-900 mb-1">Zone d’intervention</h3>
                      <p className="text-forest-700">
                        {siteConfig.zone}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <EmailQuoteCard />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-forest-900 mb-6">
              Pourquoi demander un devis ?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-8">
              <div>
                <div className="text-4xl mb-3">✓</div>
                <h3 className="font-bold text-forest-900 mb-2">Gratuit</h3>
                <p className="text-forest-700">
                  Estimation sans engagement après visite technique
                </p>
              </div>
              <div>
                <div className="text-4xl mb-3">✓</div>
                <h3 className="font-bold text-forest-900 mb-2">Rapide</h3>
                <p className="text-forest-700">
                  Réponse sous 24-48h et intervention rapide
                </p>
              </div>
              <div>
                <div className="text-4xl mb-3">✓</div>
                <h3 className="font-bold text-forest-900 mb-2">Personnalisé</h3>
                <p className="text-forest-700">
                  Devis adapté à votre projet et votre budget
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
