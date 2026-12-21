import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import { siteConfig, navLinks } from '@/lib/siteConfig';

export function Footer() {
  return (
    <footer className="bg-forest-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">{siteConfig.name}</h3>
            <p className="text-moss-200 mb-4">{siteConfig.slogan}</p>
            <p className="text-moss-200 text-sm">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-moss-200 hover:text-moss-100 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center space-x-2 text-moss-200 hover:text-moss-100 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center space-x-2 text-moss-200 hover:text-moss-100 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li className="flex items-start space-x-2 text-moss-200">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
                <span>{siteConfig.zone}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="inline-flex flex-wrap justify-center gap-4 text-sm text-moss-300">
            <span>SIRET: {siteConfig.siret}</span>
            <span>•</span>
            <span>Entreprise assurée et certifiée</span>
            <span>•</span>
            <Link href="/mentions-legales" className="hover:text-moss-100 underline transition-colors">
              Mentions légales et confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
