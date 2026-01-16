import { Badge } from '@/components/ui/badge';

interface PropertyBadgeProps {
  type: 'sale' | 'rent';
}

export function PropertyBadge({ type }: PropertyBadgeProps) {
  const badgeStyles = {
    sale: 'bg-green-600 text-white hover:bg-green-700',
    rent: 'bg-blue-600 text-white hover:bg-blue-700',
  };

  const labels = {
    sale: 'For Sale',
    rent: 'For Rent',
  };

  return (
    <Badge className={badgeStyles[type]}>
      {labels[type]}
    </Badge>
  );
}
