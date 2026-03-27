import { Heart, Users, TrendingUp, Zap } from 'lucide-react';

export const campaigns = [
  {
    id: 1,
    title: "AI-Powered Climate Solution",
    description: "Revolutionary AI system to predict and prevent climate disasters",
    image: "https://images.unsplash.com/photo-1677442d019e157395c0ee4fdf6665794-928f270b5df5?w=500&h=300&fit=crop",
    goal: 50000,
    raised: 38500,
    backers: 1250,
    status: "active",
    category: "Technology",
    days_left: 15,
    creator: "Sarah Chen"
  },
  {
    id: 2,
    title: "Clean Water Initiative",
    description: "Bringing clean water access to 10,000 people in rural areas",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=500&h=300&fit=crop",
    goal: 75000,
    raised: 62300,
    backers: 2840,
    status: "active",
    category: "Social",
    days_left: 8,
    creator: "Emma Williams"
  },
  {
    id: 3,
    title: "Renewable Energy Storage",
    description: "Next-gen battery technology for sustainable energy storage",
    image: "https://images.unsplash.com/photo-1505618346881-b72b27e84530?w=500&h=300&fit=crop",
    goal: 150000,
    raised: 145200,
    backers: 3950,
    status: "active",
    category: "Energy",
    days_left: 3,
    creator: "Marcus Johnson"
  },
  {
    id: 4,
    title: "Mental Health App",
    description: "Open-source mental wellness application for underserved communities",
    image: "https://images.unsplash.com/photo-1576091160550-112173f7f869?w=500&h=300&fit=crop",
    goal: 35000,
    raised: 28900,
    backers: 890,
    status: "active",
    category: "Healthcare",
    days_left: 22,
    creator: "Dr. Lisa Park"
  },
  {
    id: 5,
    title: "Ocean Cleanup Project",
    description: "Autonomous drones to collect plastic from ocean surfaces",
    image: "https://images.unsplash.com/photo-1559328007-9f5a9fa9cba9?w=500&h=300&fit=crop",
    goal: 200000,
    raised: 156700,
    backers: 4200,
    status: "active",
    category: "Environment",
    days_left: 10,
    creator: "James Wilson"
  },
  {
    id: 6,
    title: "Education for All",
    description: "Digital learning platform accessible in 50+ languages",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop",
    goal: 60000,
    raised: 45600,
    backers: 1650,
    status: "active",
    category: "Education",
    days_left: 18,
    creator: "Prof. Amelia Brown"
  }
];

export const stats = [
  {
    label: "Total Raised",
    value: "$5.2M+",
    icon: Zap
  },
  {
    label: "Active Campaigns",
    value: "312",
    icon: TrendingUp
  },
  {
    label: "Community Members",
    value: "45K+",
    icon: Users
  },
  {
    label: "Successful Projects",
    value: "89",
    icon: Heart
  }
];

export const categories = [
  "Technology",
  "Art",
  "Music",
  "Film",
  "Education",
  "Healthcare",
  "Environment",
  "Social",
  "Gaming",
  "Food",
  "Energy",
  "Innovation"
];
