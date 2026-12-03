export type Package = {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  description: string;
  hosting: string;
  highlighted?: boolean;
  features: string[];
};

export type WebsiteType = {
  id: string;
  title: string;
  category: string;
  description: string;
  accent: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};
