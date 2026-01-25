import Link from 'next/link';
import { TreePine, Sprout, Fence, HardHat } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
}

const iconMap = {
  TreePine,
  Sprout,
  Fence,
  HardHat
};

export function ServiceCard({ title, description, icon, href }: ServiceCardProps) {
  const Icon = iconMap[icon as keyof typeof iconMap] || TreePine;

  return (
    <Link
      href={href}
      className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-cream-200 hover:border-forest-300"
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-moss-100 flex items-center justify-center group-hover:bg-moss-200 transition-colors">
          <Icon className="w-8 h-8 text-forest-600" />
        </div>
        <h3 className="text-xl font-bold text-forest-900 group-hover:text-forest-600 transition-colors">
          {title}
        </h3>
        <p className="text-forest-700">
          {description}
        </p>
        <span className="text-forest-600 font-medium group-hover:underline">
          En savoir plus →
        </span>
      </div>
    </Link>
  );
}
