export type NavLink = {
  href: string;
  label: string;
};

export type PortfolioImage = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  category: 'weddings' | 'engagements' | 'events' | 'destination';
  title: string;
  location: string;
};

export type Testimonial = {
  name: string;
  event: string;
  quote: string;
  avatarId: string;
};

export type ServicePackage = {
  name: string;
  price: string;
  description?: string;
  features: string[];
  popular?: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  imageId: string;
  content: string;
};

export type Service = {
  icon: string;
  title: string;
  description: string;
};
