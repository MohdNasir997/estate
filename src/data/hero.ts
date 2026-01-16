export interface HeroContent {
  mobile: {
    headline: string;
    description: string;
    ctaText: string;
  };
  desktop: {
    headline: string;
    description: string;
    ctaText: string;
  };
}

export const heroContent: HeroContent = {
  mobile: {
    headline: 'Find Your Dream Home',
    description: 'Discover the perfect property that matches your lifestyle. Expert guidance every step of the way.',
    ctaText: 'Browse Properties',
  },
  desktop: {
    headline: 'FIND YOUR PERFECT HOME TODAY',
    description: 'We provide tailored real estate solutions, guiding you through every step with personalized experiences that meet your unique needs and aspirations.',
    ctaText: 'Explore Properties',
  },
};
