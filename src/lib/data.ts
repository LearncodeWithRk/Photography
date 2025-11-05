import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';
import type { NavLink, PortfolioImage, Testimonial, ServicePackage, FaqItem, BlogPost, Service } from './types';

// The 'as ImagePlaceholder[]' cast is used because the imported JSON data isn't typed.
export const placeholderImages = PlaceHolderImages as ImagePlaceholder[];

export const navLinks: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
  { href: '/faq', label: 'FAQs' },
  { href: '/admin/style-guide', label: 'Admin'},
];

export const portfolio: PortfolioImage[] = [
  {
    id: 'portfolio-wedding1',
    category: 'weddings',
    title: 'Lakeside Vows',
    location: 'Lake Como, Italy',
    ...placeholderImages.find(p => p.id === 'portfolio-wedding1')!
  },
  {
    id: 'portfolio-wedding2',
    category: 'weddings',
    title: 'Urban Romance',
    location: 'New York City, USA',
    ...placeholderImages.find(p => p.id === 'portfolio-wedding2')!
  },
  {
    id: 'portfolio-wedding3',
    category: 'weddings',
    title: 'Garden Celebration',
    location: 'Kyoto, Japan',
    ...placeholderImages.find(p => p.id === 'portfolio-wedding3')!
  },
  {
    id: 'portfolio-wedding4',
    category: 'weddings',
    title: 'Rustic Charm',
    location: 'Napa Valley, USA',
    ...placeholderImages.find(p => p.id === 'portfolio-wedding4')!
  },
  {
    id: 'portfolio-engagement1',
    category: 'engagements',
    title: 'Mountain Proposal',
    location: 'Banff, Canada',
    ...placeholderImages.find(p => p.id === 'portfolio-engagement1')!
  },
  {
    id: 'portfolio-engagement2',
    category: 'engagements',
    title: 'City Lights',
    location: 'Paris, France',
    ...placeholderImages.find(p => p.id === 'portfolio-engagement2')!
  },
  {
    id: 'portfolio-engagement3',
    category: 'engagements',
    title: 'Beachside Promise',
    location: 'Malibu, USA',
    ...placeholderImages.find(p => p.id === 'portfolio-engagement3')!
  },
  {
    id: 'portfolio-engagement4',
    category: 'engagements',
    title: 'Cozy Moments',
    location: 'A-Frame Cabin, WA',
    ...placeholderImages.find(p => p.id === 'portfolio-engagement4')!
  },
  {
    id: 'portfolio-event1',
    category: 'events',
    title: 'Tech Conference 2024',
    location: 'San Francisco, USA',
    ...placeholderImages.find(p => p.id === 'portfolio-event1')!
  },
  {
    id: 'portfolio-event2',
    category: 'events',
    title: 'Elegant Gala',
    location: 'Vienna, Austria',
    ...placeholderImages.find(p => p.id === 'portfolio-event2')!
  },
  {
    id: 'portfolio-event3',
    category: 'events',
    title: 'Milestone Birthday',
    location: 'London, UK',
    ...placeholderImages.find(p => p.id === 'portfolio-event3')!
  },
  {
    id: 'portfolio-event4',
    category: 'events',
    title: 'Product Launch',
    location: 'Tokyo, Japan',
    ...placeholderImages.find(p => p.id === 'portfolio-event4')!
  },
  {
    id: 'portfolio-destination1',
    category: 'destination',
    title: 'Santorini Elopement',
    location: 'Santorini, Greece',
    ...placeholderImages.find(p => p.id === 'portfolio-destination1')!
  },
  {
    id: 'portfolio-destination2',
    category: 'destination',
    title: 'Scottish Highlands Wedding',
    location: 'Isle of Skye, Scotland',
    ...placeholderImages.find(p => p.id === 'portfolio-destination2')!
  },
  {
    id: 'portfolio-destination3',
    category: 'destination',
    title: 'Moroccan Dream',
    location: 'Marrakech, Morocco',
    ...placeholderImages.find(p => p.id === 'portfolio-destination3')!
  },
  {
    id: 'portfolio-destination4',
    category: 'destination',
    title: 'Jungle Nuptials',
    location: 'Tulum, Mexico',
    ...placeholderImages.find(p => p.id === 'portfolio-destination4')!
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Sarah & John',
    event: 'Wedding, 2024',
    quote: 'Working with Moment Lens was a dream! The photos are absolutely stunning, and they really captured the magic of our day!',
    avatarId: 'testimonial1',
  },
  {
    name: 'Emily R.',
    event: 'Engagement, 2023',
    quote: 'The engagement session was so much fun, and the pictures are breathtaking. We can\'t wait for our wedding!',
    avatarId: 'testimonial2',
  },
  {
    name: 'Mike & Lisa',
    event: 'Destination Wedding, 2023',
    quote: 'Alex is a true artist. Our destination wedding photos look like they belong in a magazine. We couldn\'t be happier!',
    avatarId: 'testimonial3',
  },
];

export const packages: ServicePackage[] = [
  {
    name: 'Base',
    price: '$550',
    description: 'Ideal for simple shoots, offering essential services at great value.',
    features: ['Affordable pricing', 'Experienced photographers', 'High-quality digital images', 'Quick photo delivery'],
  },
  {
    name: 'Standard',
    price: '$750',
    description: 'Comprehensive coverage with enhanced features for special moments.',
    features: ['Base package benefits', 'Extended event coverage', 'Customized photo editing', 'Dedicated photographer service', 'High-resolution images'],
    popular: true,
  },
  {
    name: 'Premium',
    price: '$950',
    description: 'Full-service photography for unforgettable experiences, including edits.',
    features: ['Standard package benefits', 'Full-day event coverage', 'Personalized consultation', 'Professional prints included', 'Extra photographers available', 'Priority scheduling'],
  },
];

export const addons: ServicePackage = {
    name: "Add-ons",
    price: "Custom Quote",
    features: [
        "Engagement Shoot",
        "Luxury Albums",
        "Parent Albums",
        "Extra Coverage Hours",
        "Second Photographer",
        "Travel Fees for Destination",
    ]
};

export const faqs: FaqItem[] = [
  {
    question: 'How far in advance should we book our wedding photographer?',
    answer: 'We recommend booking 9-18 months in advance, especially for popular dates. This ensures our availability for your special day.',
  },
  {
    question: 'Do you offer engagement photography?',
    answer: 'Yes! Engagement sessions are included in our Premium and Luxury packages and can be added to the Basic package. It\'s a great way for us to get to know each other before the wedding.',
  },
  {
    question: 'What is included in your wedding packages?',
    answer: 'All our packages include a set number of coverage hours, professionally edited high-resolution photos, and a private online gallery for viewing, sharing, and downloading your images. Specific features vary by package, which you can see on our Pricing page.',
  },
  {
    question: 'How many photos do we receive?',
    answer: 'The number of photos depends on the package and the length of coverage, but you can typically expect to receive between 200 and 600+ high-resolution, edited images.',
  },
  {
    question: 'Can we customize our photography package?',
    answer: 'Absolutely. We understand that every wedding is unique. We are happy to create a custom package tailored to your specific needs and budget. Please contact us for a personalized quote.',
  },
  {
    question: 'What happens if we have to cancel our booking?',
    answer: 'Our cancellation policy is outlined in our contract. Generally, the retainer fee is non-refundable, but we try to be as flexible as possible with rescheduling if dates are available.',
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-choose-the-perfect-wedding-photographer',
    title: 'How to Choose the Perfect Wedding Photographer',
    description: 'Finding the right person to capture your day is crucial. Here are our top tips.',
    date: 'May 15, 2024',
    imageId: 'blog1',
    content: 'Choosing your wedding photographer is one of the most important decisions you\'ll make. Look for a style that resonates with you, check full galleries, and schedule a call to ensure you connect with them personally.'
  },
  {
    slug: 'top-wedding-photography-trends-in-2024',
    title: 'Top Wedding Photography Trends in 2024',
    description: 'From candid moments to drone shots, see what\'s trending this year.',
    date: 'April 28, 2024',
    imageId: 'blog2',
    content: 'This year is all about authenticity. We\'re seeing more candid shots, documentary-style coverage, and unique angles with drones. Editorial and cinematic styles are also on the rise.'
  },
  {
    slug: 'planning-the-perfect-wedding-timeline',
    title: 'Planning the Perfect Wedding Timeline for Your Photographer',
    description: 'A good timeline is key to a stress-free day and amazing photos.',
    date: 'April 10, 2024',
    imageId: 'blog3',
    content: 'Work with your photographer to build a timeline that allows for all the key shots without feeling rushed. Consider lighting, travel time, and buffer periods.'
  },
  {
    slug: 'the-best-locations-for-engagement-photos',
    title: 'The Best Locations for Engagement Photos',
    description: 'Stunning backdrops to celebrate your love story.',
    date: 'March 22, 2024',
    imageId: 'blog4',
    content: 'Whether you prefer urban cityscapes, serene nature, or a meaningful spot from your relationship, the location sets the tone for your engagement photos.'
  },
  {
    slug: 'how-to-make-the-most-of-your-wedding-day-photos',
    title: 'How to Make the Most of Your Wedding Day Photos',
    description: 'Tips to ensure you get the photos you\'ve always dreamed of.',
    date: 'March 5, 2024',
    imageId: 'blog5',
    content: 'Trust your photographer, be present in the moment, and don\'t be afraid to show emotion. A shot list for family formals can be helpful, but for the rest of the day, just enjoy it!'
  },
];

export const services: Service[] = [
    {
        icon: 'aperture',
        title: 'Wedding shoot',
        description: 'There are many variations of passages available but the majority have suffered alteration in some form by injected humour or randomised words which don\'t look even slightly believable.',
    },
    {
        icon: 'camera',
        title: 'Engagement',
        description: 'There are many variations of passages available but the majority have suffered alteration in some form by injected humour or randomised words which don\'t look even slightly believable.',
    },
    {
        icon: 'image',
        title: 'Event & Destination',
        description: 'There are many variations of passages available but the majority have suffered alteration in some form by injected humour or randomised words which don\'t look even slightly believable.',
    },
    {
        icon: 'mountain',
        title: 'Landscape Photography',
        description: 'There are many variations of passages available but the majority have suffered alteration in some form by injected humour or randomised words which don\'t look even slightly believable.',
    },
    {
        icon: 'video',
        title: 'Videography',
        description: 'There are many variations of passages available but the majority have suffered alteration in some form by injected humour or randomised words which don\'t look even slightly believable.',
    },
    {
        icon: 'film',
        title: 'Documentary Making',
        description: 'There are many variations of passages available but the majority have suffered alteration in some form by injected humour or randomised words which don\'t look even slightly believable.',
    },
];
