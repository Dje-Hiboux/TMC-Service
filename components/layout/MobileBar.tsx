'use client';

import { Phone, FileText } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export function MobileBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white border-t border-cream-200 shadow-lg">
      <div className="grid grid-cols-2 gap-2 p-3">
        <a
          href={`tel:${siteConfig.phone}`}
          className="flex items-center justify-center space-x-2 bg-forest-600 text-white px-4 py-3 rounded-lg hover:bg-forest-700 transition-colors font-medium"
        >
          <Phone className="w-5 h-5" />
          <span>Appeler</span>
        </a>
        <a
          href="/contact"
          className="flex items-center justify-center space-x-2 bg-moss-500 text-forest-900 px-4 py-3 rounded-lg hover:bg-moss-600 transition-colors font-medium"
        >
          <FileText className="w-5 h-5" />
          <span>Devis</span>
        </a>
      </div>
    </div>
  );
}
