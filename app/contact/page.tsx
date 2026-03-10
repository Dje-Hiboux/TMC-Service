'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';
import { Button } from '@/components/ui-custom/Button';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    nom: '',
    telephone: '',
    email: '',
    prestation: '',
    ville: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = `Demande de devis - ${formData.prestation}`;
    const body = `
Nom: ${formData.nom}
Téléphone: ${formData.telephone}
Email: ${formData.email}
Prestation: ${formData.prestation}
Ville: ${formData.ville}

Message:
${formData.message}
    `.trim();

    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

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
                        href={`tel:${siteConfig.phone}`}
                        className="text-lg text-forest-600 hover:text-forest-700"
                      >
                        {siteConfig.phone}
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
                <div className="bg-cream-50 rounded-xl p-6 md:p-8 border-2 border-cream-200 shadow-lg">
                  <h2 className="text-2xl font-bold text-forest-900 mb-6">
                    Demander un devis gratuit
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label htmlFor="nom" className="block text-forest-900 font-medium mb-2">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        id="nom"
                        name="nom"
                        required
                        value={formData.nom}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border-2 border-cream-300 focus:border-forest-500 focus:ring-2 focus:ring-forest-200 focus:outline-none transition-colors bg-white"
                        placeholder="Jean Dupont"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="telephone" className="block text-forest-900 font-medium mb-2">
                          Téléphone *
                        </label>
                        <input
                          type="tel"
                          id="telephone"
                          name="telephone"
                          required
                          value={formData.telephone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border-2 border-cream-300 focus:border-forest-500 focus:ring-2 focus:ring-forest-200 focus:outline-none transition-colors bg-white"
                          placeholder="06 XX XX XX XX"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-forest-900 font-medium mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border-2 border-cream-300 focus:border-forest-500 focus:ring-2 focus:ring-forest-200 focus:outline-none transition-colors bg-white"
                          placeholder="jean.dupont@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="prestation" className="block text-forest-900 font-medium mb-2">
                        Prestation souhaitée *
                      </label>
                      <select
                        id="prestation"
                        name="prestation"
                        required
                        value={formData.prestation}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border-2 border-cream-300 focus:border-forest-500 focus:ring-2 focus:ring-forest-200 focus:outline-none transition-colors bg-white"
                      >
                        <option value="">Sélectionnez une prestation</option>
                        <option value="Élagage & Abattage">Élagage & Abattage</option>
                        <option value="Entretien de jardins">Entretien de jardins</option>
                        <option value="Création paysagère">Création paysagère</option>
                        <option value="Terrassement & VRD">Terrassement & VRD</option>
                        <option value="Autre">Autre</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="ville" className="block text-forest-900 font-medium mb-2">
                        Ville *
                      </label>
                      <input
                        type="text"
                        id="ville"
                        name="ville"
                        required
                        value={formData.ville}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border-2 border-cream-300 focus:border-forest-500 focus:ring-2 focus:ring-forest-200 focus:outline-none transition-colors bg-white"
                        placeholder="Versailles"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-forest-900 font-medium mb-2">
                        Votre message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border-2 border-cream-300 focus:border-forest-500 focus:ring-2 focus:ring-forest-200 focus:outline-none resize-none transition-colors bg-white"
                        placeholder="Décrivez-nous votre projet en quelques mots..."
                      />
                    </div>

                    <Button type="submit" variant="primary" size="lg" className="w-full">
                      <Send className="w-5 h-5 mr-2" />
                      Envoyer ma demande
                    </Button>

                    <p className="text-sm text-forest-600 text-center">
                      * Champs obligatoires
                    </p>
                  </form>
                </div>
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
