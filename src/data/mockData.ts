import { SubscriptionBox, Review, User } from '../types';
import gourmetKitchenImage from '../assets/gourmet-kitchen-box.jpg';
import literaryAdventuresImage from '../assets/literary-adventures-box.jpg';
import beautyEssentialsImage from '../assets/beauty-essentials-box.jpg';
import fitlifeGearImage from '../assets/fitlife-gear-box.jpg';
import techInnovatorsImage from '../assets/tech-innovators-box.jpg';
import mindfulLivingImage from '../assets/mindful-living-box.jpg';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    createdAt: '2024-02-20T14:15:00Z',
  },
  {
    id: '3',
    name: 'Carol Davis',
    email: 'carol@example.com',
    createdAt: '2024-03-10T09:45:00Z',
  },
];

export const mockSubscriptionBoxes: SubscriptionBox[] = [
  {
    id: '1',
    name: 'Gourmet Kitchen Box',
    category: 'Food',
    price: 49.99,
    customization: 'Dietary preferences, spice level',
    imageUrl: gourmetKitchenImage,
    description: 'Artisanal ingredients and chef-curated recipes delivered monthly',
    features: ['Premium ingredients', 'Recipe cards', 'Cooking tips', 'Seasonal themes'],
    createdAt: '2024-01-01T00:00:00Z',
    averageRating: 4.8,
    reviewCount: 124,
  },
  {
    id: '2',
    name: 'Literary Adventures',
    category: 'Books',
    price: 24.99,
    customization: 'Genre preferences, reading level',
    imageUrl: literaryAdventuresImage,
    description: 'Discover new authors and hidden literary gems every month',
    features: ['Curated selection', 'Author interviews', 'Reading guides', 'Bookmarks'],
    createdAt: '2024-01-01T00:00:00Z',
    averageRating: 4.6,
    reviewCount: 89,
  },
  {
    id: '3',
    name: 'Beauty Essentials Pro',
    category: 'Beauty',
    price: 39.99,
    customization: 'Skin type, color preferences',
    imageUrl: beautyEssentialsImage,
    description: 'Professional-grade beauty products and skincare essentials',
    features: ['Full-size products', 'Brand exclusives', 'Tutorial videos', 'Sample sizes'],
    createdAt: '2024-01-01T00:00:00Z',
    averageRating: 4.7,
    reviewCount: 156,
  },
  {
    id: '4',
    name: 'FitLife Gear',
    category: 'Fitness',
    price: 34.99,
    customization: 'Fitness level, equipment preferences',
    imageUrl: fitlifeGearImage,
    description: 'Workout gear, supplements, and fitness accessories for every level',
    features: ['Quality equipment', 'Nutrition guides', 'Workout plans', 'Progress tracking'],
    createdAt: '2024-01-01T00:00:00Z',
    averageRating: 4.5,
    reviewCount: 78,
  },
  {
    id: '5',
    name: 'Tech Innovators Box',
    category: 'Tech',
    price: 69.99,
    customization: 'Tech interests, experience level',
    imageUrl: techInnovatorsImage,
    description: 'Latest gadgets, accessories, and tech tools for enthusiasts',
    features: ['Cutting-edge gadgets', 'Early access', 'Tech tutorials', 'Community access'],
    createdAt: '2024-01-01T00:00:00Z',
    averageRating: 4.9,
    reviewCount: 203,
  },
  {
    id: '6',
    name: 'Mindful Living',
    category: 'Lifestyle',
    price: 29.99,
    customization: 'Wellness goals, interests',
    imageUrl: mindfulLivingImage,
    description: 'Wellness products, mindfulness tools, and lifestyle essentials',
    features: ['Wellness products', 'Meditation guides', 'Eco-friendly items', 'Self-care tools'],
    createdAt: '2024-01-01T00:00:00Z',
    averageRating: 4.4,
    reviewCount: 92,
  },
];

export const mockReviews: Review[] = [
  {
    id: '1',
    userId: '1',
    boxId: '1',
    rating: 5,
    comment: 'Amazing quality ingredients and the recipes are fantastic! My family loves every meal.',
    createdAt: '2024-03-15T18:30:00Z',
    user: { name: 'Alice Johnson' },
  },
  {
    id: '2',
    userId: '2',
    boxId: '1',
    rating: 4,
    comment: 'Great selection but could use more vegetarian options.',
    createdAt: '2024-03-10T12:45:00Z',
    user: { name: 'Bob Smith' },
  },
  {
    id: '3',
    userId: '3',
    boxId: '2',
    rating: 5,
    comment: 'Discovered so many amazing authors I never would have found otherwise!',
    createdAt: '2024-03-08T09:20:00Z',
    user: { name: 'Carol Davis' },
  },
  {
    id: '4',
    userId: '1',
    boxId: '3',
    rating: 4,
    comment: 'Love the full-size products! Great value for money.',
    createdAt: '2024-03-05T14:15:00Z',
    user: { name: 'Alice Johnson' },
  },
  {
    id: '5',
    userId: '2',
    boxId: '5',
    rating: 5,
    comment: 'The tech gadgets are always cutting-edge. Worth every penny!',
    createdAt: '2024-03-01T16:40:00Z',
    user: { name: 'Bob Smith' },
  },
];

// Helper functions for data manipulation
export const getBoxesByCategory = (category: string) => {
  if (category === 'All') return mockSubscriptionBoxes;
  return mockSubscriptionBoxes.filter(box => box.category === category);
};

export const getReviewsForBox = (boxId: string) => {
  return mockReviews.filter(review => review.boxId === boxId);
};

export const getTopRatedBoxes = (limit: number = 5) => {
  return [...mockSubscriptionBoxes]
    .sort((a, b) => b.averageRating - a.averageRating)
    .slice(0, limit);
};

export const getCategoryDistribution = () => {
  const distribution: Record<string, number> = {};
  mockSubscriptionBoxes.forEach(box => {
    distribution[box.category] = (distribution[box.category] || 0) + 1;
  });
  return Object.entries(distribution).map(([category, count]) => ({
    category,
    count,
  }));
};