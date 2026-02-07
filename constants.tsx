
import React from 'react';
import { Wifi, Zap, PhoneCall, ShieldCheck, Wrench, Globe } from 'lucide-react';
import { InternetPackage, FAQItem, FeatureItem } from './types';

export const ISP_NAME = "Malakwal Broadband";

export const PACKAGES: InternetPackage[] = [
  { id: '20mbps', speed: '20 Mbps', price: '2400', description: 'Ideal for browsing, emails, and social media.' },
  { id: '25mbps', speed: '25 Mbps', price: '2800', description: 'Perfect for HD streaming and online work.' },
  { id: '30mbps', speed: '30 Mbps', price: '3200', description: 'Smooth experience for multiple devices at home.', isPopular: true },
  { id: '35mbps', speed: '35 Mbps', price: '3600', description: 'Great for small offices and fast downloads.' },
  { id: '40mbps', speed: '4100', price: '4100', description: 'For heavy streaming, gaming, and multiple users.' },
  { id: '60mbps', speed: '60 Mbps', price: '5100', description: 'Ultra-fast internet for large families and offices.' },
];

export const FAQS: FAQItem[] = [
  { question: 'How quickly can I get internet installed?', answer: 'We typically complete installations within 1–3 business days after your request is confirmed.' },
  { question: 'Do you provide unlimited data?', answer: 'Yes, all our residential and business packages come with truly unlimited data without any FUP caps.' },
  { question: 'What areas do you cover?', answer: 'We currently serve the entirety of Malakwal City and its surrounding Tehsils.' },
  { question: 'How can I pay my monthly bill?', answer: 'You can pay via Bank Transfer, mobile banking apps (EasyPaisa/JazzCash), or in person at our office.' },
];

export const FEATURES: FeatureItem[] = [
  { title: 'Fiber-to-the-Home', description: 'Pure fiber optic connection directly to your doorstep for maximum stability.', icon: 'Zap' },
  { title: 'SLA Guaranteed', description: 'Business-grade service level agreements with 99.9% uptime targets.', icon: 'ShieldCheck' },
  { title: '24/7 Expert Support', description: 'Our local technical team is available around the clock to assist you.', icon: 'PhoneCall' },
  { title: 'Low Latency Gaming', description: 'Optimized routing for the best possible experience in online gaming.', icon: 'Wifi' },
  { title: 'Instant Activation', description: 'Get connected quickly with our streamlined onboarding process.', icon: 'Wrench' },
  { title: 'Smart Home Ready', description: 'High-bandwidth connections capable of supporting dozens of IoT devices.', icon: 'Globe' }
];

export const TESTIMONIALS = [
  { name: 'Arsalan Ahmed', role: 'Freelancer', text: 'Malakwal Broadband changed my life. As a remote worker, I need 100% stability, and they deliver exactly that.', stars: 5 },
  { name: 'Fatima Zafar', role: 'Student', text: 'Best internet in the city! I never have issues with my online classes or streaming Netflix.', stars: 5 },
  { name: 'Kamran Khan', role: 'Business Owner', text: 'Professional service and very quick installation. Highly recommended for offices.', stars: 4 },
];

export const COVERAGE_AREAS = [
  "Malakwal City", "Bhera Road", "Mandi Bahauddin Road", "Tehsil Complex", "Railway Colony", "Gojra", "Miana Gondal", "Rukkan", "Sahnwal"
];

export const CONTACT_INFO = {
  phone: '03410001212',
  whatsapp: '03410001212',
  email: 'malakwalcable@gmail.com',
  address: 'Malakwal, City & Tehsil'
};
