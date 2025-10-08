import { Post } from '../models/post.model';

export const mockedPosts: Post[] = [
  {
    id: 1,
    author: {
      name: 'Sarah Johnson',
      username: 'sarahj_dev',
      avatar: 'https://i.pravatar.cc/150?img=1',
      verified: true,
    },
    content:
      'Just deployed my first Angular v20 application! The new features are incredible. Standalone components make everything so much cleaner. 🚀',
    timestamp: new Date(Date.now() - 3600000),
    likes: 234,
    retweets: 45,
    replies: 12,
  },
  {
    id: 2,
    author: {
      name: 'Mike Chen',
      username: 'mikechen_tech',
      avatar: 'https://i.pravatar.cc/150?img=12',
      verified: false,
    },
    content:
      'Hot take: PrimeNG is the best component library for Angular. The customization options are unmatched.',
    timestamp: new Date(Date.now() - 7200000),
    likes: 567,
    retweets: 89,
    replies: 34,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop',
  },
  {
    id: 3,
    author: {
      name: 'Emma Davis',
      username: 'emmadavis',
      avatar: 'https://i.pravatar.cc/150?img=5',
      verified: true,
    },
    content:
      "Working on a new design system for our Angular app. Clean, modular SCSS is the way to go. Here's what I learned about component architecture...",
    timestamp: new Date(Date.now() - 10800000),
    likes: 892,
    retweets: 156,
    replies: 67,
  },
  {
    id: 4,
    author: {
      name: 'Alex Rodriguez',
      username: 'alex_codes',
      avatar: 'https://i.pravatar.cc/150?img=8',
      verified: false,
    },
    content:
      'Responsive design tip: Always start mobile-first, then enhance for larger screens. Your users will thank you! 📱💻',
    timestamp: new Date(Date.now() - 14400000),
    likes: 445,
    retweets: 78,
    replies: 23,
  },
  {
    id: 5,
    author: {
      name: 'Lisa Wang',
      username: 'lisawang_ux',
      avatar: 'https://i.pravatar.cc/150?img=9',
      verified: true,
    },
    content:
      'The intersection of great UX and clean code is where magic happens. Angular makes this possible with its structured approach.',
    timestamp: new Date(Date.now() - 18000000),
    likes: 1203,
    retweets: 234,
    replies: 89,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop',
  },
];

export const mockedMenuItems = [
  { label: 'Home', icon: 'pi pi-home', routerLink: '/' },
  { label: 'Profile', icon: 'pi pi-user', routerLink: '/profile' },
];
