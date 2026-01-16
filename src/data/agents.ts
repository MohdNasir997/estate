export interface Agent {
  id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  propertiesSold: number;
  email?: string;
  phone?: string;
  linkedin?: string;
}

export const agents: Agent[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Senior Real Estate Agent',
    image: '/assets/agent_1.jpg',
    rating: 5,
    propertiesSold: 45,
    email: 'sarah.johnson@estate.com',
    phone: '+1 (555) 123-4567',
    linkedin: 'https://linkedin.com/in/sarahjohnson',
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Property Specialist',
    image: '/assets/agent_2.jpg',
    rating: 5,
    propertiesSold: 38,
    email: 'michael.chen@estate.com',
    phone: '+1 (555) 234-5678',
    linkedin: 'https://linkedin.com/in/michaelchen',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    role: 'Luxury Homes Expert',
    image: '/assets/agent_3.jpg',
    rating: 5,
    propertiesSold: 52,
    email: 'emily.rodriguez@estate.com',
    phone: '+1 (555) 345-6789',
    linkedin: 'https://linkedin.com/in/emilyrodriguez',
  },
  {
    id: '4',
    name: 'David Thompson',
    role: 'CEO & Founder',
    image: '/assets/ceo.jpg',
    rating: 5,
    propertiesSold: 120,
    email: 'david.thompson@estate.com',
    phone: '+1 (555) 456-7890',
    linkedin: 'https://linkedin.com/in/davidthompson',
  },
  {
    id: '5',
    name: 'Jennifer Williams',
    role: 'Operations Manager',
    image: '/assets/manager.jpg',
    rating: 5,
    propertiesSold: 67,
    email: 'jennifer.williams@estate.com',
    phone: '+1 (555) 567-8901',
    linkedin: 'https://linkedin.com/in/jenniferwilliams',
  },
];

export const featuredAgents = agents.slice(0, 3);
export const leadership = agents.slice(3, 5);

export function getAgentById(id: string): Agent | undefined {
  return agents.find((a) => a.id === id);
}
