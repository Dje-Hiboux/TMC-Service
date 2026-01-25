import type { Metadata } from 'next';
import { Phone, TreePine, Sprout, Fence, HardHat, CheckCircle } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';
import { Button } from '@/components/ui-custom/Button';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Services Élagage, Entretien Jardin, VRD Yvelines (78) | Paysagiste',
  description: 'Services complets en Île-de-France : élagage et abattage d\'arbres, entretien de jardins, création paysagère, terrassement et VRD dans les Yvelines (78) et région parisienne. Devis gratuit.',
};

const servicesDetails = [
  {
    icon: TreePine,
    title: "Élagage & Abattage",
    description: "Taille et abattage d'arbres en toute sécurité",
    details: "Nos élagueurs professionnels interviennent pour l'élagage, l'abattage et le dessouchage d'arbres. Abattage directionnel ou démontage selon les contraintes. Intervention en zone difficile (au-dessus d'un toit, zone étroite). Dessouchage par rognage : la souche est transformée en copeaux mélangés à la terre, procédé écologique qui n'abîme pas le terrain.",
    image: "https://images.pexels.com/photos/4206122/pexels-photo-4206122.jpeg",
    prestations: [
      "Élagage de toutes hauteurs",
      "Abattage sécurisé",
      "Dessouchage par rognage",
      "Taille de haies"
    ]
  },
  {
    icon: Sprout,
    title: "Entretien de Jardins",
    description: "Votre jardin comme une véritable 5ᵉ pièce à vivre",
    details: "Le jardin est aujourd’hui bien plus qu’un simple extérieur : c’est une extension de votre maison, un espace de détente et de convivialité. Chez TMC Service, nous vous accompagnons pour conserver un jardin propre, harmonieux et parfaitement entretenu tout au long de l’année.",
    image: "https://images.pexels.com/photos/1453499/pexels-photo-1453499.jpeg",
    prestations: [
      "Tonte de pelouse",
      "Taille arbustes et rosiers",
      "Désherbage",
      "Ramassage feuilles mortes"
    ]
  },
  {
    icon: Fence,
    title: "Création Paysagère",
    description: "Terrasses, allées et aménagements sur-mesure",
    details: "Transformez votre extérieur grâce à nos solutions d’aménagement paysager sur-mesure, pensées pour allier esthétique, confort et durabilité. Nous vous accompagnons à chaque étape de votre projet, de la conception jusqu’à la réalisation finale. Faciles à entretenir, nos aménagements apportent une réelle valeur ajoutée à votre propriété.",
    image: "https://images.pexels.com/photos/11954509/pexels-photo-11954509.jpeg",
    prestations: [
      "Terrasses béton",
      "Allées carrossables",
      "Pavés et dallages",
      "Clôtures et portails"
    ]
  },
  {
    icon: HardHat,
    title: "Terrassement & VRD",
    description: "Voirie, réseaux et préparation de terrain",
    details: "TMC Service réalise tous vos travaux de terrassement et VRD (Voirie et Réseaux Divers), en neuf comme en rénovation. Nous intervenons pour préparer votre terrain dans les meilleures conditions avant tout projet de construction ou d’aménagement extérieur. Grâce à notre matériel professionnel et à notre expertise technique, nous garantissons un travail précis, durable et conforme aux exigences du terrain.",
    image: "https://images.pexels.com/photos/33404224/pexels-photo-33404224.jpeg",
    prestations: [
      "Terrassement général",
      "Préparation de plateforme et mise à niveau",
      "Décaissement et nivellement du sol",
      "Tranchées pour réseaux"
    ]
  }
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative bg-forest-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.pexels.com/photos/957024/forest-trees-perspective-bright-957024.jpeg"
            alt="Services paysagers"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-forest-900/90 via-forest-800/80 to-moss-900/90"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
              <span className="bg-gradient-to-r from-moss-300 via-white to-cream-200 bg-clip-text text-transparent drop-shadow-lg">
                Nos Services
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-moss-100 leading-relaxed font-medium">
              TMC Service vous accompagne dans tous vos projets d'espaces verts et d'aménagement extérieur en Île-de-France.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-gradient-to-b from-white via-cream-50 to-moss-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {servicesDetails.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={service.title}
                  className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-6 lg:gap-16 items-center`}
                >
                  <div className="w-full max-w-sm mx-auto lg:max-w-none lg:flex-1">
                    <div className="relative group overflow-hidden rounded-2xl lg:rounded-3xl shadow-xl lg:shadow-2xl">
                      <div className="aspect-[3/2] lg:aspect-[4/3] relative">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/40 via-transparent to-transparent"></div>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 w-full space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-forest-600 to-moss-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                        <Icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-forest-900 mb-2">
                          {service.title}
                        </h2>
                        <p className="text-lg md:text-xl text-forest-600 font-medium">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <p className="text-base md:text-lg text-forest-700 leading-relaxed text-justify">
                      {service.details}
                    </p>

                    <div className="bg-white rounded-xl p-5 md:p-6 border-2 border-cream-200 shadow-lg">
                      <h3 className="text-lg md:text-xl font-bold text-forest-900 mb-4 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-moss-600" />
                        Nos prestations
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.prestations.map((prestation) => (
                          <li key={prestation} className="flex items-start gap-2">
                            <span className="w-2 h-2 bg-forest-600 rounded-full mt-2 flex-shrink-0"></span>
                            <span className="text-forest-700 text-sm md:text-base font-medium">{prestation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-32 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg"
            alt="Contactez-nous"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-900/95 via-forest-800/90 to-moss-900/95"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Besoin d'un devis personnalisé ?
          </h2>
          <p className="text-xl md:text-2xl text-moss-100 mb-10 leading-relaxed">
            Contactez-nous pour discuter de votre projet. Devis gratuit et sans engagement.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Button href="/contact" variant="secondary" size="lg">
              Demander un devis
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
