
export interface InternetPackage {
  id: string;
  speed: string;
  price: string;
  description: string;
  isPopular?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: string;
}
