export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const faqs: FAQ[] = [
  {
    id: '1',
    question: 'How do I schedule a property viewing?',
    answer: 'Scheduling a property viewing is easy! Simply browse our properties, find one you\'re interested in, and click the "View Details" button. From there, you can request a viewing at a time that works best for you. Alternatively, you can contact any of our agents directly, and they\'ll be happy to arrange a personalized tour of the property.',
    category: 'General'
  },
  {
    id: '2',
    question: 'What documents do I need to buy a property?',
    answer: 'When purchasing a property, you\'ll typically need: proof of identity (passport or driver\'s license), proof of income (pay stubs or tax returns), bank statements for the past 3-6 months, pre-approval letter from your lender, and a good credit report. Our team will guide you through the entire process and provide a complete checklist based on your specific situation.',
    category: 'Buying'
  },
  {
    id: '3',
    question: 'Do you offer property management services?',
    answer: 'Yes, we offer comprehensive property management services for landlords and property owners. Our services include tenant screening, rent collection, property maintenance, regular inspections, and handling tenant concerns. We ensure your investment is well-maintained and generates steady returns while giving you peace of mind.',
    category: 'Services'
  },
  {
    id: '4',
    question: 'How is the property valuation calculated?',
    answer: 'Property valuation is calculated using multiple factors including: location and neighborhood quality, property size and condition, recent comparable sales in the area, current market trends, age of the property, and unique features or upgrades. Our certified appraisers conduct thorough inspections and use advanced market analysis tools to provide accurate valuations.',
    category: 'Services'
  },
  {
    id: '5',
    question: 'What are your commission rates?',
    answer: 'Our commission rates are competitive and transparent. For residential property sales, our standard commission is typically 5-6% of the final sale price, which is split between the buyer\'s and seller\'s agents. For rental properties, we charge one month\'s rent as a finder\'s fee. We offer flexible packages and discounts for multiple properties or long-term clients. Contact us for a personalized quote.',
    category: 'Pricing'
  },
  {
    id: '6',
    question: 'Do you help with financing options?',
    answer: 'Absolutely! We have strong relationships with leading banks and mortgage lenders. Our team can help you explore various financing options including conventional mortgages, FHA loans, VA loans, jumbo loans, and more. We\'ll guide you through the pre-approval process, help you understand different loan terms, and connect you with lenders who offer the best rates for your situation.',
    category: 'Financing'
  },
  {
    id: '7',
    question: 'How long does the buying process typically take?',
    answer: 'The average home buying process takes 30-45 days from offer acceptance to closing, though this can vary. Factors that affect timeline include: mortgage approval process (2-4 weeks), home inspection and negotiations (1-2 weeks), title search and insurance (1-2 weeks), and final walkthrough and closing (1 week). Cash purchases can close much faster, often within 2-3 weeks. We work diligently to keep the process moving smoothly.',
    category: 'Buying'
  },
  {
    id: '8',
    question: 'What areas do you cover?',
    answer: 'We specialize in properties across the greater metropolitan area and surrounding suburbs. Our coverage includes urban downtown districts, family-friendly suburban neighborhoods, luxury waterfront communities, and emerging development areas. Whether you\'re looking for a city apartment, suburban family home, or rural retreat, our extensive network and local expertise ensure we can help you find the perfect property in your desired location.',
    category: 'General'
  },
  {
    id: '9',
    question: 'Can you help me sell my property?',
    answer: 'Yes! We have a proven track record of helping sellers achieve top dollar for their properties. Our comprehensive selling services include: professional property valuation, home staging recommendations, professional photography and virtual tours, targeted marketing campaigns, open house coordination, and expert negotiation. We\'ll create a customized marketing strategy to attract qualified buyers and close the sale quickly and profitably.',
    category: 'Selling'
  },
  {
    id: '10',
    question: 'What makes Vistahaven different from other agencies?',
    answer: 'At Vistahaven, we differentiate ourselves through our client-first approach, extensive local market knowledge, and commitment to excellence. Our team combines decades of experience with innovative technology to provide superior service. We offer 24/7 availability, transparent pricing, personalized attention, and a 90% client satisfaction rate. Our success is built on long-term relationships and referrals from happy clients who trust us with their most important investment.',
    category: 'General'
  }
];

export const faqCategories = [
  'General',
  'Buying',
  'Selling',
  'Services',
  'Pricing',
  'Financing'
];
