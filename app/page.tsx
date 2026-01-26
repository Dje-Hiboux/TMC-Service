import type { Metadata } from 'next';
import { Phone, Shield, Leaf, Sparkles, TreePine, Sprout, Fence, Construction, CheckCircle, Award } from 'lucide-react';
import { siteConfig, faqData } from '@/lib/siteConfig';
import { Button } from '@/components/ui-custom/Button';
import { ServiceCard } from '@/components/ui-custom/ServiceCard';
import { FAQ } from '@/components/ui-custom/FAQ';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Élagage, Abattage & Entretien Jardin Yvelines (78) | Région Parisienne',
  description: 'Expert en élagage, abattage d\'arbres, entretien de jardins et aménagement paysager en Île-de-France. Intervention rapide dans les Yvelines (78) et région parisienne. Devis gratuit, entreprise assurée.',
};

export default function HomePage() {
  return (
    <>
      <section className="relative bg-forest-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.pexels.com/photos/957024/forest-trees-perspective-bright-957024.jpeg"
            alt="Arbres majestueux"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-forest-900/90 via-forest-800/80 to-moss-900/90"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="flex flex-col items-center">
              <div className="relative group mb-4">
                <div className="absolute inset-0 bg-gradient-to-r from-moss-400 via-cream-300 to-moss-400 rounded-full blur-3xl opacity-40 group-hover:opacity-60 transition-opacity duration-700 animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-forest-600/20 to-moss-600/20 rounded-full blur-xl"></div>
                <div className="relative w-40 h-40 md:w-52 md:h-52 lg:w-64 lg:h-64">
                  <Image
                    src="/logo.png"
                    alt="TMC Service"
                    fill
                    className="object-contain drop-shadow-[0_0_40px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-all duration-700"
                    priority
                  />
                </div>
              </div>
            </div>
            <p className="text-lg md:text-xl text-moss-100 leading-relaxed font-medium">
              <span className="text-moss-300 font-bold">Du sol à la cime</span>, nous transformons vos espaces extérieurs
            </p>
            <p className="text-base md:text-lg text-moss-200 max-w-2xl mx-auto">
              Élagage, abattage, création paysagère et entretien de jardins. Des années d'expertise à votre service en Ile de France et dans les Yvelines.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Button href="/contact" variant="secondary" size="lg">
                Demander un devis gratuit
              </Button>
              <Button href="/services" variant="outline" size="lg">
                Découvrir nos services
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-3 bg-forest-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 text-white text-sm md:text-base">
            {siteConfig.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-moss-400 rounded-full"></div>
                <span className="font-semibold">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-forest-900 mb-3">
              Nos Services
            </h2>
            <p className="text-lg md:text-xl text-forest-700 max-w-3xl mx-auto">
              Une gamme complète pour tous vos besoins en espaces verts
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[3/2] md:aspect-[4/3] relative">
                <Image
                  src="https://images.pexels.com/photos/4206122/pexels-photo-4206122.jpeg"
                  alt="Élagage et abattage"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/95 via-forest-900/60 to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8 text-white">
                <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                  <TreePine className="w-7 h-7 md:w-8 md:h-8 text-moss-400" />
                  <h3 className="text-lg md:text-2xl font-bold">Élagage & Abattage</h3>
                </div>
                <p className="text-moss-100 text-sm md:text-lg mb-3 md:mb-4 line-clamp-2 md:line-clamp-none">Taille et abattage d'arbres en toute sécurité</p>
                <Button href="/services" variant="outline" size="sm">En savoir plus</Button>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[3/2] md:aspect-[4/3] relative">
                <Image
                  src="https://images.pexels.com/photos/1453499/pexels-photo-1453499.jpeg"
                  alt="Entretien de jardins"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/95 via-forest-900/60 to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8 text-white">
                <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                  <Sprout className="w-7 h-7 md:w-8 md:h-8 text-moss-400" />
                  <h3 className="text-lg md:text-2xl font-bold">Entretien de Jardins</h3>
                </div>
                <p className="text-moss-100 text-sm md:text-lg mb-3 md:mb-4 line-clamp-2 md:line-clamp-none">Un jardin impeccable toute l'année</p>
                <Button href="/services" variant="outline" size="sm">En savoir plus</Button>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[3/2] md:aspect-[4/3] relative">
                <Image
                  src="https://images.pexels.com/photos/11954509/pexels-photo-11954509.jpeg"
                  alt="Création paysagère"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/95 via-forest-900/60 to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8 text-white">
                <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                  <Fence className="w-7 h-7 md:w-8 md:h-8 text-moss-400" />
                  <h3 className="text-lg md:text-2xl font-bold">Création Paysagère</h3>
                </div>
                <p className="text-moss-100 text-sm md:text-lg mb-3 md:mb-4 line-clamp-2 md:line-clamp-none">Terrasses, allées et aménagements sur-mesure</p>
                <Button href="/services" variant="outline" size="sm">En savoir plus</Button>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[3/2] md:aspect-[4/3] relative">
                <Image
                  src="https://images.pexels.com/photos/33404224/pexels-photo-33404224.jpeg"
                  alt="Terrassement et VRD"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/95 via-forest-900/60 to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8 text-white">
                <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                  <Construction className="w-7 h-7 md:w-8 md:h-8 text-moss-400" />
                  <h3 className="text-lg md:text-2xl font-bold">Terrassement & VRD</h3>
                </div>
                <p className="text-moss-100 text-sm md:text-lg mb-3 md:mb-4 line-clamp-2 md:line-clamp-none">Préparation de terrain pour vos projets</p>
                <Button href="/services" variant="outline" size="sm">En savoir plus</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-28 bg-gradient-to-br from-moss-50 via-cream-50 to-forest-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-forest-900 mb-4 md:mb-6">
              Pourquoi choisir TMC Service ?
            </h2>
            <p className="text-lg md:text-xl text-forest-700">L'excellence au service de vos espaces verts</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br from-forest-600 to-forest-700 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-6 shadow-lg">
                <Shield className="w-7 h-7 md:w-10 md:h-10 text-white" />
              </div>
              <h3 className="text-lg md:text-2xl font-bold text-forest-900 mb-2 md:mb-4 text-center">
                Sécurité
              </h3>
              <p className="text-sm md:text-base text-forest-700 text-center leading-relaxed">
                Équipements professionnels et respect des normes
              </p>
            </div>
            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br from-forest-600 to-forest-700 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-6 shadow-lg">
                <Award className="w-7 h-7 md:w-10 md:h-10 text-white" />
              </div>
              <h3 className="text-lg md:text-2xl font-bold text-forest-900 mb-2 md:mb-4 text-center">
                Expertise
              </h3>
              <p className="text-sm md:text-base text-forest-700 text-center leading-relaxed">
                Plus de 15 ans d'expérience dans les espaces verts
              </p>
            </div>
            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br from-forest-600 to-forest-700 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-6 shadow-lg">
                <Leaf className="w-7 h-7 md:w-10 md:h-10 text-white" />
              </div>
              <h3 className="text-lg md:text-2xl font-bold text-forest-900 mb-2 md:mb-4 text-center">
                Écologie
              </h3>
              <p className="text-sm md:text-base text-forest-700 text-center leading-relaxed">
                Respect de l'environnement et pratiques éco-responsables
              </p>
            </div>
            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br from-forest-600 to-forest-700 rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-6 shadow-lg">
                <Sparkles className="w-7 h-7 md:w-10 md:h-10 text-white" />
              </div>
              <h3 className="text-lg md:text-2xl font-bold text-forest-900 mb-2 md:mb-4 text-center">
                Propreté
              </h3>
              <p className="text-sm md:text-base text-forest-700 text-center leading-relaxed">
                Chantier propre et évacuation complète des déchets
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-forest-900 mb-6">
              Nos Réalisations
            </h2>
            <p className="text-xl text-forest-700">
              Découvrez nos projets récents
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { url: '/realisations/WhatsApp Image 2026-01-24 at 21.29.35.jpeg', alt: 'Réalisation TMC Service' },
              { url: '/realisations/WhatsApp Image 2026-01-24 at 21.29.39.jpeg', alt: 'Projet TMC Service' },
              { url: '/realisations/WhatsApp Image 2026-01-24 at 21.29.41 (1).jpeg', alt: 'Aménagement paysager' },
              { url: '/realisations/WhatsApp Image 2026-01-24 at 21.29.41.jpeg', alt: 'Travaux extérieurs' },
              { url: '/realisations/WhatsApp Image 2026-01-24 at 21.29.42 (3).jpeg', alt: 'Entretien espaces verts' },
              { url: '/realisations/WhatsApp Image 2026-01-24 at 21.29.42.jpeg', alt: 'Création paysagère' },
              { url: '/realisations/WhatsApp Image 2026-01-24 at 21.29.43 (1).jpeg', alt: 'Élagage et abattage' },
              { url: '/realisations/WhatsApp Image 2026-01-24 at 21.40.06.jpeg', alt: 'Terrassement' }
            ].map((item, index) => (
              <div
                key={index}
                className="group aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={item.url}
                    alt={item.alt}
                    fill
                    className="object-cover group-hover:scale-110 group-hover:rotate-2 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-cream-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-forest-900 mb-4">
              Questions fréquentes
            </h2>
          </div>
          <FAQ items={faqData} />
        </div>
      </section>

      <section className="relative py-24 md:py-32 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg"
            alt="Jardin professionnel"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-900/95 via-forest-800/90 to-moss-900/95"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-xl md:text-2xl text-moss-100 mb-10 leading-relaxed">
            Demandez votre devis gratuit dès maintenant !
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Button href="/contact" variant="secondary" size="lg">
              Demander un devis gratuit
            </Button>
            <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 text-lg font-semibold text-moss-100 hover:text-white transition-colors">
              <Phone className="w-6 h-6" />
              <span>{siteConfig.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
