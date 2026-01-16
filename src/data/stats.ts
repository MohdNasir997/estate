export interface Stat {
  id: string;
  value: string;
  label: string;
  iconName?: string;
}

export const heroStats: Stat[] = [
  {
    id: '1',
    value: '200+',
    label: 'Projects Complete',
  },
  {
    id: '2',
    value: '70+',
    label: 'Happy Clients',
  },
  {
    id: '3',
    value: '$10M+',
    label: 'Project Value',
  },
];

export const teamStats: Stat[] = [
  {
    id: '1',
    value: '200+',
    label: 'Projects Complete',
  },
  {
    id: '2',
    value: '70+',
    label: 'Happy Clients',
  },
  {
    id: '3',
    value: '$10M+',
    label: 'Project Value',
  },
  {
    id: '4',
    value: '90%',
    label: 'Client Retention Rate',
  },
];

export const featuredAgentStats: Stat[] = [
  {
    id: '1',
    value: '10+',
    label: 'Featured Agents',
  },
  {
    id: '2',
    value: '5/5',
    label: 'Star Rating',
  },
];
