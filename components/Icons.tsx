import React from 'react';
import { 
  BookOpen, 
  ChevronRight, 
  PlayCircle, 
  CheckCircle2,
  ArrowLeft,
  Menu,
  Sparkles,
  Clock,
  Activity,
  Zap,
  Heart,
  Flag,
  TrendingUp,
  ShoppingBag,
  Trophy,
  Cloud,
  Battery,
  MapPin,
  Smile,
  Users,
  Watch,
  UserPlus,
  Briefcase,
  DollarSign,
  MessageCircle,
  Rocket,
  Sun,
  Search,
  BarChart3,
  ArrowRight
} from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export const DynamicIcon: React.FC<IconProps> = ({ name, className, size = 24 }) => {
  const icons: Record<string, React.ElementType> = {
    BookOpen,
    ChevronRight,
    PlayCircle,
    CheckCircle2,
    ArrowLeft,
    Menu,
    Sparkles,
    Clock,
    Activity,
    Zap,
    Heart,
    Flag,
    TrendingUp,
    ShoppingBag,
    Trophy,
    Cloud,
    Battery,
    MapPin,
    Smile,
    Users,
    Watch,
    UserPlus,
    Briefcase,
    DollarSign,
    MessageCircle,
    Rocket,
    Sun,
    Search,
    BarChart3,
    ArrowRight
  };

  const IconComponent = icons[name] || BookOpen;
  return <IconComponent className={className} size={size} />;
};