export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export const services: Service[] = [
  {
    id: '1',
    title: 'Property Sales',
    description: 'Expert guidance for selling your property at the best market value.',
    iconName: 'Home',
  },
  {
    id: '2',
    title: 'Buyer Representation',
    description: 'Dedicated support to find your perfect home within budget.',
    iconName: 'User',
  },
  {
    id: '3',
    title: 'Rental Management',
    description: 'Complete rental property management for hassle-free income.',
    iconName: 'Calendar',
  },
  {
    id: '4',
    title: 'Property Valuation',
    description: 'Accurate market valuations to make informed decisions.',
    iconName: 'DollarSign',
  },
  {
    id: '5',
    title: 'Investment Consulting',
    description: 'Strategic advice for real estate investment opportunities.',
    iconName: 'TrendingUp',
  },
  {
    id: '6',
    title: 'Legal Assistance',
    description: 'Comprehensive legal support for all real estate transactions.',
    iconName: 'FileText',
  },
];
