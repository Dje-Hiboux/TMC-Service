import { CheckCircle } from 'lucide-react';

interface FeatureBadgeProps {
  text: string;
}

export function FeatureBadge({ text }: FeatureBadgeProps) {
  return (
    <div className="flex items-center space-x-2 bg-moss-50 border border-moss-200 rounded-lg px-4 py-3">
      <CheckCircle className="w-5 h-5 text-forest-600 flex-shrink-0" />
      <span className="text-forest-900 font-medium">{text}</span>
    </div>
  );
}
